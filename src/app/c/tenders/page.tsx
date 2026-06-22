"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const API = ""; // Use relative path via Next.js rewrite

interface Tender {
  id: string; title: string; agency: string; deadline: string;
  description: string; value: string | null; category: string;
  url: string; source: string; discoveredAt: string; status: string;
}

const SOURCES = [
  { key: 'canadabuys', label: 'CanadaBuys', flag: '🇨🇦', region: 'Federal' },
  { key: 'alberta', label: 'Alberta', flag: '🏔️', region: 'Provincial' },
  { key: 'bc', label: 'British Columbia', flag: '🌲', region: 'Provincial' },
  { key: 'saskatchewan', label: 'Saskatchewan', flag: '🌾', region: 'Provincial' },
  { key: 'manitoba', label: 'Manitoba', flag: '🦬', region: 'Provincial' },
  { key: 'ontario', label: 'Ontario', flag: '🍁', region: 'Provincial' },
  { key: 'quebec', label: 'Quebec', flag: '⚜️', region: 'Provincial' },
  { key: 'newBrunswick', label: 'New Brunswick', flag: '🦞', region: 'Provincial' },
  { key: 'novaScotia', label: 'Nova Scotia', flag: '🐟', region: 'Provincial' },
  { key: 'pei', label: 'PEI', flag: '🥔', region: 'Provincial' },
  { key: 'newfoundland', label: 'Newfoundland', flag: '🐋', region: 'Provincial' },
  { key: 'nwt', label: 'NWT', flag: '❄️', region: 'Territorial' },
  { key: 'yukon', label: 'Yukon', flag: '⛏️', region: 'Territorial' },
];

export default function TendersPage() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [search, setSearch] = useState("");
  const [scraping, setScraping] = useState(false);
  const [lastScrape, setLastScrape] = useState<string | null>(null);
  const [filterSource, setFilterSource] = useState("all");

  const fetchData = async () => {
    try {
      const [tRes, sRes] = await Promise.all([
        fetch(`${API}/api/tenders?search=${encodeURIComponent(search)}`),
        fetch(`${API}/api/stats`),
      ]);
      const tData = await tRes.json();
      const sData = await sRes.json();
      setTenders(tData.tenders || []);
      setStats(sData);
      if (sData?.lastRun) setLastScrape(sData.lastRun);
    } catch (err) { console.error("Fetch error:", err); }
  };

  useEffect(() => { fetchData(); const i = setInterval(fetchData, 60000); return () => clearInterval(i); }, [search]);

  const triggerScrape = async () => {
    setScraping(true);
    try {
      const res = await fetch(`${API}/api/scrape`, { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        await fetchData();
      }
    } catch (err) { console.error("Scrape error:", err); }
    setScraping(false);
  };

  const filtered = tenders.filter(t => {
    if (filterSource !== "all" && t.source !== filterSource) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.agency.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const sourceStats = SOURCES.map(s => ({
    ...s,
    count: tenders.filter(t => t.source === s.key).length,
  }));

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur-md border-b border-emerald-500/10 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-400 hover:text-white transition font-mono">← home</Link>
          <span className="text-xs text-emerald-400 uppercase tracking-widest font-mono">Tender Monitor</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 pt-28 py-12">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold font-mono text-emerald-400">// Tender Monitor</h1>
            <p className="text-gray-500 text-sm mt-1">
              Scanning {SOURCES.length} sources across all Canadian provinces & territories.
              {lastScrape && <span className="ml-2">Last scan: {new Date(lastScrape).toLocaleString()}</span>}
            </p>
          </div>
          <button
            onClick={triggerScrape}
            disabled={scraping}
            className={`px-6 py-3 rounded-lg text-sm font-semibold transition font-mono flex items-center gap-2 ${scraping ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-emerald-500 text-gray-950 hover:bg-emerald-400'}`}
          >
            {scraping ? (
              <>
                <span className="animate-spin">⟳</span> Scraping...
              </>
            ) : (
              <>🔄 Scrape Now</>
            )}
          </button>
        </div>

        {/* Stats */}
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

        {/* Source breakdown */}
        <div className="mb-8">
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-3 font-mono">// Sources ({SOURCES.length})</h2>
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setFilterSource("all")}
              className={`text-xs px-3 py-1.5 rounded-full border transition ${filterSource === "all" ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400" : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600"}`}
            >
              All ({tenders.length})
            </button>
            {sourceStats.map(s => (
              <button
                key={s.key}
                onClick={() => setFilterSource(s.key)}
                className={`text-xs px-3 py-1.5 rounded-full border transition ${filterSource === s.key ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400" : "bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600"}`}
                title={s.region}
              >
                {s.flag} {s.label} ({s.count})
              </button>
            ))}
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-3 mb-6">
          <input type="text" placeholder="Search tenders..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none flex-1 min-w-[200px]" />
          <button onClick={fetchData} className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-400 hover:text-white hover:border-gray-600 transition">Refresh</button>
        </div>

        {/* Tender list */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 font-mono text-lg">No tenders found.</p>
            <p className="text-gray-600 text-sm mt-2">Click "🔄 Scrape Now" to scan all sources.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(tender => {
              const source = SOURCES.find(s => s.key === tender.source);
              return (
                <div key={tender.id} className="bg-gray-900/50 border border-gray-800 rounded-xl p-5 hover:border-emerald-500/30 transition">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="text-base font-semibold font-mono text-emerald-400">{tender.title}</h3>
                        {tender.status === "new" && <span className="text-[10px] px-2 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">NEW</span>}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <span>{source?.flag || '📋'}</span>
                        <span>{tender.agency}</span>
                        <span className="text-gray-700">•</span>
                        <span className="text-gray-600">{source?.region || 'Unknown'}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      {tender.value && <div className="text-lg font-bold text-emerald-400 font-mono">{tender.value}</div>}
                      {tender.deadline && <div className="text-xs text-gray-500">{tender.deadline}</div>}
                    </div>
                  </div>
                  {tender.description && <p className="text-gray-400 text-sm mt-2">{tender.description}</p>}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex gap-2">
                      <span className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded-full">{tender.category}</span>
                      <span className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded-full">{tender.source}</span>
                    </div>
                    {tender.url && <a href={tender.url} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-400 hover:text-emerald-300 font-mono">View →</a>}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}