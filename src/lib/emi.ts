/**
 * EMI maths (PRD F3). Pure functions, no rounding inside: round only for display.
 *
 *   EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
 *   r = annual rate / 12 / 100, n = months. When r = 0, EMI = P / n.
 */

export type EmiInput = {
  /** Loan amount in rupees. */
  principal: number;
  /** Interest rate per year, in percent (8.5 means 8.5%). */
  annualRate: number;
  /** Tenure in months (whole number, at least 1). */
  months: number;
};

export type EmiResult = {
  emi: number;
  totalInterest: number;
  totalPayable: number;
};

export type YearRow = {
  /** 1-based year of the loan. */
  year: number;
  principalPaid: number;
  interestPaid: number;
  /** Outstanding balance at the end of the year. */
  balance: number;
};

function assertInput({ principal, annualRate, months }: EmiInput): void {
  if (!Number.isFinite(principal) || principal < 0) {
    throw new RangeError("principal must be a finite number ≥ 0");
  }
  if (!Number.isFinite(annualRate) || annualRate < 0) {
    throw new RangeError("annualRate must be a finite number ≥ 0");
  }
  if (!Number.isInteger(months) || months < 1) {
    throw new RangeError("months must be a whole number ≥ 1");
  }
}

/** Monthly instalment. */
export function monthlyEmi(input: EmiInput): number {
  assertInput(input);
  const { principal, annualRate, months } = input;
  const r = annualRate / 12 / 100;
  if (r === 0) return principal / months;
  const growth = (1 + r) ** months;
  return (principal * r * growth) / (growth - 1);
}

export function calculateEmi(input: EmiInput): EmiResult {
  const emi = monthlyEmi(input);
  const totalPayable = emi * input.months;
  return {
    emi,
    totalInterest: totalPayable - input.principal,
    totalPayable,
  };
}

/**
 * Amortisation grouped by loan year (the last year may be shorter than 12 months).
 * The final balance is exactly 0.
 */
export function yearlyBreakdown(input: EmiInput): YearRow[] {
  const emi = monthlyEmi(input);
  const r = input.annualRate / 12 / 100;
  const rows: YearRow[] = [];
  let balance = input.principal;

  for (let start = 0; start < input.months; start += 12) {
    const end = Math.min(start + 12, input.months);
    let principalPaid = 0;
    let interestPaid = 0;
    for (let month = start; month < end; month++) {
      const interest = balance * r;
      // The last instalment clears whatever floating-point remainder is left.
      const toPrincipal = month === input.months - 1 ? balance : emi - interest;
      interestPaid += interest;
      principalPaid += toPrincipal;
      balance -= toPrincipal;
    }
    rows.push({
      year: rows.length + 1,
      principalPaid,
      interestPaid,
      balance: end === input.months ? 0 : Math.max(balance, 0),
    });
  }
  return rows;
}
