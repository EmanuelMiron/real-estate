export interface MortgageInput {
  homePrice: number;
  downPaymentAmount: number;
  downPaymentPercent: number;
  interestRate: number;
  loanTerm: number; // in years
  propertyTax: number; // annual
  homeInsurance: number; // annual
  hoaFees: number; // monthly
}

export interface MortgageCalculation {
  monthlyPayment: number;
  principalAndInterest: number;
  monthlyPropertyTax: number;
  monthlyHomeInsurance: number;
  monthlyHoaFees: number;
  totalMonthlyPayment: number;
  totalInterest: number;
  totalCost: number;
  amortizationSchedule: AmortizationEntry[];
}

export interface AmortizationEntry {
  month: number;
  principal: number;
  interest: number;
  balance: number;
  equity: number;
}

export interface PaymentBreakdown {
  principal: number;
  interest: number;
  propertyTax: number;
  insurance: number;
  hoa: number;
}