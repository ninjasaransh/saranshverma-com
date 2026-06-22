"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const API = "http://10.0.0.119:3099";

interface Tender {
  id: string;
  title: string;
  agency: string;
  deadline: string;
  description: string;
  value: string | null;
  category: string;
  url: string;
  source: string;
  discoveredAt: string;
  status: string;
}

export default function TendersPage() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [tRes, sRes] = await Promise.all([
        fetch(`${API}/api/tenders?search=${encodeURIComponent(search)}`),
        fetch(`${API}/api/stats`),
      ]);
      const tData = await tRes.json();
      const sData = await sRes.json();
      setTenders(tData.tenders || []);
      setStats(sData);
    } catch (err) {
      console.error("Failed to fetch:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000);
    return () => clearInterval(interval);
  }, [search]);

  const sources = [...new Set(tenders.map(t => t.source).filter(Boolean))];

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur-md border-b border-emerald-500/10 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-400 hover:text-white transition font-mono">← home</Link>
          <span className="text-xs text-emerald-400 uppercase tracking-widest font-mono">Tender Monitor</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 pt-28 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-mono text-emerald-400">// Tender Monitor</h1>
          <p className="text-gray-500 text-sm mt-2">
            Auto-scanning CanadaBuys, Alberta PC, BC Bid, Saskatchewan, SEAO every 4 hours.
            {stats?.lastRun && <span className="ml-2">Last scan: {new Date(stats.lastRun).toLocaleString()}</span>}
          </p>
          <div className="flex gap-2 mt-2 flex-wrap">
            {sources.map(s => (
              <span key={s} className="text-[10px] px-2 py-0.5 bg-gray-800 text-gray-400 rounded-full">{s}</span>
            ))}
          </div>
        </div>

        {stats && (
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-emerald-400 font-mono">{stats.total}</div>
              <div className="text-xs text-gray-500 mt-1">Total Found</div>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-amber-400 font-mono">{stats.new}</div>
              <div className="text-xs text-gray-500 mt-1">New</div>
            </div>
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-4 text-center">
              <div className="text-2xl font-bold text-blue-400 font-mono">{stats.thisWeek}</div>
              <div className="text-xs text-gray-500 mt-1">This Week</div>
            </div>
          </div>
        )}

        <div className="flex gap-3 mb-6">
          <input type="text" placeholder="Search tenders..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none flex-1 min-w-[200px]" />
          <button onClick={fetchData} className="px-4 py-2 bg-emerald-500 text-gray-950 rounded-lg text-sm font-semibold hover:bg-emerald-400 transition font-mono">Refresh</button>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-500 font-mono">Loading...</div>
        ) : tenders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 font-mono text-lg">No tenders found yet.</p>
            <p className="text-gray-600 text-sm mt-2">The scraper runs every 4 hours. Check back soon.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {tenders.map(tender => (
              <div key={tender.id} className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-emerald-500/30 transition">
                <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                  <div className="flex-1 min-w-[200px]">
                    <h3 className="text-lg font-semibold font-mono text-emerald-400">{tender.title}</h3>
                    <p className="text-sm text-gray-500">{tender.agency}</p>
                  </div>
                  <div className="text-right">
                    {tender.value && <div className="text-lg font-bold text-emerald-400 font-mono">{tender.value}</div>}
                    {tender.deadline && <div className="text-xs text-gray-500">{tender.deadline}</div>}
                  </div>
                </div>
                {tender.description && <p className="text-gray-400 text-sm mb-2">{tender.description}</p>}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex gap-2">
                    <span className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded-full">{tender.category}</span>
                    <span className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded-full">{tender.source}</span>
                    {tender.status === "new" && <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">NEW</span>}
                  </div>
                  {tender.url && <a href={tender.url} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-400 hover:text-emerald-300 font-mono">View Tender →</a>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}