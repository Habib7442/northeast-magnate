import { describe, expect, it } from "vitest";
import { calculateEmi, monthlyEmi, yearlyBreakdown } from "./emi";
import { amountInWords, formatINR, groupIndian } from "./format";
import {
  AMOUNT_LAST_INDEX,
  AMOUNT_MAX,
  AMOUNT_MIN,
  AMOUNT_STEPS,
  amountAt,
  nearestAmountIndex,
} from "./amount-scale";

const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

describe("monthlyEmi", () => {
  it("₹25,00,000 at 8.5% for 20 years ≈ ₹21,696", () => {
    const emi = monthlyEmi({
      principal: 2_500_000,
      annualRate: 8.5,
      months: 240,
    });
    expect(Math.round(emi)).toBe(21_696);
  });

  it("r = 0 → P / n", () => {
    expect(monthlyEmi({ principal: 600_000, annualRate: 0, months: 60 })).toBe(
      10_000,
    );
  });

  it("1 month → principal plus one month of interest", () => {
    const emi = monthlyEmi({ principal: 100_000, annualRate: 12, months: 1 });
    expect(emi).toBeCloseTo(101_000, 6);
  });

  it("max values (₹5 crore, 24%, 360 months) stay finite and sensible", () => {
    const emi = monthlyEmi({
      principal: 50_000_000,
      annualRate: 24,
      months: 360,
    });
    expect(Number.isFinite(emi)).toBe(true);
    // At 2% a month for 30 years the EMI is just above the monthly interest.
    expect(emi).toBeGreaterThan(1_000_000);
    expect(emi).toBeLessThan(1_001_000);
  });

  it("min values (₹50,000, 6%, 6 months)", () => {
    const emi = monthlyEmi({ principal: 50_000, annualRate: 6, months: 6 });
    expect(Math.round(emi)).toBe(8_480);
  });

  it("rejects invalid input", () => {
    expect(() =>
      monthlyEmi({ principal: 1, annualRate: 8, months: 0 }),
    ).toThrow(RangeError);
    expect(() =>
      monthlyEmi({ principal: -1, annualRate: 8, months: 12 }),
    ).toThrow(RangeError);
    expect(() =>
      monthlyEmi({ principal: 1, annualRate: Number.NaN, months: 12 }),
    ).toThrow(RangeError);
    expect(() =>
      monthlyEmi({ principal: 1, annualRate: 8, months: 1.5 }),
    ).toThrow(RangeError);
  });
});

describe("calculateEmi", () => {
  it("totals add up", () => {
    const input = { principal: 2_500_000, annualRate: 8.5, months: 240 };
    const r = calculateEmi(input);
    expect(r.totalPayable).toBeCloseTo(r.emi * 240, 6);
    expect(r.totalInterest).toBeCloseTo(r.totalPayable - input.principal, 6);
    // EMI ₹21,695.58 × 240 − ₹25,00,000.
    expect(Math.round(r.totalInterest)).toBe(2_706_939);
  });

  it("no interest when r = 0", () => {
    const r = calculateEmi({ principal: 120_000, annualRate: 0, months: 12 });
    expect(r.totalInterest).toBeCloseTo(0, 9);
    expect(r.totalPayable).toBeCloseTo(120_000, 9);
  });
});

describe("yearlyBreakdown", () => {
  it("one row per year, principal sums to P, interest matches, ends at 0", () => {
    const input = { principal: 2_500_000, annualRate: 8.5, months: 240 };
    const rows = yearlyBreakdown(input);
    expect(rows).toHaveLength(20);
    expect(rows.map((row) => row.year)).toEqual(
      Array.from({ length: 20 }, (_, i) => i + 1),
    );
    expect(sum(rows.map((row) => row.principalPaid))).toBeCloseTo(
      input.principal,
      4,
    );
    expect(sum(rows.map((row) => row.interestPaid))).toBeCloseTo(
      calculateEmi(input).totalInterest,
      4,
    );
    expect(rows.at(-1)?.balance).toBe(0);
    // Balance falls every year.
    for (let i = 1; i < rows.length; i++)
      expect(rows[i].balance).toBeLessThan(rows[i - 1].balance);
  });

  it("partial last year (18 months → 2 rows)", () => {
    const rows = yearlyBreakdown({
      principal: 500_000,
      annualRate: 12,
      months: 18,
    });
    expect(rows).toHaveLength(2);
    expect(rows[1].balance).toBe(0);
    expect(sum(rows.map((row) => row.principalPaid))).toBeCloseTo(500_000, 4);
  });

  it("1 month and r = 0", () => {
    expect(
      yearlyBreakdown({ principal: 100_000, annualRate: 12, months: 1 }),
    ).toEqual([
      { year: 1, principalPaid: 100_000, interestPaid: 1_000, balance: 0 },
    ]);
    const flat = yearlyBreakdown({
      principal: 240_000,
      annualRate: 0,
      months: 24,
    });
    expect(flat.map((row) => Math.round(row.principalPaid))).toEqual([
      120_000, 120_000,
    ]);
    expect(flat.every((row) => row.interestPaid === 0)).toBe(true);
  });

  it("max values: 30 rows, ends at 0", () => {
    const rows = yearlyBreakdown({
      principal: 50_000_000,
      annualRate: 24,
      months: 360,
    });
    expect(rows).toHaveLength(30);
    expect(rows.at(-1)?.balance).toBe(0);
    expect(rows.every((row) => Number.isFinite(row.interestPaid))).toBe(true);
  });
});

