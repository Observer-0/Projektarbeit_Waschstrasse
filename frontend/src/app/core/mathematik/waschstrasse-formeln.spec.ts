import { describe, expect, it } from "vitest";
import {
  calculateAgedPriority,
  calculateBlockingSchedule,
  calculateMasterEquationDerivative,
  calculateMeanPopulation,
  calculateMm1MeanSystemTime,
  calculateStauFieldAnalogy,
  calculateStationUtilization,
  calculateStationaryDistribution,
  calculateWashMetricInterval,
  calculateWashMetricTimeRate,
  calculateWeightedObjective,
} from "./waschstrasse-formeln";

describe("Mastergleichung und stationärer Zustand", () => {
  const generator = [
    [-2, 2],
    [1, -1],
  ];

  it("berechnet die zeitliche Ableitung einer Zustandsverteilung", () => {
    expect(calculateMasterEquationDerivative(generator, [1, 0])).toEqual([
      -2, 2,
    ]);
  });

  it("berechnet eine normierte stationäre Verteilung", () => {
    expect(calculateStationaryDistribution(generator)).toEqual([1 / 3, 2 / 3]);
  });

  it("berechnet stationäre Verteilungen auch bei kleinen Übergangsraten", () => {
    expect(
      calculateStationaryDistribution([
        [-2e-20, 2e-20],
        [1e-20, -1e-20],
      ]),
    ).toEqual([1 / 3, 2 / 3]);
  });

  it("lehnt einen singulären Generator ohne eindeutige stationäre Verteilung ab", () => {
    expect(() =>
      calculateStationaryDistribution([
        [0, 0],
        [0, 0],
      ]),
    ).toThrow("Keine eindeutige stationäre Verteilung bestimmbar.");
  });
});

describe("Blocking-after-Service", () => {
  it("berechnet Eintritts- und Abfahrtszeiten für zwei Fahrzeuge", () => {
    const schedule = calculateBlockingSchedule(
      [0, 0],
      [
        [2, 3],
        [1, 1],
      ],
    );

    expect(schedule.entryTimes).toEqual([0, 2]);
    expect(schedule.departures).toEqual([
      [2, 5],
      [5, 6],
    ]);
  });

  it("lehnt unsortierte Ankünfte ab", () => {
    expect(() => calculateBlockingSchedule([2, 1], [[1], [1]])).toThrow(
      "Ankunftszeiten müssen aufsteigend sortiert sein.",
    );
  });
});

describe("Warteschlangenkennzahlen und Priorisierung", () => {
  it("berechnet Stationsauslastung und Little'sche mittlere Population", () => {
    expect(calculateStationUtilization(2, 0.5, 0.4)).toBeCloseTo(0.4);
    expect(calculateMeanPopulation(2, 3)).toBe(6);
  });

  it("erhöht die Priorität mit der Wartezeit", () => {
    expect(calculateAgedPriority(10, 5, 2)).toBe(20);
  });

  it("berechnet die gewichtete Zielfunktion", () => {
    expect(
      calculateWeightedObjective(4, 2, 3, {
        waiting: 2,
        idleness: 1,
        unfairness: 3,
      }),
    ).toBe(19);
  });

  it("berechnet die M/M/1-Systemzeit und lehnt rho >= 1 ab", () => {
    expect(calculateMm1MeanSystemTime(2, 0.5)).toBe(4);
    expect(() => calculateMm1MeanSystemTime(2, 1)).toThrow(
      "M/M/1-Systemzeit ist nur für 0 <= rho < 1 definiert.",
    );
  });
});

describe("Relativitätsmetapher", () => {
  it("berechnet die Zeitrate und das formale Intervall", () => {
    expect(calculateWashMetricTimeRate(0.5)).toBe(0.5);
    expect(calculateWashMetricInterval(2, 0, 0.5)).toBe(-1);
    expect(calculateWashMetricInterval(0, 2, 0.5)).toBe(16);
  });

  it("berechnet die illustrative Stau-Proportionalität", () => {
    expect(calculateStauFieldAnalogy(3, 4)).toBe(12);
  });

  it("lehnt die singuläre Grenze rho = 1 für die Metrik-Analogie ab", () => {
    expect(() => calculateWashMetricInterval(1, 0, 1)).toThrow(
      "Die Waschmetrik-Analogie ist nur für 0 <= rho < 1 definiert.",
    );
  });
});
