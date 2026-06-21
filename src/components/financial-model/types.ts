export interface Assumptions {
  startingRevenue: number;
  revenueGrowth: number;
  segmentSplit: [number, number, number];
  cogsPct: number;
  cogsMaterialsPct: number;
  cogsLaborPct: number;
  cogsOverheadPct: number;
  totalOpex: number;
  opexGrowth: number;
  salariesPct: number;
  rentPct: number;
  marketingPct: number;
  otherOpexPct: number;
  depreciation: number;
  amortization: number;
  capex: number;
  capexGrowth: number;
  arDays: number;
  inventoryDays: number;
  apDays: number;
  debtBalance: number;
  interestRate: number;
  debtRepayment: number;
  taxRate: number;
  dividendPayoutRate: number;
  discountRate: number;
  terminalGrowthRate: number;
  projectionYears: number;
  inflationRate: number;
}

export interface YearData {
  year: number;
  revenue: number;
  productRevenue: number;
  servicesRevenue: number;
  subscriptionRevenue: number;
  cogs: number;
  cogsMaterials: number;
  cogsLabor: number;
  cogsOverhead: number;
  grossProfit: number;
  grossMargin: number;
  operatingExpenses: number;
  salaries: number;
  rent: number;
  marketing: number;
  otherOpex: number;
  depreciation: number;
  amortization: number;
  ebitda: number;
  ebitdaMargin: number;
  ebit: number;
  ebitMargin: number;
  interestExpense: number;
  debtBalance: number;
  ebt: number;
  tax: number;
  taxRateEffective: number;
  netIncome: number;
  netMargin: number;
  dividends: number;
  retainedEarnings: number;
  capex: number;
  workingCapitalChange: number;
  arBalance: number;
  inventoryBalance: number;
  apBalance: number;
  freeCashFlow: number;
  freeCashFlowToEquity: number;
  cumulativeFCF: number;
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
  cash: number;
  roe: number;
  roa: number;
  currentRatio: number;
  debtToEquity: number;
  interestCoverage: number;
  assetTurnover: number;
  breakEvenRevenue: number;
  discountFactor: number;
  pvOfFCF: number;
}

export const DEFAULT_ASSUMPTIONS: Assumptions = {
  startingRevenue: 500000,
  revenueGrowth: 12,
  segmentSplit: [50, 30, 20],
  cogsPct: 38,
  cogsMaterialsPct: 55,
  cogsLaborPct: 30,
  cogsOverheadPct: 15,
  totalOpex: 120000,
  opexGrowth: 4,
  salariesPct: 50,
  rentPct: 15,
  marketingPct: 20,
  otherOpexPct: 15,
  depreciation: 15000,
  amortization: 5000,
  capex: 25000,
  capexGrowth: 5,
  arDays: 45,
  inventoryDays: 30,
  apDays: 35,
  debtBalance: 100000,
  interestRate: 6.5,
  debtRepayment: 20000,
  taxRate: 26,
  dividendPayoutRate: 30,
  discountRate: 10,
  terminalGrowthRate: 2.5,
  projectionYears: 5,
  inflationRate: 2.5,
};

