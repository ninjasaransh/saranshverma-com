"use client";

import { useState, useMemo } from "react";
import {
  DEFAULT_ASSUMPTIONS,
  calculateModel,
  calculateDCF,
  fmt,
  fmtPct,
  SCENARIOS,
} from "@/components/financial-model/types";
import type { Assumptions, YearData } from "@/components/financial-model/types";
import { SliderInput, CollapsibleSection, KPICard, TableRow } from "@/components/financial-model/ui";
import { DollarSign, TrendingUp, BarChart3, ArrowDown, Percent, Briefcase, Wallet, Shield } from "lucide-react";

export default function FinancialModelPage() {
  const [assumptions, setAssumptions] = useState<Assumptions>({ ...DEFAULT_ASSUMPTIONS });
  const [activeScenario, setActiveScenario] = useState<string>("Base");

  const applyScenario = (name: string) => {
    setActiveScenario(name);
    const base = { ...DEFAULT_ASSUMPTIONS };
    if (name === "Base") {
      setAssumptions(base);
    } else {
      const scenario = SCENARIOS.find((s) => s.name === name);
      if (scenario) {
        setAssumptions({ ...base, ...scenario.assumptions });
      }
    }
  };

  const update = (key: keyof Assumptions, value: number | number[]) => {
    setActiveScenario("");
    setAssumptions((prev) => ({ ...prev, [key]: value }));
  };

  const years = useMemo(() => calculateModel(assumptions), [assumptions]);
  const dcf = useMemo(() => calculateDCF(years, assumptions), [years, assumptions]);
  const lastYear = years[years.length - 1];

  const numYears = years.length;
  const yearLabels = years.map((y) => y.year.toString());

  return (
    <div className="min-h-screen bg-[#0a0e1a] text-gray-100">
      {/* Nav */}
      <nav className="border-b border-[#1a2338] px-6 py-4 sticky top-0 bg-[#0a0e1a]/80 backdrop-blur-md z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <a href="/" className="text-sm font-mono text-gray-400 hover:text-white transition-colors">← saranshverma.com</a>
          <h1 className="text-lg font-bold tracking-tight">Financial Model</h1>
          <span className="text-xs text-gray-500 font-mono">Interactive 5-Year Projections</span>
        </div>
      </nav>

      {/* Scenario Selector */}
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex gap-2 mb-6">
          {SCENARIOS.map((s) => (
            <button
              key={s.name}
              onClick={() => applyScenario(s.name)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeScenario === s.name
                  ? `bg-[${s.color}] text-white shadow-lg`
                  : "bg-gray-800/60 text-gray-400 hover:text-white hover:bg-gray-700/60"
              }`}
              style={{
                backgroundColor: activeScenario === s.name ? s.color : undefined,
                borderColor: activeScenario === s.name ? s.color : undefined,
              }}
            >
              {s.name}
            </button>
          ))}
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          <KPICard label={`Yr ${numYears} Revenue`} value={fmt(lastYear?.revenue ?? 0)} icon={DollarSign} color="text-blue-400" />
          <KPICard label={`Yr ${numYears} EBITDA`} value={fmt(lastYear?.ebitda ?? 0)} icon={BarChart3} color="text-emerald-400" trend="up" />
          <KPICard label={`Yr ${numYears} Net Income`} value={fmt(lastYear?.netIncome ?? 0)} icon={TrendingUp} color="text-green-400" />
          <KPICard label="Equity Value (DCF)" value={fmt(dcf.equityValue)} icon={Briefcase} color="text-purple-400" />
          <KPICard label="Enterprise Value (DCF)" value={fmt(dcf.enterpriseValue)} icon={Wallet} color="text-cyan-400" />
          <KPICard label={`Free Cash Flow (Y${numYears})`} value={fmt(lastYear?.freeCashFlow ?? 0)} icon={ArrowDown} color="text-amber-400" />
          <KPICard label={`EBITDA Margin (Y${numYears})`} value={fmtPct(lastYear?.ebitdaMargin ?? 0)} icon={Percent} color="text-teal-400" />
          <KPICard label={`ROE (Y${numYears})`} value={fmtPct(lastYear?.roe ?? 0)} icon={Shield} color="text-pink-400" />
        </div>

        {/* Sliders Section */}
        <CollapsibleSection title="Revenue Assumptions" defaultOpen>
          <SliderInput label="Starting Revenue" value={assumptions.startingRevenue} onChange={(v) => update("startingRevenue", v)} min={100000} max={2000000} step={10000} prefix="$" />
          <div className="mt-4 space-y-4">
            <SliderInput label="Revenue Growth (%)" value={assumptions.revenueGrowth} onChange={(v) => update("revenueGrowth", v)} min={0} max={50} step={1} suffix="%" />
            <div className="space-y-1">
              <label className="flex justify-between text-sm text-gray-400">
                <span>Segment Split (Product / Services / SaaS)</span>
                <span className="font-mono">{assumptions.segmentSplit.join("/")}%</span>
              </label>
              {["segmentSplit"].map((_, i) => (
                <div key={i} className="flex gap-3">
                  {["Product", "Services", "Subscription"].map((label, j) => (
                    <input
                      key={j}
                      type="range"
                      min={0} max={100} step={1} value={assumptions.segmentSplit[j]}
                      onChange={(e) => {
                        const seg = [...assumptions.segmentSplit];
                        seg[j] = Number(e.target.value);
                        // Normalize to 100
                        const total = seg.reduce((a, b) => a + b, 0);
                        if (total !== 100) {
                          seg[j] = total > 0 ? Math.round((seg[j] / total) * 100) : 0;
                        }
                        update("segmentSplit", seg as [number, number, number]);
                      }}
                      className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </CollapsibleSection>

        <CollapsibleSection title="Cost Assumptions">
          <SliderInput label="COGS (% of Revenue)" value={assumptions.cogsPct} onChange={(v) => update("cogsPct", v)} min={10} max={70} step={1} suffix="%" />
          <SliderInput label="Total OpEx" value={assumptions.totalOpex} onChange={(v) => update("totalOpex", v)} min={50000} max={500000} step={5000} prefix="$" />
          <SliderInput label="OpEx Growth (%)" value={assumptions.opexGrowth} onChange={(v) => update("opexGrowth", v)} min={0} max={20} step={1} suffix="%" />
        </CollapsibleSection>

        <CollapsibleSection title="Capital & Debt">
          <SliderInput label="Debt Balance" value={assumptions.debtBalance} onChange={(v) => update("debtBalance", v)} min={0} max={500000} step={5000} prefix="$" />
          <SliderInput label="Interest Rate (%)" value={assumptions.interestRate} onChange={(v) => update("interestRate", v)} min={0} max={20} step={0.5} suffix="%" />
          <SliderInput label="Debt Repayment (Annual)" value={assumptions.debtRepayment} onChange={(v) => update("debtRepayment", v)} min={0} max={100000} step={1000} prefix="$" />
          <SliderInput label="CapEx (Year 1)" value={assumptions.capex} onChange={(v) => update("capex", v)} min={0} max={100000} step={1000} prefix="$" />
        </CollapsibleSection>

        <CollapsibleSection title="Tax & Valuation">
          <SliderInput label="Tax Rate (%)" value={assumptions.taxRate} onChange={(v) => update("taxRate", v)} min={0} max={50} step={1} suffix="%" />
          <SliderInput label="Discount Rate (WACC %)" value={assumptions.discountRate} onChange={(v) => update("discountRate", v)} min={5} max={25} step={1} suffix="%" />
          <SliderInput label="Terminal Growth (%)" value={assumptions.terminalGrowthRate} onChange={(v) => update("terminalGrowthRate", v)} min={0} max={10} step={0.5} suffix="%" />
        </CollapsibleSection>

        {/* Data Tables */}
        <div className="mt-8 space-y-6">
          <h2 className="text-xl font-bold mt-8 mb-4">5-Year Projection</h2>
          <div className="overflow-x-auto rounded-lg border border-gray-800/50">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-900/80 border-b border-gray-800/50">
                  <th className="p-2.5 text-xs text-gray-500 uppercase tracking-widest w-32">Line Item</th>
                  {yearLabels.map((y) => (
                    <th key={y} className="p-2.5 text-xs text-gray-400 font-mono text-right">{y}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <TableRow label="Revenue" values={years.map((d) => d.revenue)} bold />
                <TableRow label="Product Rev" values={years.map((d) => d.productRevenue)} />
                <TableRow label="Services Rev" values={years.map((d) => d.servicesRevenue)} />
                <TableRow label="SaaS/Subscription Rev" values={years.map((d) => d.subscriptionRevenue)} />
                <TableRow label="COGS" values={years.map((d) => d.cogs)} />
                <TableRow label="Gross Profit" values={years.map((d) => d.grossProfit)} bold />
                <TableRow label="Gross Margin (%)" values={years.map((d) => d.grossMargin)} isPct />
                <TableRow label="Operating Expenses" values={years.map((d) => d.operatingExpenses)} />
                <TableRow label="Depreciation" values={years.map((d) => d.depreciation)} />
                <TableRow label="Amortization" values={years.map((d) => d.amortization)} />
                <TableRow label="EBITDA" values={years.map((d) => d.ebitda)} bold highlight />
                <TableRow label="EBITDA Margin (%)" values={years.map((d) => d.ebitdaMargin)} isPct />
                <TableRow label="EBIT" values={years.map((d) => d.ebit)} bold />
                <TableRow label="Interest Expense" values={years.map((d) => d.interestExpense)} />
                <TableRow label="Tax" values={years.map((d) => d.tax)} />
                <TableRow label="Net Income" values={years.map((d) => d.netIncome)} bold highlight />
                <TableRow label="FCF" values={years.map((d) => d.freeCashFlow)} bold />
                <TableRow label="Cumulative FCF" values={years.map((d) => d.cumulativeFCF)} />
                <TableRow label="Debt Balance" values={years.map((d) => d.debtBalance)} />
                <TableRow label="Total Equity" values={years.map((d) => d.totalEquity)} bold />
                <TableRow label="Cash" values={years.map((d) => d.cash)} />
                <TableRow label="ROE (%)" values={years.map((d) => d.roe)} isPct />
                <TableRow label="ROA (%)" values={years.map((d) => d.roa)} isPct />
              </tbody>
            </table>
          </div>

          {/* DCF Summary */}
          <h2 className="text-xl font-bold mt-10 mb-4">DCF Valuation Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gray-900/50 border border-gray-800/50 rounded-lg p-4">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">PV of FCFs</div>
              <div className="text-xl font-bold font-mono text-blue-400">{fmt(dcf.pvFCF)}</div>
            </div>
            <div className="bg-gray-900/50 border border-gray-800/50 rounded-lg p-4">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Terminal Value (PV)</div>
              <div className="text-xl font-bold font-mono text-purple-400">{fmt(dcf.pvTerminal)}</div>
            </div>
            <div className="bg-gray-900/50 border border-gray-800/50 rounded-lg p-4">
              <div className="text-xs text-gray-500 uppercase tracking-wider mb-1">Implied Share Price</div>
              <div className="text-xl font-bold font-mono text-emerald-400">${dcf.impliedSharePrice.toLocaleString()}</div>
            </div>
          </div>
        </div>

        <footer className="border-t border-gray-800/50 mt-12 pt-6 text-center text-xs text-gray-500">
          Interactive financial model — all values calculated client-side.{" "}
          <a href="/" className="text-gray-400 hover:text-white underline">Back to Home</a>
        </footer>
      </div>
    </div>
  );
}