describe("format", () => {
  it("Indian grouping", () => {
    expect(groupIndian(0)).toBe("0");
    expect(groupIndian(999)).toBe("999");
    expect(groupIndian(1_000)).toBe("1,000");
    expect(groupIndian(100_000)).toBe("1,00,000");
    expect(groupIndian(1_234_567)).toBe("12,34,567");
    expect(groupIndian(50_000_000)).toBe("5,00,00,000");
    expect(groupIndian(21_695.6)).toBe("21,696");
    expect(formatINR(1_234_567)).toBe("₹12,34,567");
  });

  it("amount in words", () => {
    expect(amountInWords(2_500_000)).toBe("25 lakh");
    expect(amountInWords(1_250_000)).toBe("12.5 lakh");
    expect(amountInWords(12_000_000)).toBe("1.2 crore");
    expect(amountInWords(50_000_000)).toBe("5 crore");
    expect(amountInWords(50_000)).toBe("50 thousand");
    expect(amountInWords(500)).toBe("500");
  });
});

describe("amount scale (stepped slider)", () => {
  it("has the three step ranges, strictly increasing, no duplicates", () => {
    expect(AMOUNT_STEPS).toHaveLength(150);
    expect(AMOUNT_MIN).toBe(50_000);
    expect(AMOUNT_MAX).toBe(50_000_000);
    for (let i = 1; i < AMOUNT_STEPS.length; i++) {
      expect(AMOUNT_STEPS[i]).toBeGreaterThan(AMOUNT_STEPS[i - 1]);
    }
    const gaps = (from: number, to: number) =>
      new Set(
        AMOUNT_STEPS.slice(1)
          .map((v, i) => [AMOUNT_STEPS[i], v - AMOUNT_STEPS[i]] as const)
          .filter(([prev]) => prev >= from && prev < to)
          .map(([, gap]) => gap),
      );
    expect([...gaps(50_000, 1_000_000)]).toEqual([50_000]);
    expect([...gaps(1_000_000, 10_000_000)]).toEqual([100_000]);
    expect([...gaps(10_000_000, 50_000_000)]).toEqual([1_000_000]);
    expect(AMOUNT_STEPS.filter((v) => v === 1_000_000)).toHaveLength(1);
    expect(AMOUNT_STEPS.filter((v) => v === 10_000_000)).toHaveLength(1);
  });

  it("maps positions and amounts both ways", () => {
    expect(amountAt(0)).toBe(50_000);
    expect(amountAt(AMOUNT_LAST_INDEX)).toBe(50_000_000);
    expect(amountAt(-5)).toBe(50_000);
    expect(amountAt(999)).toBe(50_000_000);
    expect(amountAt(nearestAmountIndex(2_500_000))).toBe(2_500_000);
    expect(nearestAmountIndex(1_000_000)).toBe(19);
    expect(nearestAmountIndex(10_000_000)).toBe(109);
    for (let i = 0; i <= AMOUNT_LAST_INDEX; i++)
      expect(nearestAmountIndex(amountAt(i))).toBe(i);
  });

  it("typed amounts snap the thumb to the nearest step", () => {
    expect(amountAt(nearestAmountIndex(2_523_456))).toBe(2_500_000);
    expect(amountAt(nearestAmountIndex(2_560_000))).toBe(2_600_000);
    expect(amountAt(nearestAmountIndex(74_999))).toBe(50_000);
    expect(amountAt(nearestAmountIndex(75_000))).toBe(50_000); // tie → lower step
    expect(amountAt(nearestAmountIndex(12_345_678))).toBe(12_000_000);
    expect(nearestAmountIndex(10)).toBe(0);
    expect(nearestAmountIndex(9e9)).toBe(AMOUNT_LAST_INDEX);
  });

  it("₹25 lakh sits about a quarter of the way along the track", () => {
    expect(nearestAmountIndex(2_500_000) / AMOUNT_LAST_INDEX).toBeCloseTo(
      0.228,
      2,
    );
  });
});
