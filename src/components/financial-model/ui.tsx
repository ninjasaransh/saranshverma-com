import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

export function SliderInput({ label, value, onChange, min, max, step, prefix = "", suffix = "", icon }: {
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

export function CollapsibleSection({ title, children, defaultOpen = false }: { title: string; children: React.ReactNode; defaultOpen?: boolean }) {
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

export function KPICard({ label, value, sub, icon: Icon, color, trend }: {
  label: string; value: string; sub?: string; icon: React.ElementType; color: string; trend?: "up" | "down" | "neutral";
}) {
  const TrendIcon = trend === "up" ? "↑" : trend === "down" ? "↓" : "–";
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-3">
      <div className="flex items-center gap-1.5 mb-1">
        <Icon size={12} className={color} />
        <span className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</span>
        {trend && <span className={`text-[10px] ${trend === "up" ? "text-green-400" : trend === "down" ? "text-red-400" : "text-gray-500"}`}>{TrendIcon}</span>}
      </div>
      <p className={`text-base font-bold font-mono ${color}`}>{value}</p>
      {sub && <p className="text-[10px] text-gray-600 mt-0.5">{sub}</p>}
    </div>
  );
}

export function TableRow({ label, values, bold, highlight, isPct, isCurrency, indent }: {
  label: string; values: number[]; bold?: boolean; highlight?: boolean;
  isPct?: boolean; isCurrency?: boolean; indent?: boolean;
}) {
  const fmtVal = (v: number) => isPct ? `${v.toFixed(1)}%` : isCurrency ? new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(v) : v.toLocaleString();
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