export function calculateModel(a: Assumptions): YearData[] {
  const results: YearData[] = [];
  let revenue = a.startingRevenue;
  let opex = a.totalOpex;
  let cumulativeFCF = 0;
  let cash = a.startingRevenue * 0.1;
  let totalEquity = a.startingRevenue * 0.3;
  let debtBal = a.debtBalance;
  let arBal = 0;
  let invBal = 0;
  let apBal = 0;
  let fixedCosts = opex * 0.6;

  for (let i = 1; i <= a.projectionYears; i++) {
    const year = new Date().getFullYear() + i - 1;
    if (i > 1) {
      revenue = revenue * (1 + a.revenueGrowth / 100);
      opex = opex * (1 + a.opexGrowth / 100);
      fixedCosts = fixedCosts * (1 + a.inflationRate / 100);
    }

    const productRevenue = revenue * (a.segmentSplit[0] / 100);
    const servicesRevenue = revenue * (a.segmentSplit[1] / 100);
    const subscriptionRevenue = revenue * (a.segmentSplit[2] / 100);

    const cogs = revenue * (a.cogsPct / 100);
    const cogsMaterials = cogs * (a.cogsMaterialsPct / 100);
    const cogsLabor = cogs * (a.cogsLaborPct / 100);
    const cogsOverhead = cogs * (a.cogsOverheadPct / 100);

    const grossProfit = revenue - cogs;
    const grossMargin = (grossProfit / revenue) * 100;

    const salaries = opex * (a.salariesPct / 100);
    const rent = opex * (a.rentPct / 100);
    const marketing = opex * (a.marketingPct / 100);
    const otherOpex = opex * (a.otherOpexPct / 100);

    const da = a.depreciation + a.amortization;
    const ebitda = grossProfit - opex;
    const ebitdaMargin = (ebitda / revenue) * 100;
    const ebit = ebitda - da;
    const ebitMargin = (ebit / revenue) * 100;

    const interestExpense = Math.max(0, debtBal * (a.interestRate / 100));
    debtBal = Math.max(0, debtBal - a.debtRepayment);

    const ebt = ebit - interestExpense;
    const tax = Math.max(0, ebt * (a.taxRate / 100));
    const taxRateEffective = ebt > 0 ? (tax / ebt) * 100 : 0;
    const netIncome = ebt - tax;
    const netMargin = (netIncome / revenue) * 100;
    const dividends = netIncome > 0 ? netIncome * (a.dividendPayoutRate / 100) : 0;
    const retainedEarnings = netIncome - dividends;

    const capex = a.capex * Math.pow(1 + a.capexGrowth / 100, i - 1);

    arBal = (revenue / 365) * a.arDays;
    invBal = (cogs / 365) * a.inventoryDays;
    apBal = (cogs / 365) * a.apDays;
    const wcBal = arBal + invBal - apBal;
    const prevWc = i === 1 ? wcBal * 0.8 : results[i - 2] ? (results[i - 2].arBalance + results[i - 2].inventoryBalance - results[i - 2].apBalance) : wcBal * 0.8;
    const workingCapitalChange = wcBal - prevWc;

    const freeCashFlow = netIncome + da - capex - workingCapitalChange;
    const freeCashFlowToEquity = freeCashFlow - interestExpense * (1 - a.taxRate / 100) + (a.debtRepayment > 0 ? a.debtRepayment : 0);
    cumulativeFCF += freeCashFlow;

    totalEquity += retainedEarnings;
    const totalLiabilities = debtBal + apBal;
    const totalAssets = totalEquity + totalLiabilities;
    cash += freeCashFlow;

    const roe = totalEquity > 0 ? (netIncome / totalEquity) * 100 : 0;
    const roa = totalAssets > 0 ? (netIncome / totalAssets) * 100 : 0;
    const currentAssets = cash + arBal + invBal;
    const currentLiabilities = apBal + (debtBal > 0 ? a.debtRepayment : 0);
    const currentRatio = currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
    const debtToEquity = totalEquity > 0 ? debtBal / totalEquity : 0;
    const interestCoverage = interestExpense > 0 ? ebitda / interestExpense : 999;
    const assetTurnover = totalAssets > 0 ? revenue / totalAssets : 0;
    const contributionMarginRatio = revenue > 0 ? grossProfit / revenue : 0;
    const breakEvenRevenue = contributionMarginRatio > 0 ? fixedCosts / contributionMarginRatio : 0;

    const discountFactor = 1 / Math.pow(1 + a.discountRate / 100, i);
    const pvOfFCF = freeCashFlow * discountFactor;

    results.push({
      year, revenue: Math.round(revenue),
      productRevenue: Math.round(productRevenue), servicesRevenue: Math.round(servicesRevenue), subscriptionRevenue: Math.round(subscriptionRevenue),
      cogs: Math.round(cogs), cogsMaterials: Math.round(cogsMaterials), cogsLabor: Math.round(cogsLabor), cogsOverhead: Math.round(cogsOverhead),
      grossProfit: Math.round(grossProfit), grossMargin: Math.round(grossMargin * 10) / 10,
      operatingExpenses: Math.round(opex), salaries: Math.round(salaries), rent: Math.round(rent), marketing: Math.round(marketing), otherOpex: Math.round(otherOpex),
      depreciation: a.depreciation, amortization: a.amortization,
      ebitda: Math.round(ebitda), ebitdaMargin: Math.round(ebitdaMargin * 10) / 10,
      ebit: Math.round(ebit), ebitMargin: Math.round(ebitMargin * 10) / 10,
      interestExpense: Math.round(interestExpense), debtBalance: Math.round(debtBal),
      ebt: Math.round(ebt), tax: Math.round(tax), taxRateEffective: Math.round(taxRateEffective * 10) / 10,
      netIncome: Math.round(netIncome), netMargin: Math.round(netMargin * 10) / 10,
      dividends: Math.round(dividends), retainedEarnings: Math.round(retainedEarnings),
      capex: Math.round(capex), workingCapitalChange: Math.round(workingCapitalChange),
      arBalance: Math.round(arBal), inventoryBalance: Math.round(invBal), apBalance: Math.round(apBal),
      freeCashFlow: Math.round(freeCashFlow), freeCashFlowToEquity: Math.round(freeCashFlowToEquity), cumulativeFCF: Math.round(cumulativeFCF),
      totalAssets: Math.round(totalAssets), totalLiabilities: Math.round(totalLiabilities), totalEquity: Math.round(totalEquity), cash: Math.round(cash),
      roe: Math.round(roe * 10) / 10, roa: Math.round(roa * 10) / 10,
      currentRatio: Math.round(currentRatio * 100) / 100, debtToEquity: Math.round(debtToEquity * 100) / 100,
      interestCoverage: Math.round(interestCoverage * 10) / 10, assetTurnover: Math.round(assetTurnover * 100) / 100,
      breakEvenRevenue: Math.round(breakEvenRevenue),
      discountFactor: Math.round(discountFactor * 1000) / 1000, pvOfFCF: Math.round(pvOfFCF),
    });
  }
  return results;
}

