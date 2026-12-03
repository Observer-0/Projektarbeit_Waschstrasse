export type TransitionGenerator = readonly (readonly number[])[];

export interface BlockingSchedule {
  readonly departures: readonly (readonly number[])[];
  readonly entryTimes: readonly number[];
}

function assertFinite(value: number, name: string): void {
  if (!Number.isFinite(value)) {
    throw new RangeError(`${name} muss endlich sein.`);
  }
}

function assertNonNegative(value: number, name: string): void {
  assertFinite(value, name);
  if (value < 0) {
    throw new RangeError(`${name} darf nicht negativ sein.`);
  }
}

function validateGenerator(generator: TransitionGenerator): void {
  const size = generator.length;
  if (size === 0 || generator.some((row) => row.length !== size)) {
    throw new RangeError(
      "Der Übergangsgenerator muss eine nichtleere quadratische Matrix sein.",
    );
  }

  for (let from = 0; from < size; from += 1) {
    let rowSum = 0;
    for (let to = 0; to < size; to += 1) {
      const rate = generator[from][to];
      assertFinite(rate, `Q[${from},${to}]`);
      if (from !== to && rate < 0) {
        throw new RangeError(
          "Übergangsraten außerhalb der Diagonale müssen nichtnegativ sein.",
        );
      }
      rowSum += rate;
    }
    if (
      Math.abs(rowSum) >
      1e-10 * Math.max(1, Math.abs(generator[from][from]))
    ) {
      throw new RangeError(
        "Jede Zeile des Übergangsgenerators muss sich zu null summieren.",
      );
    }
  }
}

function validateDistribution(
  distribution: readonly number[],
  size: number,
): void {
  if (distribution.length !== size) {
    throw new RangeError(
      "Die Verteilung muss zur Dimension des Generators passen.",
    );
  }

  let total = 0;
  for (let index = 0; index < size; index += 1) {
    assertNonNegative(distribution[index], `p[${index}]`);
    total += distribution[index];
  }
  if (Math.abs(total - 1) > 1e-10) {
    throw new RangeError(
      "Die Zustandswahrscheinlichkeiten müssen sich zu eins summieren.",
    );
  }
}

export function calculateMasterEquationDerivative(
  generator: TransitionGenerator,
  distribution: readonly number[],
): number[] {
  validateGenerator(generator);
  validateDistribution(distribution, generator.length);

  return generator.map((_, to) =>
    distribution.reduce(
      (sum, probability, from) => sum + probability * generator[from][to],
      0,
    ),
  );
}

export function calculateStationaryDistribution(
  generator: TransitionGenerator,
): number[] {
  validateGenerator(generator);
  const size = generator.length;
  const generatorScale = generator.reduce(
    (maximum, row) =>
      row.reduce(
        (rowMaximum, rate) => Math.max(rowMaximum, Math.abs(rate)),
        maximum,
      ),
    0,
  );
  if (generatorScale === 0 && size > 1) {
    throw new RangeError("Keine eindeutige stationäre Verteilung bestimmbar.");
  }
  const matrix: number[][] = Array.from({ length: size }, (_, equation) =>
    Array.from({ length: size }, (_, state) =>
      equation === size - 1 ? 1 : generator[state][equation] / generatorScale,
    ),
  );
  const values: number[] = Array.from({ length: size }, (_, equation) =>
    equation === size - 1 ? 1 : 0,
  );

  for (let column = 0; column < size; column += 1) {
    let pivotRow = column;
    for (let row = column + 1; row < size; row += 1) {
      if (Math.abs(matrix[row][column]) > Math.abs(matrix[pivotRow][column])) {
        pivotRow = row;
      }
    }

    const pivot = matrix[pivotRow][column];
    if (Math.abs(pivot) <= Number.EPSILON * 100) {
      throw new RangeError(
        "Keine eindeutige stationäre Verteilung bestimmbar.",
      );
    }
    [matrix[column], matrix[pivotRow]] = [matrix[pivotRow], matrix[column]];
    [values[column], values[pivotRow]] = [values[pivotRow], values[column]];

    for (let row = column + 1; row < size; row += 1) {
      const factor = matrix[row][column] / matrix[column][column];
      for (let entry = column; entry < size; entry += 1) {
        matrix[row][entry] -= factor * matrix[column][entry];
      }
      values[row] -= factor * values[column];
    }
  }

  const stationary = Array<number>(size).fill(0);
  for (let row = size - 1; row >= 0; row -= 1) {
    const remainder =
      values[row] -
      matrix[row]
        .slice(row + 1)
        .reduce(
          (sum, coefficient, offset) =>
            sum + coefficient * stationary[row + offset + 1],
          0,
        );
    stationary[row] = remainder / matrix[row][row];
  }

  if (stationary.some((probability) => probability < -1e-10)) {
    throw new RangeError(
      "Der Generator ergibt keine gültige stationäre Wahrscheinlichkeitsverteilung.",
    );
  }

  const normalized = stationary.map((probability) => Math.max(0, probability));
  const total = normalized.reduce((sum, probability) => sum + probability, 0);
  if (!Number.isFinite(total) || total <= 0) {
    throw new RangeError(
      "Die stationäre Verteilung konnte nicht normiert werden.",
    );
  }
  return normalized.map((probability) => probability / total);
}

