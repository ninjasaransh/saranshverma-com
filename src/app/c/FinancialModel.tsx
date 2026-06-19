"use client";

import { useState, useCallback, useMemo } from "react";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell,
  ComposedChart
} from "recharts";
import {
  Calculator, TrendingUp, DollarSign, PieChart as PieIcon, Download, RotateCcw,
  Building2, Users, Megaphone, Wrench, Package, Truck, CreditCard, Landmark,
  BarChart3, Target, Percent, ArrowUpRight, ArrowDownRight, Minus, Layers,
  ChevronDown, ChevronUp, AlertCircle, CheckCircle2
} from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface Assumptions {
  // Revenue
  startingRevenue: number;
  revenueGrowth: number;
  segmentSplit: [number, number, number]; // Product, Services, Subscription

  // COGS Breakdown
  cogsPct: number;
  cogsMaterialsPct: number;
  cogsLaborPct: number;
  cogsOverheadPct: number;

  // OpEx Breakdown
  totalOpex: number;
  opexGrowth: number;
  salariesPct: number;
  rentPct: number;
  marketingPct: number;
  otherOpexPct: number;

  // D&A
  depreciation: number;
  amortization: number;

  // Capital
  capex: number;
  capexGrowth: number;

  // Working Capital (days)
  arDays: number;
  inventoryDays: number;
  apDays: number;

  // Debt & Interest
  debtBalance: number;
  interestRate: number;
  debtRepayment: number;

  // Tax & Dividends
  taxRate: number;
  dividendPayoutRate: number;

  // DCF / Valuation
  discountRate: number; // WACC
  terminalGrowthRate: number;
  projectionYears: number;

  // Inflation
  inflationRate: number;
}

interface YearData {
  year: number;
  // Revenue
  revenue: number;
  productRevenue: number;
  servicesRevenue: number;
  subscriptionRevenue: number;
  // COGS
  cogs: number;
  cogsMaterials: number;
  cogsLabor: number;
  cogsOverhead: number;
  // Gross
  grossProfit: number;
  grossMargin: number;
  // OpEx
  operatingExpenses: number;
  salaries: number;
  rent: number;
  marketing: number;
  otherOpex: number;
  // D&A
  depreciation: number;
  amortization: number;
  // Operating
  ebitda: number;
  ebitdaMargin: number;
  ebit: number;
  ebitMargin: number;
  // Interest
  interestExpense: number;
  debtBalance: number;
  // Pre-tax
  ebt: number; // earnings before tax
  tax: number;
  taxRateEffective: number;
  // Net
  netIncome: number;
  netMargin: number;
  // Dividends
  dividends: number;
  retainedEarnings: number;
  // Cash Flow
  capex: number;
  workingCapitalChange: number;
  arBalance: number;
  inventoryBalance: number;
  apBalance: number;
  freeCashFlow: number;
  freeCashFlowToEquity: number;
  cumulativeFCF: number;
  // Balance Sheet
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
  cash: number;
  // Ratios
  roe: number;
  roa: number;
  currentRatio: number;
  debtToEquity: number;
  interestCoverage: number;
  assetTurnover: number;
  // Break-even
  breakEvenRevenue: number;
  // DCF
  discountFactor: number;
  pvOfFCF: number;
}