export function calculateDCF(data: YearData[], a: Assumptions) {
  const pvFCF = data.reduce((sum, d) => sum + d.pvOfFCF, 0);
  const lastFCF = data[data.length - 1].freeCashFlow;
  const terminalValue = lastFCF * (1 + a.terminalGrowthRate / 100) / (a.discountRate / 100 - a.terminalGrowthRate / 100);
  const pvTerminal = terminalValue * data[data.length - 1].discountFactor;
  const enterpriseValue = pvFCF + pvTerminal;
  const netDebt = data[data.length - 1].debtBalance - data[data.length - 1].cash;
  const equityValue = enterpriseValue - netDebt;
  return {
    enterpriseValue: Math.round(enterpriseValue),
    equityValue: Math.round(equityValue),
    impliedSharePrice: Math.round(equityValue / 10000),
    pvTerminal: Math.round(pvTerminal),
    pvFCF: Math.round(pvFCF),
  };
}

export function fmt(value: number): string {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(value);
}

export function fmtK(value: number): string {
  if (Math.abs(value) >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(0)}k`;
  return `$${value.toFixed(0)}`;
}

export function fmtPct(value: number): string {
  return `${value.toFixed(1)}%`;
}

export const tooltipStyle = { backgroundColor: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" };

export interface Scenario {
  name: string;
  color: string;
  assumptions: Partial<Assumptions>;
}

export const SCENARIOS: Scenario[] = [
  { name: "Bear", color: "#EF4444", assumptions: { revenueGrowth: 5, cogsPct: 44, opexGrowth: 5, inflationRate: 3.5 } },
  { name: "Base", color: "#10B981", assumptions: {} },
  { name: "Bull", color: "#3B82F6", assumptions: { revenueGrowth: 20, cogsPct: 34, opexGrowth: 3, inflationRate: 2 } },
];
