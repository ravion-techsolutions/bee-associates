/**
 * Solar savings estimator.
 * All values are transparent assumptions for Kerala conditions.
 * TODO: refine with real tariff/irradiance data for the customer's area.
 *
 * Assumptions:
 * - Average electricity tariff: ₹7.5 per unit (kWh) (blended domestic slab)
 * - 1 kW solar produces ~4.0 units/day in Kerala (≈120 units/month)
 * - System cost benchmark: ₹60,000 per kW (on-grid, indicative; varies by brand/scope)
 * - CO2 emission factor: 0.82 kg per kWh (India grid average)
 */
export const SOLAR_ASSUMPTIONS = {
  tariffPerUnit: 7.5,
  unitsPerKwPerMonth: 120,
  costPerKw: 60000,
  co2KgPerUnit: 0.82,
};

export function calculateSolarSavings(monthlyBillRs) {
  const bill = Math.max(0, Number(monthlyBillRs) || 0);
  if (bill <= 0) {
    return { systemKw: 0, monthlySavings: 0, annualSavings: 0, paybackYears: 0, co2KgPerYear: 0, monthlyUnits: 0 };
  }
  const monthlyUnits = bill / SOLAR_ASSUMPTIONS.tariffPerUnit;
  const rawKw = monthlyUnits / SOLAR_ASSUMPTIONS.unitsPerKwPerMonth;
  // Round to nearest 0.5 kW, minimum 1 kW
  const systemKw = Math.max(1, Math.round(rawKw * 2) / 2);
  const generatedUnits = systemKw * SOLAR_ASSUMPTIONS.unitsPerKwPerMonth;
  const monthlySavings = Math.min(bill, generatedUnits * SOLAR_ASSUMPTIONS.tariffPerUnit);
  const annualSavings = monthlySavings * 12;
  const systemCost = systemKw * SOLAR_ASSUMPTIONS.costPerKw;
  const paybackYears = annualSavings > 0 ? systemCost / annualSavings : 0;
  const co2KgPerYear = generatedUnits * 12 * SOLAR_ASSUMPTIONS.co2KgPerUnit;

  return {
    systemKw,
    monthlySavings: Math.round(monthlySavings),
    annualSavings: Math.round(annualSavings),
    paybackYears: Math.round(paybackYears * 10) / 10,
    co2KgPerYear: Math.round(co2KgPerYear),
    monthlyUnits: Math.round(generatedUnits),
  };
}

export function formatINR(n) {
  return "₹" + Number(n).toLocaleString("en-IN");
}