export function calculateBlockingSchedule(
  arrivalTimes: readonly number[],
  processingTimes: readonly (readonly number[])[],
): BlockingSchedule {
  if (arrivalTimes.length !== processingTimes.length) {
    throw new RangeError(
      "Für jedes Fahrzeug muss eine Ankunftszeit und eine Bearbeitungszeile vorliegen.",
    );
  }
  if (arrivalTimes.length === 0) {
    return { departures: [], entryTimes: [] };
  }

  const stationCount = processingTimes[0].length;
  if (
    stationCount === 0 ||
    processingTimes.some((row) => row.length !== stationCount)
  ) {
    throw new RangeError(
      "Alle Fahrzeuge müssen dieselbe nichtleere Stationsfolge verwenden.",
    );
  }

  for (let car = 0; car < arrivalTimes.length; car += 1) {
    assertFinite(arrivalTimes[car], `a[${car}]`);
    if (car > 0 && arrivalTimes[car] < arrivalTimes[car - 1]) {
      throw new RangeError("Ankunftszeiten müssen aufsteigend sortiert sein.");
    }
    for (let station = 0; station < stationCount; station += 1) {
      assertNonNegative(
        processingTimes[car][station],
        `tau[${car},${station + 1}]`,
      );
    }
  }

  const departures: number[][] = [];
  const entryTimes: number[] = [];

  for (let car = 0; car < arrivalTimes.length; car += 1) {
    const entryTime =
      car === 0
        ? arrivalTimes[car]
        : Math.max(arrivalTimes[car], departures[car - 1][0]);
    entryTimes.push(entryTime);

    const carDepartures: number[] = [];
    for (let station = 0; station < stationCount; station += 1) {
      const readyAfterService =
        (station === 0 ? entryTime : carDepartures[station - 1]) +
        processingTimes[car][station];
      const downstreamClearTime =
        car > 0 && station + 1 < stationCount
          ? departures[car - 1][station + 1]
          : Number.NEGATIVE_INFINITY;
      const departureTime = Math.max(readyAfterService, downstreamClearTime);
      assertFinite(departureTime, `D[${car},${station + 1}]`);
      carDepartures.push(departureTime);
    }
    departures.push(carDepartures);
  }

  return { departures, entryTimes };
}

export function calculateStationUtilization(
  arrivalRate: number,
  visitProbability: number,
  meanServiceTime: number,
): number {
  assertNonNegative(arrivalRate, "Ankunftsrate");
  if (
    !Number.isFinite(visitProbability) ||
    visitProbability < 0 ||
    visitProbability > 1
  ) {
    throw new RangeError(
      "Besuchswahrscheinlichkeit muss zwischen null und eins liegen.",
    );
  }
  assertNonNegative(meanServiceTime, "Mittlere Bearbeitungszeit");
  return arrivalRate * visitProbability * meanServiceTime;
}

export function calculateMeanPopulation(
  arrivalRate: number,
  meanTime: number,
): number {
  assertNonNegative(arrivalRate, "Ankunftsrate");
  assertNonNegative(meanTime, "Mittlere Verweildauer");
  return arrivalRate * meanTime;
}

export function calculateAgedPriority(
  basePriority: number,
  waitingTime: number,
  agingRate: number,
): number {
  assertFinite(basePriority, "Basispriorität");
  assertNonNegative(waitingTime, "Wartezeit");
  if (!Number.isFinite(agingRate) || agingRate <= 0) {
    throw new RangeError("Die Aging-Rate muss größer als null sein.");
  }
  return basePriority + agingRate * waitingTime;
}

export function calculateWeightedObjective(
  meanWaitingTime: number,
  idleness: number,
  unfairness: number,
  weights: {
    readonly waiting: number;
    readonly idleness: number;
    readonly unfairness: number;
  },
): number {
  assertNonNegative(meanWaitingTime, "Wartezeit");
  assertNonNegative(idleness, "Leerlauf");
  assertNonNegative(unfairness, "Unfairness");
  assertNonNegative(weights.waiting, "Wartezeitgewicht");
  assertNonNegative(weights.idleness, "Leerlaufgewicht");
  assertNonNegative(weights.unfairness, "Unfairnessgewicht");
  return (
    weights.waiting * meanWaitingTime +
    weights.idleness * idleness +
    weights.unfairness * unfairness
  );
}

export function calculateMm1MeanSystemTime(
  meanServiceTime: number,
  utilization: number,
): number {
  if (!Number.isFinite(meanServiceTime) || meanServiceTime <= 0) {
    throw new RangeError("Die mittlere Bedienzeit muss größer als null sein.");
  }
  if (!Number.isFinite(utilization) || utilization < 0 || utilization >= 1) {
    throw new RangeError(
      "M/M/1-Systemzeit ist nur für 0 <= rho < 1 definiert.",
    );
  }
  return meanServiceTime / (1 - utilization);
}

export function calculateWashMetricInterval(
  timeDelta: number,
  radiusDelta: number,
  utilization: number,
): number {
  assertFinite(timeDelta, "Zeitintervall");
  assertFinite(radiusDelta, "Radialintervall");
  if (!Number.isFinite(utilization) || utilization < 0 || utilization >= 1) {
    throw new RangeError(
      "Die Waschmetrik-Analogie ist nur für 0 <= rho < 1 definiert.",
    );
  }
  const lapse = 1 - utilization;
  return -(lapse ** 2) * timeDelta ** 2 + radiusDelta ** 2 / lapse ** 2;
}

export function calculateWashMetricTimeRate(utilization: number): number {
  if (!Number.isFinite(utilization) || utilization < 0 || utilization >= 1) {
    throw new RangeError(
      "Die Waschmetrik-Analogie ist nur für 0 <= rho < 1 definiert.",
    );
  }
  return 1 - utilization;
}

export function calculateStauFieldAnalogy(
  analogyFactor: number,
  trafficMeasure: number,
): number {
  assertFinite(analogyFactor, "Analogiekoeffizient");
  assertFinite(trafficMeasure, "Verkehrsmaß");
  return analogyFactor * trafficMeasure;
}