interface Scenario {
  name: string;
  color: string;
  assumptions: Partial<Assumptions>;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const DEFAULT_ASSUMPTIONS: Assumptions = {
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

const SCENARIOS: Scenario[] = [
  { name: "Bear", color: "#EF4444", assumptions: { revenueGrowth: 5, cogsPct: 44, opexGrowth: 5, inflationRate: 3.5 } },
  { name: "Base", color: "#10B981", assumptions: {} },
  { name: "Bull", color: "#3B82F6", assumptions: { revenueGrowth: 20, cogsPct: 34, opexGrowth: 3, inflationRate: 2 } },
];

// ─── Calculation Engine ──────────────────────────────────────────────────────

function calculateModel(a: Assumptions): YearData[] {
  const results: YearData[] = [];
  let revenue = a.startingRevenue;
  let opex = a.totalOpex;
  let cumulativeFCF = 0;
  let cash = a.startingRevenue * 0.1; // start with 10% of revenue as cash
  let totalEquity = a.startingRevenue * 0.3;
  let totalAssets = a.startingRevenue * 0.5;
  let debtBal = a.debtBalance;
  let arBal = 0;
  let invBal = 0;
  let apBal = 0;
  let fixedCosts = opex * 0.6; // 60% of opex is fixed

  for (let i = 1; i <= a.projectionYears; i++) {
    const year = new Date().getFullYear() + i - 1;

    if (i > 1) {
      revenue = revenue * (1 + a.revenueGrowth / 100);
      opex = opex * (1 + a.opexGrowth / 100);
      fixedCosts = fixedCosts * (1 + a.inflationRate / 100);
    }

    // Revenue by segment
    const productRevenue = revenue * (a.segmentSplit[0] / 100);
    const servicesRevenue = revenue * (a.segmentSplit[1] / 100);
    const subscriptionRevenue = revenue * (a.segmentSplit[2] / 100);

    // COGS breakdown
    const cogs = revenue * (a.cogsPct / 100);
    const cogsMaterials = cogs * (a.cogsMaterialsPct / 100);
    const cogsLabor = cogs * (a.cogsLaborPct / 100);
    const cogsOverhead = cogs * (a.cogsOverheadPct / 100);

    const grossProfit = revenue - cogs;
    const grossMargin = (grossProfit / revenue) * 100;

    // OpEx breakdown
    const salaries = opex * (a.salariesPct / 100);
    const rent = opex * (a.rentPct / 100);
    const marketing = opex * (a.marketingPct / 100);
    const otherOpex = opex * (a.otherOpexPct / 100);

    // D&A
    const da = a.depreciation + a.amortization;

    // Operating
    const ebitda = grossProfit - opex;
    const ebitdaMargin = (ebitda / revenue) * 100;
    const ebit = ebitda - da;
    const ebitMargin = (ebit / revenue) * 100;

    // Interest
    const interestExpense = Math.max(0, debtBal * (a.interestRate / 100));
    debtBal = Math.max(0, debtBal - a.debtRepayment);

    // Pre-tax
    const ebt = ebit - interestExpense;
    const tax = Math.max(0, ebt * (a.taxRate / 100));
    const taxRateEffective = ebt > 0 ? (tax / ebt) * 100 : 0;

    // Net
    const netIncome = ebt - tax;
    const netMargin = (netIncome / revenue) * 100;

    // Dividends
    const dividends = netIncome > 0 ? netIncome * (a.dividendPayoutRate / 100) : 0;
    const retainedEarnings = netIncome - dividends;

    // CapEx
    const capex = a.capex * Math.pow(1 + a.capexGrowth / 100, i - 1);

    // Working Capital
    arBal = (revenue / 365) * a.arDays;
    invBal = (cogs / 365) * a.inventoryDays;
    apBal = (cogs / 365) * a.apDays;
    const wcBal = arBal + invBal - apBal;
    const prevWc = i === 1 ? wcBal * 0.8 : results[i - 2] ? (results[i - 2].arBalance + results[i - 2].inventoryBalance - results[i - 2].apBalance) : wcBal * 0.8;
    const workingCapitalChange = wcBal - prevWc;

    // Free Cash Flow
    const freeCashFlow = netIncome + da - capex - workingCapitalChange;
    const freeCashFlowToEquity = freeCashFlow - interestExpense * (1 - a.taxRate / 100) + (a.debtRepayment > 0 ? a.debtRepayment : 0);
    cumulativeFCF += freeCashFlow;

    // Balance Sheet (simplified)
    totalEquity += retainedEarnings;
    totalAssets = totalAssets + netIncome - dividends + (i === 1 ? 0 : 0); // simplified
    const totalLiabilities = debtBal + apBal;
    totalAssets = totalEquity + totalLiabilities; // balance
    cash += freeCashFlow;

    // Ratios
    const roe = totalEquity > 0 ? (netIncome / totalEquity) * 100 : 0;
    const roa = totalAssets > 0 ? (netIncome / totalAssets) * 100 : 0;
    const currentAssets = cash + arBal + invBal;
    const currentLiabilities = apBal + (debtBal > 0 ? a.debtRepayment : 0);
    const currentRatio = currentLiabilities > 0 ? currentAssets / currentLiabilities : 0;
    const debtToEquity = totalEquity > 0 ? debtBal / totalEquity : 0;
    const interestCoverage = interestExpense > 0 ? ebitda / interestExpense : 999;
    const assetTurnover = totalAssets > 0 ? revenue / totalAssets : 0;

    // Break-even
    const contributionMarginRatio = revenue > 0 ? grossProfit / revenue : 0;
    const breakEvenRevenue = contributionMarginRatio > 0 ? fixedCosts / contributionMarginRatio : 0;

    // DCF
    const discountFactor = 1 / Math.pow(1 + a.discountRate / 100, i);
    const pvOfFCF = freeCashFlow * discountFactor;

    results.push({
      year,
      revenue: Math.round(revenue),
      productRevenue: Math.round(productRevenue),
      servicesRevenue: Math.round(servicesRevenue),
      subscriptionRevenue: Math.round(subscriptionRevenue),
      cogs: Math.round(cogs),
      cogsMaterials: Math.round(cogsMaterials),
      cogsLabor: Math.round(cogsLabor),
      cogsOverhead: Math.round(cogsOverhead),
      grossProfit: Math.round(grossProfit),
      grossMargin: Math.round(grossMargin * 10) / 10,
      operatingExpenses: Math.round(opex),
      salaries: Math.round(salaries),
      rent: Math.round(rent),
      marketing: Math.round(marketing),
      otherOpex: Math.round(otherOpex),
      depreciation: a.depreciation,
      amortization: a.amortization,
      ebitda: Math.round(ebitda),
      ebitdaMargin: Math.round(ebitdaMargin * 10) / 10,
      ebit: Math.round(ebit),
      ebitMargin: Math.round(ebitMargin * 10) / 10,
      interestExpense: Math.round(interestExpense),
      debtBalance: Math.round(debtBal),
      ebt: Math.round(ebt),
      tax: Math.round(tax),
      taxRateEffective: Math.round(taxRateEffective * 10) / 10,
      netIncome: Math.round(netIncome),
      netMargin: Math.round(netMargin * 10) / 10,
      dividends: Math.round(dividends),
      retainedEarnings: Math.round(retainedEarnings),
      capex: Math.round(capex),
      workingCapitalChange: Math.round(workingCapitalChange),
      arBalance: Math.round(arBal),
      inventoryBalance: Math.round(invBal),
      apBalance: Math.round(apBal),
      freeCashFlow: Math.round(freeCashFlow),
      freeCashFlowToEquity: Math.round(freeCashFlowToEquity),
      cumulativeFCF: Math.round(cumulativeFCF),
      totalAssets: Math.round(totalAssets),
      totalLiabilities: Math.round(totalLiabilities),
      totalEquity: Math.round(totalEquity),
      cash: Math.round(cash),
      roe: Math.round(roe * 10) / 10,
      roa: Math.round(roa * 10) / 10,
      currentRatio: Math.round(currentRatio * 100) / 100,
      debtToEquity: Math.round(debtToEquity * 100) / 100,
      interestCoverage: Math.round(interestCoverage * 10) / 10,
      assetTurnover: Math.round(assetTurnover * 100) / 100,
      breakEvenRevenue: Math.round(breakEvenRevenue),
      discountFactor: Math.round(discountFactor * 1000) / 1000,
      pvOfFCF: Math.round(pvOfFCF),
    });
  }

  return results;
}

function calculateDCF(data: YearData[], a: Assumptions): { enterpriseValue: number; equityValue: number; impliedSharePrice: number; pvTerminal: number; pvFCF: number } {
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
    impliedSharePrice: Math.round(equityValue / 10000), // assume 10k shares
    pvTerminal: Math.round(pvTerminal),
    pvFCF: Math.round(pvFCF),
  };
}

// ─── Formatting ──────────────────────────────────────────────────────────────

function fmt(value: number): string {
  return new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(value);
}

function fmtK(value: number): string {
  if (Math.abs(value) >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (Math.abs(value) >= 1000) return `$${(value / 1000).toFixed(0)}k`;
  return `$${value.toFixed(0)}`;
}

function fmtPct(value: number): string {
  return `${value.toFixed(1)}%`;
}

const tooltipStyle = { backgroundColor: "#111827", border: "1px solid #374151", borderRadius: 8, color: "#fff" };

// ─── UI Components ───────────────────────────────────────────────────────────

function SliderInput({ label, value, onChange, min, max, step, prefix = "", suffix = "", icon }: {
  label: string; value: number; onChange: (v: number) => void;
  min: number; max: number; step: number; prefix?: string; suffix?: string; icon?: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm items-center">
        <span className="text-gray-400 flex items-center gap-1.5">{icon}{label}</span>
        <span className="text-emerald-400 font-mono font-medium text-xs">
          {prefix}{value.toLocaleString()}{suffix}
        </span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
      />
    </div>
  );
}

function CollapsibleSection({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full text-xs text-gray-500 uppercase tracking-widest py-2 hover:text-gray-300 transition">
        <span>{title}</span>
        {open ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>
      {open && <div className="space-y-3 pb-2">{children}</div>}
    </div>
  );
}

function KPICard({ label, value, sub, icon: Icon, color, trend }: {
  label: string; value: string; sub?: string; icon: React.ElementType; color: string; trend?: "up" | "down" | "neutral";
}) {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-3">
      <div className="flex items-center gap-1.5 mb-1">
        <Icon size={12} className={color} />
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</span>
        {trend && (
          trend === "up" ? <ArrowUpRight size={10} className="text-green-400" /> :
          trend === "down" ? <ArrowDownRight size={10} className="text-red-400" /> :
          <Minus size={10} className="text-gray-500" />
        )}
      </div>
      <p className={`text-base font-bold font-mono ${color}`}>{value}</p>
      {sub && <p className="text-[10px] text-gray-600 mt-0.5">{sub}</p>}
    </div>
  );
}

function TableRow({ label, values, bold, highlight, isPct, isCurrency, indent }: {
  label: string; values: number[]; bold?: boolean; highlight?: boolean;
  isPct?: boolean; isCurrency?: boolean; indent?: boolean;
}) {
  const fmtVal = (v: number) => isPct ? fmtPct(v) : isCurrency ? fmt(v) : v.toLocaleString();
  return (
    <tr className={`border-t border-gray-800/50 ${highlight ? "bg-emerald-500/5" : ""}`}>
      <td className={`p-2.5 text-gray-300 text-xs ${bold ? "font-semibold" : ""} ${indent ? "pl-6" : ""}`}>{label}</td>
      {values.map((v, i) => (
        <td key={i} className={`p-2.5 text-right text-xs font-mono ${bold ? "font-semibold text-white" : "text-gray-400"} ${highlight ? "text-emerald-400" : ""}`}>
          {fmtVal(v)}
        </td>
      ))}
    </tr>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

type TabId = "dashboard" | "income" | "balance" | "cashflow" | "dcf" | "ratios" | "scenarios";

export default function FinancialModel() {
  const [assumptions, setAssumptions] = useState<Assumptions>(DEFAULT_ASSUMPTIONS);
  const [activeTab, setActiveTab] = useState<TabId>("dashboard");

  const data = useMemo(() => calculateModel(assumptions), [assumptions]);
  const dcf = useMemo(() => calculateDCF(data, assumptions), [data, assumptions]);

  const update = useCallback((key: keyof Assumptions, value: number) => {
    setAssumptions((prev) => ({ ...prev, [key]: value }));
  }, []);
  const updateSegment = useCallback((index: number, value: number) => {
    setAssumptions((prev) => {
      const newSplit: [number, number, number] = [...prev.segmentSplit];
      newSplit[index] = value;
      // Normalize to 100%
      const total = newSplit[0] + newSplit[1] + newSplit[2];
      if (total !== 100) {
        const otherIndices = [0, 1, 2].filter(i => i !== index);
        const remaining = 100 - value;
        const oldOtherTotal = prev.segmentSplit[otherIndices[0]] + prev.segmentSplit[otherIndices[1]];
        if (oldOtherTotal > 0) {
          newSplit[otherIndices[0]] = Math.round((prev.segmentSplit[otherIndices[0]] / oldOtherTotal) * remaining);
          newSplit[otherIndices[1]] = remaining - newSplit[otherIndices[0]];
        } else {
          newSplit[otherIndices[0]] = remaining / 2;
          newSplit[otherIndices[1]] = remaining / 2;
        }
      }
      return { ...prev, segmentSplit: newSplit };
    });
  }, []);;

  const reset = () => setAssumptions(DEFAULT_ASSUMPTIONS);

  const exportCSV = () => {
    const headers = ["Year","Revenue","Product Rev","Services Rev","Subscription Rev","COGS","Gross Profit","Gross Margin %","Salaries","Rent","Marketing","Other OpEx","Total OpEx","EBITDA","EBITDA Margin %","Depreciation","Amortization","EBIT","Interest Expense","EBT","Tax","Net Income","Net Margin %","Dividends","Retained Earnings","CapEx","WC Change","Free Cash Flow","Cumulative FCF","Debt Balance","Cash","Total Equity","ROE %","ROA %","Current Ratio","D/E Ratio","Interest Coverage","Break-Even Revenue"];
    const rows = data.map(d => [
      d.year, d.revenue, d.productRevenue, d.servicesRevenue, d.subscriptionRevenue,
      d.cogs, d.grossProfit, d.grossMargin, d.salaries, d.rent, d.marketing, d.otherOpex,
      d.operatingExpenses, d.ebitda, d.ebitdaMargin, d.depreciation, d.amortization,
      d.ebit, d.interestExpense, d.ebt, d.tax, d.netIncome, d.netMargin,
      d.dividends, d.retainedEarnings, d.capex, d.workingCapitalChange, d.freeCashFlow,
      d.cumulativeFCF, d.debtBalance, d.cash, d.totalEquity, d.roe, d.roa,
      d.currentRatio, d.debtToEquity, d.interestCoverage, d.breakEvenRevenue
    ]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `financial-model-${data[0].year}-${data[data.length - 1].year}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const last = data[data.length - 1];
  const first = data[0];

  const tabs: { id: TabId; label: string; icon: React.ElementType }[] = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "income", label: "Income Statement", icon: DollarSign },
    { id: "balance", label: "Balance Sheet", icon: Landmark },
    { id: "cashflow", label: "Cash Flow", icon: TrendingUp },
    { id: "dcf", label: "DCF Valuation", icon: Target },
    { id: "ratios", label: "Ratios & Metrics", icon: Percent },
    { id: "scenarios", label: "Scenarios", icon: Layers },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h3 className="text-2xl font-bold font-mono text-emerald-400">// Financial Model</h3>
          <p className="text-gray-500 text-sm mt-1">Full 3-statement model with DCF valuation, scenario analysis & break-even</p>
        </div>
        <div className="flex gap-2">
          <button onClick={reset} className="flex items-center gap-2 px-3 py-1.5 border border-gray-700 rounded-lg text-xs text-gray-400 hover:text-white hover:border-gray-500 transition font-mono">
            <RotateCcw size={12} /> Reset
          </button>
          <button onClick={exportCSV} className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500 text-gray-950 rounded-lg text-xs font-semibold hover:bg-emerald-400 transition font-mono">
            <Download size={12} /> Export CSV
          </button>
        </div>
      </div>

      <div className="grid xl:grid-cols-5 gap-6">
        {/* ─── Assumptions Panel ─── */}
        <div className="lg:col-span-2 bg-gray-900/50 border border-gray-800 rounded-xl p-4 space-y-1 max-h-[85vh] overflow-y-auto">
          <div className="flex items-center gap-2 text-sm text-emerald-400 font-mono mb-3 sticky top-0 bg-gray-900/95 py-1 z-10">
            <Calculator size={14} />
            <span>Assumptions</span>
          </div>

          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-lg p-3 space-y-3">
            <SliderInput label="Starting Revenue" value={assumptions.startingRevenue} onChange={(v) => update("startingRevenue", v)} min={50000} max={5000000} step={25000} prefix="$" icon={<DollarSign size={12} />} />
            <SliderInput label="Revenue Growth" value={assumptions.revenueGrowth} onChange={(v) => update("revenueGrowth", v)} min={-10} max={50} step={1} suffix="%" icon={<TrendingUp size={12} />} />
            <SliderInput label="Projection Years" value={assumptions.projectionYears} onChange={(v) => update("projectionYears", v)} min={3} max={10} step={1} suffix=" yrs" />
          </div>

          <CollapsibleSection title="📦 Revenue Segments" defaultOpen>
            <SliderInput label="Product Revenue %" value={assumptions.segmentSplit[0]} onChange={(v) => updateSegment(0, v)} min={0} max={100} step={5} suffix="%" icon={<Package size={12} />} />
            <SliderInput label="Services Revenue %" value={assumptions.segmentSplit[1]} onChange={(v) => updateSegment(1, v)} min={0} max={100} step={5} suffix="%" icon={<Wrench size={12} />} />
            <SliderInput label="Subscription Revenue %" value={assumptions.segmentSplit[2]} onChange={(v) => updateSegment(2, v)} min={0} max={100} step={5} suffix="%" icon={<CreditCard size={12} />} />
            <div className="flex gap-1 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500" style={{ width: `${assumptions.segmentSplit[0]}%` }} />
              <div className="bg-blue-500" style={{ width: `${assumptions.segmentSplit[1]}%` }} />
              <div className="bg-amber-500" style={{ width: `${assumptions.segmentSplit[2]}%` }} />
            </div>
            <div className="flex justify-between text-[10px] text-gray-600">
              <span>Product {assumptions.segmentSplit[0]}%</span>
              <span>Services {assumptions.segmentSplit[1]}%</span>
              <span>Sub {assumptions.segmentSplit[2]}%</span>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="🏭 COGS Breakdown">
            <SliderInput label="COGS (% of Revenue)" value={assumptions.cogsPct} onChange={(v) => update("cogsPct", v)} min={0} max={70} step={1} suffix="%" icon={<Truck size={12} />} />
            <SliderInput label="Materials (% of COGS)" value={assumptions.cogsMaterialsPct} onChange={(v) => update("cogsMaterialsPct", v)} min={0} max={100} step={5} suffix="%" />
            <SliderInput label="Direct Labor (% of COGS)" value={assumptions.cogsLaborPct} onChange={(v) => update("cogsLaborPct", v)} min={0} max={100} step={5} suffix="%" />
            <SliderInput label="Mfg Overhead (% of COGS)" value={assumptions.cogsOverheadPct} onChange={(v) => update("cogsOverheadPct", v)} min={0} max={100} step={5} suffix="%" />
          </CollapsibleSection>

          <CollapsibleSection title="🏢 OpEx Breakdown">
            <SliderInput label="Total OpEx" value={assumptions.totalOpex} onChange={(v) => update("totalOpex", v)} min={10000} max={1000000} step={5000} prefix="$" icon={<Building2 size={12} />} />
            <SliderInput label="OpEx Growth" value={assumptions.opexGrowth} onChange={(v) => update("opexGrowth", v)} min={0} max={20} step={1} suffix="%" />
            <SliderInput label="Salaries (% of OpEx)" value={assumptions.salariesPct} onChange={(v) => update("salariesPct", v)} min={0} max={100} step={5} suffix="%" icon={<Users size={12} />} />
            <SliderInput label="Rent (% of OpEx)" value={assumptions.rentPct} onChange={(v) => update("rentPct", v)} min={0} max={100} step={5} suffix="%" icon={<Building2 size={12} />} />
            <SliderInput label="Marketing (% of OpEx)" value={assumptions.marketingPct} onChange={(v) => update("marketingPct", v)} min={0} max={100} step={5} suffix="%" icon={<Megaphone size={12} />} />
            <SliderInput label="Other (% of OpEx)" value={assumptions.otherOpexPct} onChange={(v) => update("otherOpexPct", v)} min={0} max={100} step={5} suffix="%" />
          </CollapsibleSection>

          <CollapsibleSection title="📉 D&A and CapEx">
            <SliderInput label="Depreciation" value={assumptions.depreciation} onChange={(v) => update("depreciation", v)} min={0} max={200000} step={1000} prefix="$" />
            <SliderInput label="Amortization" value={assumptions.amortization} onChange={(v) => update("amortization", v)} min={0} max={100000} step={1000} prefix="$" />
            <SliderInput label="Capital Expenditures" value={assumptions.capex} onChange={(v) => update("capex", v)} min={0} max={500000} step={5000} prefix="$" />
            <SliderInput label="CapEx Growth" value={assumptions.capexGrowth} onChange={(v) => update("capexGrowth", v)} min={0} max={20} step={1} suffix="%" />
          </CollapsibleSection>

          <CollapsibleSection title="💳 Working Capital">
            <SliderInput label="A/R Days" value={assumptions.arDays} onChange={(v) => update("arDays", v)} min={0} max={120} step={5} suffix=" days" />
            <SliderInput label="Inventory Days" value={assumptions.inventoryDays} onChange={(v) => update("inventoryDays", v)} min={0} max={120} step={5} suffix=" days" />
            <SliderInput label="A/P Days" value={assumptions.apDays} onChange={(v) => update("apDays", v)} min={0} max={120} step={5} suffix=" days" />
            <div className="text-[10px] text-gray-600 bg-gray-800/50 rounded p-2">
              Cash Conversion Cycle: {assumptions.arDays + assumptions.inventoryDays - assumptions.apDays} days
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="🏦 Debt & Interest">
            <SliderInput label="Debt Balance" value={assumptions.debtBalance} onChange={(v) => update("debtBalance", v)} min={0} max={2000000} step={10000} prefix="$" icon={<Landmark size={12} />} />
            <SliderInput label="Interest Rate" value={assumptions.interestRate} onChange={(v) => update("interestRate", v)} min={0} max={15} step={0.5} suffix="%" />
            <SliderInput label="Annual Repayment" value={assumptions.debtRepayment} onChange={(v) => update("debtRepayment", v)} min={0} max={500000} step={5000} prefix="$" />
          </CollapsibleSection>

          <CollapsibleSection title="💰 Tax & Dividends">
            <SliderInput label="Tax Rate" value={assumptions.taxRate} onChange={(v) => update("taxRate", v)} min={0} max={50} step={1} suffix="%" />
            <SliderInput label="Dividend Payout Rate" value={assumptions.dividendPayoutRate} onChange={(v) => update("dividendPayoutRate", v)} min={0} max={100} step={5} suffix="%" />
          </CollapsibleSection>

          <CollapsibleSection title="📊 DCF / Valuation">
            <SliderInput label="WACC (Discount Rate)" value={assumptions.discountRate} onChange={(v) => update("discountRate", v)} min={5} max={20} step={0.5} suffix="%" icon={<Target size={12} />} />
            <SliderInput label="Terminal Growth Rate" value={assumptions.terminalGrowthRate} onChange={(v) => update("terminalGrowthRate", v)} min={0} max={5} step={0.5} suffix="%" />
            <SliderInput label="Inflation Rate" value={assumptions.inflationRate} onChange={(v) => update("inflationRate", v)} min={0} max={10} step={0.5} suffix="%" />
          </CollapsibleSection>
        </div>

        {/* ─── Results Panel ─── */}
        <div className="lg:col-span-3 space-y-4">
          {/* Tab Navigation */}
          <div className="flex gap-0.5 bg-gray-900/50 border border-gray-800 rounded-lg p-0.5 overflow-x-auto overscroll-x-contain">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition whitespace-nowrap ${
                  activeTab === tab.id ? "bg-emerald-500 text-gray-950" : "text-gray-500 hover:text-white"
                }`}
              >
                <tab.icon size={12} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* ─── DASHBOARD TAB ─── */}
          {activeTab === "dashboard" && (
            <div className="space-y-4">
              {/* KPI Row */}
              <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                <KPICard label="Final Revenue" value={fmtK(last.revenue)} sub={`from ${fmtK(first.revenue)}`} icon={DollarSign} color="text-emerald-400" trend={last.revenue > first.revenue ? "up" : "down"} />
                <KPICard label="EBITDA" value={fmtK(last.ebitda)} sub={`${fmtPct(last.ebitdaMargin)} margin`} icon={BarChart3} color="text-cyan-400" trend={last.ebitda > first.ebitda ? "up" : "down"} />
                <KPICard label="Net Income" value={fmtK(last.netIncome)} sub={`${fmtPct(last.netMargin)} margin`} icon={TrendingUp} color="text-blue-400" trend={last.netIncome > first.netIncome ? "up" : "down"} />
                <KPICard label="Cum. FCF" value={fmtK(last.cumulativeFCF)} sub="Total free cash flow" icon={Target} color="text-amber-400" />
                <KPICard label="Enterprise Value" value={fmtK(dcf.enterpriseValue)} sub="DCF valuation" icon={Landmark} color="text-purple-400" />
                <KPICard label="Break-Even" value={fmtK(last.breakEvenRevenue)} sub="Annual revenue" icon={AlertCircle} color="text-rose-400" />
              </div>

              {/* Charts Row 1 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-xs font-mono text-gray-400 mb-3">Revenue Bridge (Waterfall)</h4>
                  <ResponsiveContainer width="100%" height={220}>
                    <ComposedChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                      <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="revenue" fill="#10B981" name="Revenue" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="cogs" fill="#EF4444" name="COGS" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="operatingExpenses" fill="#F59E0B" name="OpEx" radius={[2, 2, 0, 0]} />
                      <Line type="monotone" dataKey="ebitda" stroke="#06B6D4" name="EBITDA" strokeWidth={2} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-xs font-mono text-gray-400 mb-3">Revenue by Segment</h4>
                  <ResponsiveContainer width="100%" height={220}>
                    <AreaChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                      <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Area type="monotone" dataKey="productRevenue" stackId="1" stroke="#10B981" fill="#10B98140" name="Product" />
                      <Area type="monotone" dataKey="servicesRevenue" stackId="1" stroke="#3B82F6" fill="#3B82F640" name="Services" />
                      <Area type="monotone" dataKey="subscriptionRevenue" stackId="1" stroke="#F59E0B" fill="#F59E0B40" name="Subscription" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Charts Row 2 */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-xs font-mono text-gray-400 mb-3">Margin Waterfall (EBITDA → Net Income)</h4>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => `${v}%`} />
                      <Tooltip formatter={(v) => `${Number(v).toFixed(1)}%`} contentStyle={tooltipStyle} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="grossMargin" fill="#10B981" name="Gross Margin" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="ebitdaMargin" fill="#06B6D4" name="EBITDA Margin" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="netMargin" fill="#3B82F6" name="Net Margin" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-xs font-mono text-gray-400 mb-3">Free Cash Flow Build-Up</h4>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                      <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="freeCashFlow" fill="#10B981" name="Free Cash Flow" stackId="a" radius={[2, 2, 0, 0]} />
                      <Bar dataKey="capex" fill="#EF4444" name="CapEx" stackId="a" radius={[2, 2, 0, 0]} />
                      <Line type="monotone" dataKey="cumulativeFCF" stroke="#F59E0B" name="Cumulative FCF" strokeWidth={2} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Revenue Mix Pie */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Revenue Mix — Final Year</h4>
                <div className="flex items-center gap-8">
                  <ResponsiveContainer width={200} height={200}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Product", value: last.productRevenue },
                          { name: "Services", value: last.servicesRevenue },
                          { name: "Subscription", value: last.subscriptionRevenue },
                        ]}
                        cx="50%" cy="50%" innerRadius={50} outerRadius={80}
                        paddingAngle={3} dataKey="value"
                      >
                        <Cell fill="#10B981" />
                        <Cell fill="#3B82F6" />
                        <Cell fill="#F59E0B" />
                      </Pie>
                      <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-3">
                    {[
                      { label: "Product", value: last.productRevenue, pct: assumptions.segmentSplit[0], color: "bg-emerald-500" },
                      { label: "Services", value: last.servicesRevenue, pct: assumptions.segmentSplit[1], color: "bg-blue-500" },
                      { label: "Subscription", value: last.subscriptionRevenue, pct: assumptions.segmentSplit[2], color: "bg-amber-500" },
                    ].map((seg, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${seg.color}`} />
                        <div>
                          <p className="text-sm text-white font-mono">{seg.label}</p>
                          <p className="text-xs text-gray-500">{fmt(seg.value)} ({seg.pct}%)</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── INCOME STATEMENT TAB ─── */}
          {activeTab === "income" && (
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-x-auto overscroll-x-contain">
              <table className="w-full text-sm w-full">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left p-2 font-mono text-emerald-400 text-xs">Income Statement</th>
                    {data.map((d) => <th key={d.year} className="text-right p-2 font-mono text-gray-400 text-xs">{d.year}</th>)}
                  </tr>
                </thead>
                <tbody className="font-mono">
                  <TableRow label="Revenue" values={data.map(d => d.revenue)} bold highlight isCurrency />
                  <TableRow label="  Product" values={data.map(d => d.productRevenue)} isCurrency indent />
                  <TableRow label="  Services" values={data.map(d => d.servicesRevenue)} isCurrency indent />
                  <TableRow label="  Subscription" values={data.map(d => d.subscriptionRevenue)} isCurrency indent />
                  <TableRow label="Cost of Goods Sold" values={data.map(d => d.cogs)} isCurrency />
                  <TableRow label="  Materials" values={data.map(d => d.cogsMaterials)} isCurrency indent />
                  <TableRow label="  Direct Labor" values={data.map(d => d.cogsLabor)} isCurrency indent />
                  <TableRow label="  Mfg Overhead" values={data.map(d => d.cogsOverhead)} isCurrency indent />
                  <TableRow label="Gross Profit" values={data.map(d => d.grossProfit)} bold highlight isCurrency />
                  <TableRow label="Gross Margin" values={data.map(d => d.grossMargin)} isPct highlight />
                  <TableRow label="Operating Expenses" values={data.map(d => d.operatingExpenses)} isCurrency />
                  <TableRow label="  Salaries & Wages" values={data.map(d => d.salaries)} isCurrency indent />
                  <TableRow label="  Rent & Lease" values={data.map(d => d.rent)} isCurrency indent />
                  <TableRow label="  Marketing" values={data.map(d => d.marketing)} isCurrency indent />
                  <TableRow label="  Other OpEx" values={data.map(d => d.otherOpex)} isCurrency indent />
                  <TableRow label="EBITDA" values={data.map(d => d.ebitda)} bold highlight isCurrency />
                  <TableRow label="EBITDA Margin" values={data.map(d => d.ebitdaMargin)} isPct highlight />
                  <TableRow label="Depreciation" values={data.map(d => d.depreciation)} isCurrency />
                  <TableRow label="Amortization" values={data.map(d => d.amortization)} isCurrency />
                  <TableRow label="EBIT" values={data.map(d => d.ebit)} bold isCurrency />
                  <TableRow label="Interest Expense" values={data.map(d => d.interestExpense)} isCurrency />
                  <TableRow label="Earnings Before Tax" values={data.map(d => d.ebt)} bold isCurrency />
                  <TableRow label="Income Tax" values={data.map(d => d.tax)} isCurrency />
                  <TableRow label="Effective Tax Rate" values={data.map(d => d.taxRateEffective)} isPct />
                  <TableRow label="Net Income" values={data.map(d => d.netIncome)} bold highlight isCurrency />
                  <TableRow label="Net Margin" values={data.map(d => d.netMargin)} isPct highlight />
                  <TableRow label="Dividends" values={data.map(d => d.dividends)} isCurrency />
                  <TableRow label="Retained Earnings" values={data.map(d => d.retainedEarnings)} isCurrency />
                </tbody>
              </table>
            </div>
          )}

          {/* ─── BALANCE SHEET TAB ─── */}
          {activeTab === "balance" && (
            <div className="space-y-4">
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-x-auto overscroll-x-contain">
                <table className="w-full text-sm w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left p-2 font-mono text-emerald-400 text-xs">Balance Sheet</th>
                      {data.map((d) => <th key={d.year} className="text-right p-2 font-mono text-gray-400 text-xs">{d.year}</th>)}
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    <tr className="border-t border-gray-700 bg-blue-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-blue-400 font-semibold pl-3">ASSETS</td></tr>
                    <TableRow label="Cash & Equivalents" values={data.map(d => d.cash)} isCurrency />
                    <TableRow label="Accounts Receivable" values={data.map(d => d.arBalance)} isCurrency />
                    <TableRow label="Inventory" values={data.map(d => d.inventoryBalance)} isCurrency />
                    <TableRow label="Total Current Assets" values={data.map(d => d.cash + d.arBalance + d.inventoryBalance)} bold isCurrency />
                    <TableRow label="PP&E (net)" values={data.map(d => d.totalAssets - d.cash - d.arBalance - d.inventoryBalance)} isCurrency />
                    <TableRow label="Total Assets" values={data.map(d => d.totalAssets)} bold highlight isCurrency />
                    <tr className="border-t border-gray-700 bg-red-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-red-400 font-semibold pl-3">LIABILITIES</td></tr>
                    <TableRow label="Accounts Payable" values={data.map(d => d.apBalance)} isCurrency />
                    <TableRow label="Short-Term Debt" values={data.map(d => Math.min(d.debtBalance, assumptions.debtRepayment))} isCurrency />
                    <TableRow label="Total Current Liabilities" values={data.map(d => d.apBalance + Math.min(d.debtBalance, assumptions.debtRepayment))} bold isCurrency />
                    <TableRow label="Long-Term Debt" values={data.map(d => Math.max(0, d.debtBalance - assumptions.debtRepayment))} isCurrency />
                    <TableRow label="Total Liabilities" values={data.map(d => d.totalLiabilities)} bold highlight isCurrency />
                    <tr className="border-t border-gray-700 bg-emerald-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-emerald-400 font-semibold pl-3">EQUITY</td></tr>
                    <TableRow label="Retained Earnings" values={data.map(d => d.totalEquity)} isCurrency />
                    <TableRow label="Total Equity" values={data.map(d => d.totalEquity)} bold highlight isCurrency />
                    <TableRow label="Total L + E" values={data.map(d => d.totalLiabilities + d.totalEquity)} bold isCurrency />
                  </tbody>
                </table>
              </div>

              {/* Balance Sheet Visual */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Assets vs Liabilities & Equity</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                    <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                    <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="totalAssets" fill="#10B981" name="Total Assets" stackId="a" />
                    <Bar dataKey="totalLiabilities" fill="#EF4444" name="Total Liabilities" stackId="b" />
                    <Bar dataKey="totalEquity" fill="#3B82F6" name="Total Equity" stackId="b" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* ─── CASH FLOW TAB ─── */}
          {activeTab === "cashflow" && (
            <div className="space-y-4">
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-x-auto overscroll-x-contain">
                <table className="w-full text-sm w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left p-2 font-mono text-emerald-400 text-xs">Cash Flow Statement</th>
                      {data.map((d) => <th key={d.year} className="text-right p-2 font-mono text-gray-400 text-xs">{d.year}</th>)}
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    <tr className="border-t border-gray-700 bg-blue-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-blue-400 font-semibold pl-3">OPERATING ACTIVITIES</td></tr>
                    <TableRow label="Net Income" values={data.map(d => d.netIncome)} isCurrency />
                    <TableRow label="(+) Depreciation" values={data.map(d => d.depreciation)} isCurrency />
                    <TableRow label="(+) Amortization" values={data.map(d => d.amortization)} isCurrency />
                    <TableRow label="(-) Δ Working Capital" values={data.map(d => d.workingCapitalChange)} isCurrency />
                    <TableRow label="Cash from Operations" values={data.map(d => d.netIncome + d.depreciation + d.amortization - d.workingCapitalChange)} bold highlight isCurrency />
                    <tr className="border-t border-gray-700 bg-amber-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-amber-400 font-semibold pl-3">INVESTING ACTIVITIES</td></tr>
                    <TableRow label="(-) Capital Expenditures" values={data.map(d => d.capex)} isCurrency />
                    <TableRow label="Cash from Investing" values={data.map(d => -d.capex)} bold isCurrency />
                    <tr className="border-t border-gray-700 bg-purple-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-purple-400 font-semibold pl-3">FINANCING ACTIVITIES</td></tr>
                    <TableRow label="(-) Debt Repayment" values={data.map(d => -Math.min(d.debtBalance, assumptions.debtRepayment))} isCurrency />
                    <TableRow label="(-) Dividends Paid" values={data.map(d => -d.dividends)} isCurrency />
                    <TableRow label="Cash from Financing" values={data.map(d => -Math.min(d.debtBalance, assumptions.debtRepayment) - d.dividends)} bold isCurrency />
                    <tr className="border-t border-gray-700 bg-emerald-500/5"><td colSpan={data.length + 1} className="p-2 text-xs text-emerald-400 font-semibold pl-3">SUMMARY</td></tr>
                    <TableRow label="Free Cash Flow" values={data.map(d => d.freeCashFlow)} bold highlight isCurrency />
                    <TableRow label="Cumulative FCF" values={data.map(d => d.cumulativeFCF)} bold highlight isCurrency />
                  </tbody>
                </table>
              </div>

              {/* Working Capital Detail */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Working Capital Components</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                    <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                    <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="arBalance" fill="#3B82F6" name="A/R" stackId="wc" />
                    <Bar dataKey="inventoryBalance" fill="#F59E0B" name="Inventory" stackId="wc" />
                    <Bar dataKey="apBalance" fill="#EF4444" name="A/P" stackId="wc" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* ─── DCF VALUATION TAB ─── */}
          {activeTab === "dcf" && (
            <div className="space-y-4">
              {/* DCF Summary Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <KPICard label="Enterprise Value" value={fmtK(dcf.enterpriseValue)} icon={Landmark} color="text-purple-400" />
                <KPICard label="Equity Value" value={fmtK(dcf.equityValue)} icon={DollarSign} color="text-emerald-400" />
                <KPICard label="PV of FCF" value={fmtK(dcf.pvFCF)} icon={BarChart3} color="text-blue-400" />
                <KPICard label="PV of Terminal" value={fmtK(dcf.pvTerminal)} icon={Target} color="text-amber-400" />
              </div>

              {/* DCF Waterfall */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">DCF Build-Up</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={[
                    { name: "PV of FCF", value: dcf.pvFCF, fill: "#3B82F6" },
                    { name: "PV Terminal", value: dcf.pvTerminal, fill: "#F59E0B" },
                    { name: "Enterprise Val", value: dcf.enterpriseValue, fill: "#10B981" },
                    { name: "(-) Net Debt", value: -(data[data.length - 1].debtBalance - data[data.length - 1].cash), fill: "#EF4444" },
                    { name: "Equity Value", value: dcf.equityValue, fill: "#8B5CF6" },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#6B7280" fontSize={10} />
                    <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                    <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                    <Bar dataKey="value" name="Value" radius={[4, 4, 0, 0]}>
                      {[
                        { fill: "#3B82F6" },
                        { fill: "#F59E0B" },
                        { fill: "#10B981" },
                        { fill: "#EF4444" },
                        { fill: "#8B5CF6" },
                      ].map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Year-by-Year DCF */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-x-auto overscroll-x-contain">
                <table className="w-full text-sm w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left p-2 font-mono text-emerald-400 text-xs">DCF Detail</th>
                      {data.map((d) => <th key={d.year} className="text-right p-2 font-mono text-gray-400 text-xs">{d.year}</th>)}
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    <TableRow label="Free Cash Flow" values={data.map(d => d.freeCashFlow)} isCurrency />
                    <TableRow label="Discount Factor" values={data.map(d => d.discountFactor)} />
                    <TableRow label="PV of FCF" values={data.map(d => d.pvOfFCF)} isCurrency highlight />
                  </tbody>
                </table>
              </div>

              {/* Sensitivity Table */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Sensitivity: Equity Value (WACC vs Terminal Growth)</h4>
                <div className="overflow-x-auto overscroll-x-contain">
                  <table className="text-xs font-mono">
                    <thead>
                      <tr>
                        <th className="p-1 text-gray-500">WACC \ TGR</th>
                        {[1, 1.5, 2, 2.5, 3, 3.5].map(tgr => (
                          <th key={tgr} className="p-1 text-gray-400 text-center">{tgr}%</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[7, 8, 9, 10, 11, 12, 13].map(wacc => (
                        <tr key={wacc}>
                          <td className="p-1 text-gray-400">{wacc}%</td>
                          {[1, 1.5, 2, 2.5, 3, 3.5].map(tgr => {
                            const sensFCF = data.reduce((sum, d, i) => {
                              const df = 1 / Math.pow(1 + wacc / 100, i + 1);
                              return sum + d.freeCashFlow * df;
                            }, 0);
                            const lastFCF = data[data.length - 1].freeCashFlow;
                            const tv = lastFCF * (1 + tgr / 100) / (wacc / 100 - tgr / 100);
                            const pvTV = tv * (1 / Math.pow(1 + wacc / 100, data.length));
                            const ev = sensFCF + pvTV;
                            const eq = ev - (data[data.length - 1].debtBalance - data[data.length - 1].cash);
                            const isBase = wacc === assumptions.discountRate && tgr === assumptions.terminalGrowthRate;
                            return (
                              <td key={tgr} className={`p-1 text-center ${isBase ? "bg-emerald-500/20 text-emerald-400 font-bold" : "text-gray-400"}`}>
                                {fmtK(eq)}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ─── RATIOS TAB ─── */}
          {activeTab === "ratios" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 md:grid-cols-5 gap-2">
                <KPICard label="ROE" value={fmtPct(last.roe)} sub="Return on Equity" icon={TrendingUp} color="text-emerald-400" />
                <KPICard label="ROA" value={fmtPct(last.roa)} sub="Return on Assets" icon={PieIcon} color="text-blue-400" />
                <KPICard label="Current Ratio" value={last.currentRatio.toFixed(2)} sub="Liquidity" icon={Layers} color="text-cyan-400" />
                <KPICard label="D/E Ratio" value={last.debtToEquity.toFixed(2)} sub="Leverage" icon={AlertCircle} color="text-amber-400" />
                <KPICard label="Interest Cov." value={`${last.interestCoverage.toFixed(1)}x`} sub="Coverage" icon={CheckCircle2} color="text-purple-400" />
              </div>

              {/* Ratio Trends */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Return Trends (ROE / ROA)</h4>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                    <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => `${v}%`} />
                    <Tooltip formatter={(v) => `${Number(v).toFixed(1)}%`} contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line type="monotone" dataKey="roe" stroke="#10B981" name="ROE %" strokeWidth={2} />
                    <Line type="monotone" dataKey="roa" stroke="#3B82F6" name="ROA %" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-xs font-mono text-gray-400 mb-3">Leverage (D/E Ratio)</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <LineChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Line type="monotone" dataKey="debtToEquity" stroke="#F59E0B" name="D/E Ratio" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-xs font-mono text-gray-400 mb-3">Interest Coverage (x)</h4>
                  <ResponsiveContainer width="100%" height={180}>
                    <BarChart data={data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                      <YAxis stroke="#6B7280" fontSize={11} />
                      <Tooltip contentStyle={tooltipStyle} />
                      <Bar dataKey="interestCoverage" fill="#8B5CF6" name="Interest Coverage (x)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Full Ratios Table */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-x-auto overscroll-x-contain">
                <table className="w-full text-sm w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left p-2 font-mono text-emerald-400 text-xs">Key Ratios</th>
                      {data.map((d) => <th key={d.year} className="text-right p-2 font-mono text-gray-400 text-xs">{d.year}</th>)}
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    <TableRow label="Gross Margin" values={data.map(d => d.grossMargin)} isPct />
                    <TableRow label="EBITDA Margin" values={data.map(d => d.ebitdaMargin)} isPct />
                    <TableRow label="Net Margin" values={data.map(d => d.netMargin)} isPct />
                    <TableRow label="ROE" values={data.map(d => d.roe)} isPct highlight />
                    <TableRow label="ROA" values={data.map(d => d.roa)} isPct />
                    <TableRow label="Current Ratio" values={data.map(d => d.currentRatio)} />
                    <TableRow label="Debt/Equity" values={data.map(d => d.debtToEquity)} />
                    <TableRow label="Interest Coverage" values={data.map(d => d.interestCoverage)} />
                    <TableRow label="Asset Turnover" values={data.map(d => d.assetTurnover)} />
                    <TableRow label="Effective Tax Rate" values={data.map(d => d.taxRateEffective)} isPct />
                    <TableRow label="Dividend Payout" values={data.map(d => d.netIncome > 0 ? (d.dividends / d.netIncome) * 100 : 0)} isPct />
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ─── SCENARIOS TAB ─── */}
          {activeTab === "scenarios" && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                {SCENARIOS.map((sc) => (
                  <div key={sc.name} className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sc.color }} />
                      <h4 className="text-sm font-mono font-bold" style={{ color: sc.color }}>{sc.name} Case</h4>
                    </div>
                    <div className="text-[10px] text-gray-500 space-y-1">
                      {sc.name === "Bear" && <p>Revenue growth: 5% | COGS: 44% | OpEx growth: 5%</p>}
                      {sc.name === "Base" && <p>Revenue growth: 12% | COGS: 38% | OpEx growth: 4%</p>}
                      {sc.name === "Bull" && <p>Revenue growth: 20% | COGS: 34% | OpEx growth: 3%</p>}
                    </div>
                  </div>
                ))}
              </div>

              {/* Scenario Comparison Chart */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Revenue Comparison by Scenario</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={(() => {
                    const baseData = calculateModel({ ...assumptions, ...SCENARIOS[1].assumptions });
                    const bearData = calculateModel({ ...assumptions, ...SCENARIOS[0].assumptions });
                    const bullData = calculateModel({ ...assumptions, ...SCENARIOS[2].assumptions });
                    return baseData.map((d, i) => ({
                      year: d.year,
                      Bear: bearData[i].revenue,
                      Base: d.revenue,
                      Bull: bullData[i].revenue,
                    }));
                  })()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                    <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                    <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Line type="monotone" dataKey="Bear" stroke="#EF4444" name="Bear Case" strokeWidth={2} strokeDasharray="5 5" />
                    <Line type="monotone" dataKey="Base" stroke="#10B981" name="Base Case" strokeWidth={2} />
                    <Line type="monotone" dataKey="Bull" stroke="#3B82F6" name="Bull Case" strokeWidth={2} strokeDasharray="5 5" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4">
                <h4 className="text-xs font-mono text-gray-400 mb-3">Net Income Comparison by Scenario</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={(() => {
                    const baseData = calculateModel({ ...assumptions, ...SCENARIOS[1].assumptions });
                    const bearData = calculateModel({ ...assumptions, ...SCENARIOS[0].assumptions });
                    const bullData = calculateModel({ ...assumptions, ...SCENARIOS[2].assumptions });
                    return baseData.map((d, i) => ({
                      year: d.year,
                      Bear: bearData[i].netIncome,
                      Base: d.netIncome,
                      Bull: bullData[i].netIncome,
                    }));
                  })()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="year" stroke="#6B7280" fontSize={11} />
                    <YAxis stroke="#6B7280" fontSize={11} tickFormatter={(v) => fmtK(v)} />
                    <Tooltip formatter={(v) => fmt(Number(v))} contentStyle={tooltipStyle} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="Bear" fill="#EF4444" name="Bear" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="Base" fill="#10B981" name="Base" radius={[2, 2, 0, 0]} />
                    <Bar dataKey="Bull" fill="#3B82F6" name="Bull" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Scenario Summary Table */}
              <div className="bg-gray-900/50 border border-gray-800 rounded-xl overflow-x-auto overscroll-x-contain">
                <table className="w-full text-sm w-full">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="text-left p-2 font-mono text-emerald-400 text-xs">Scenario</th>
                      <th className="text-right p-2 font-mono text-gray-400 text-xs">Final Revenue</th>
                      <th className="text-right p-2 font-mono text-gray-400 text-xs">Final Net Income</th>
                      <th className="text-right p-2 font-mono text-gray-400 text-xs">Net Margin</th>
                      <th className="text-right p-2 font-mono text-gray-400 text-xs">Cum. FCF</th>
                    </tr>
                  </thead>
                  <tbody className="font-mono">
                    {SCENARIOS.map((sc) => {
                      const scData = calculateModel({ ...assumptions, ...sc.assumptions });
                      const scLast = scData[scData.length - 1];
                      return (
                        <tr key={sc.name} className="border-t border-gray-800/50">
                          <td className="p-3 flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sc.color }} />
                            <span className="text-xs font-semibold" style={{ color: sc.color }}>{sc.name}</span>
                          </td>
                          <td className="p-3 text-right text-xs text-gray-300">{fmt(scLast.revenue)}</td>
                          <td className="p-3 text-right text-xs text-gray-300">{fmt(scLast.netIncome)}</td>
                          <td className="p-3 text-right text-xs text-gray-300">{fmtPct(scLast.netMargin)}</td>
                          <td className="p-3 text-right text-xs text-gray-300">{fmt(scLast.cumulativeFCF)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
