export type SimulatorMode = "budget" | "leads";
export type SimulatorInput = {
  mode: SimulatorMode;
  amount: number;
  costPerLead: number;
  conversionPercent: number;
  customerRevenue: number;
};

export function parseSimulatorNumber(value: string): number | null {
  if (!value.trim()) return null;
  const number = Number(value);
  return Number.isFinite(number) && number >= 0 ? number : null;
}

export function calculateGrowth(input: SimulatorInput) {
  const { amount, costPerLead, conversionPercent, customerRevenue, mode } = input;
  if (![amount, costPerLead, conversionPercent, customerRevenue].every(Number.isFinite)
    || amount < 0 || costPerLead <= 0 || conversionPercent < 0
    || conversionPercent > 100 || customerRevenue < 0) return null;
  const leads = mode === "budget" ? amount / costPerLead : amount;
  const spend = mode === "budget" ? amount : amount * costPerLead;
  const customers = leads * conversionPercent / 100;
  const revenue = customers * customerRevenue;
  const roas = spend > 0 ? revenue / spend : null;
  if (![leads, spend, customers, revenue].every(Number.isFinite)
    || (roas !== null && !Number.isFinite(roas))) return null;
  return { leads, spend, customers, revenue, roas };
}

export function switchSimulatorMode(input: SimulatorInput, mode: SimulatorMode): SimulatorInput | null {
  const result = calculateGrowth(input);
  return result ? { ...input, mode, amount: mode === "budget" ? result.spend : result.leads } : null;
}

export function formatProjection(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}
