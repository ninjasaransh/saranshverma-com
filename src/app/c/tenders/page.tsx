"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const API = "";

interface Tender {
  id: string; title: string; agency: string; deadline: string;
  description: string; value: string | null; category: string;
  url: string; source: string; discoveredAt: string; status: string;
  postedDate?: string;
}

const SOURCES = [
  { key: 'canadabuys', label: 'CanadaBuys', region: 'Federal' },
  { key: 'alberta', label: 'Alberta', region: 'Provincial' },
  { key: 'bc', label: 'British Columbia', region: 'Provincial' },
  { key: 'saskatchewan', label: 'Saskatchewan', region: 'Provincial' },
  { key: 'manitoba', label: 'Manitoba', region: 'Provincial' },
  { key: 'ontario', label: 'Ontario', region: 'Provincial' },
  { key: 'quebec', label: 'Quebec', region: 'Provincial' },
  { key: 'novaScotia', label: 'Nova Scotia', region: 'Provincial' },
  { key: 'newBrunswick', label: 'New Brunswick', region: 'Provincial' },
  { key: 'pei', label: 'PEI', region: 'Provincial' },
  { key: 'newfoundland', label: 'Newfoundland', region: 'Provincial' },
  { key: 'nwt', label: 'NWT', region: 'Territorial' },
  { key: 'yukon', label: 'Yukon', region: 'Territorial' },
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

  useEffect(() => { fetchData(); const i = setInterval(fetchData, 60000); return () => clearInterval(i); }, []);

  // Filter tenders locally based on search — search ALL fields
  const filtered = tenders.filter(t => {
    if (filterSource !== "all" && t.source !== filterSource) return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      t.title.toLowerCase().includes(q) ||
      t.agency.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.category.toLowerCase().includes(q) ||
      t.source.toLowerCase().includes(q) ||
      (t.value && t.value.toLowerCase().includes(q)) ||
      t.url.toLowerCase().includes(q)
    );
  });

  const sourceStats = SOURCES.map(s => ({
    ...s,
    count: tenders.filter(t => t.source === s.key).length,
  }));

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return '—';
    try { return new Date(dateStr).toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }); }
    catch { return dateStr; }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0f172a', color: '#f1f5f9', fontFamily: "'Inter', system-ui, -apple-system, sans-serif", lineHeight: 1.6 }}>
      {/* Nav */}
      <nav style={{ position: 'sticky', top: 0, width: '100%', background: 'rgba(15,23,42,0.95)', backdropFilter: 'blur(8px)', borderBottom: '1px solid #1e293b', zIndex: 50, padding: '16px 0' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link href="/c" style={{ fontSize: 14, fontWeight: 600, color: '#3b82f6', textDecoration: 'none' }}>← home</Link>
          <span style={{ fontSize: 12, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1 }}>Tender Monitor</span>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 24px' }}>
        {/* Header */}
        <div style={{ marginBottom: 24, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>Procurement</div>
            <h1 style={{ fontSize: 28, fontWeight: 700 }}>Tender Monitor</h1>
            <p style={{ fontSize: 13, color: '#64748b', marginTop: 4 }}>
              Scanning {SOURCES.length} sources across Canada.
              {lastScrape && <span style={{ color: '#60a5fa' }}> Last scan: {new Date(lastScrape).toLocaleString()}</span>}
            </p>
          </div>
          <button
            onClick={async () => { setScraping(true); try { await fetch(`${API}/api/scrape`, { method: 'POST' }); await fetchData(); } catch(e) {} setScraping(false); }}
            disabled={scraping}
            style={{ padding: '10px 24px', background: scraping ? '#1e293b' : '#3b82f6', color: scraping ? '#64748b' : '#fff', fontSize: 14, fontWeight: 500, borderRadius: 8, border: 'none', cursor: scraping ? 'not-allowed' : 'pointer' }}
          >
            {scraping ? 'Scraping...' : 'Scrape Now'}
          </button>
        </div>

        {/* Stats */}
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
            <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#3b82f6' }}>{stats.total}</div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>Total Found</div>
            </div>
            <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#fbbf24' }}>{stats.new}</div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>New</div>
            </div>
            <div style={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 12, padding: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#60a5fa' }}>{stats.thisWeek}</div>
              <div style={{ fontSize: 11, color: '#64748b', marginTop: 2 }}>This Week</div>
            </div>
          </div>
        )}

        {/* Source filters */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          <button
            onClick={() => setFilterSource("all")}
            style={{ padding: '4px 14px', borderRadius: 6, border: filterSource === "all" ? '1px solid #3b82f6' : '1px solid #334155', background: filterSource === "all" ? 'rgba(59,130,246,0.1)' : 'transparent', color: filterSource === "all" ? '#60a5fa' : '#64748b', fontSize: 12, cursor: 'pointer' }}
          >
            All ({tenders.length})
          </button>
          {sourceStats.filter(s => s.count > 0).map(s => (
            <button
              key={s.key}
              onClick={() => setFilterSource(s.key)}
              style={{ padding: '4px 14px', borderRadius: 6, border: filterSource === s.key ? '1px solid #3b82f6' : '1px solid #334155', background: filterSource === s.key ? 'rgba(59,130,246,0.1)' : 'transparent', color: filterSource === s.key ? '#60a5fa' : '#64748b', fontSize: 12, cursor: 'pointer' }}
            >
              {s.label} ({s.count})
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          <input
            type="text"
            placeholder="Search tenders (title, agency, description, category...)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: 200, padding: '10px 16px', borderRadius: 8, border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9', fontSize: 14, outline: 'none' }}
          />
          <button onClick={fetchData} style={{ padding: '10px 20px', background: '#1e293b', border: '1px solid #334155', borderRadius: 8, color: '#94a3b8', fontSize: 14, cursor: 'pointer' }}>Refresh</button>
        </div>

        {/* Search results info */}
        {search && (
          <div style={{ fontSize: 12, color: '#64748b', marginBottom: 12 }}>
            Showing {filtered.length} of {tenders.length} tenders matching "{search}"
          </div>
        )}

        {/* Tender list */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 60, border: '1px dashed #334155', borderRadius: 12 }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <div style={{ color: '#64748b' }}>{search ? 'No tenders match your search.' : 'No tenders found. Click "Scrape Now" to scan all sources.'}</div>
          </div>
        ) : (
          <div style={{ maxHeight: 'calc(100vh - 400px)', overflowY: 'auto', border: '1px solid #1e293b', borderRadius: 12 }}>
            {/* Table header */}
            <div style={{ display: 'grid', gridTemplateColumns: '4fr 2fr 2fr 2fr 1fr', gap: 16, padding: '12px 20px', background: '#1e293b', borderBottom: '1px solid #334155', fontSize: 11, fontWeight: 500, color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, position: 'sticky', top: 0 }}>
              <div>Tender</div>
              <div>Agency</div>
              <div>Posted</div>
              <div>Deadline</div>
              <div></div>
            </div>
            {/* Rows */}
            {filtered.map(tender => {
              const source = SOURCES.find(s => s.key === tender.source);
              return (
                <div key={tender.id} style={{ display: 'grid', gridTemplateColumns: '4fr 2fr 2fr 2fr 1fr', gap: 16, padding: '14px 20px', borderBottom: '1px solid #1e293b', alignItems: 'start', background: '#0f172a' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 14, fontWeight: 500, color: '#60a5fa' }}>{tender.title}</span>
                      {tender.status === "new" && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: '#3b82f6', color: '#fff', fontWeight: 500 }}>NEW</span>}
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'rgba(59,130,246,0.1)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.2)' }}>{source?.label || tender.source}</span>
                      {tender.category && <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 4, background: 'rgba(139,92,246,0.1)', color: '#a78bfa', border: '1px solid rgba(139,92,246,0.2)' }}>{tender.category}</span>}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>{tender.agency || '—'}</div>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>{formatDate(tender.postedDate)}</div>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>{formatDate(tender.deadline)}</div>
                  <div style={{ textAlign: 'right' }}>
                    {tender.url && <a href={tender.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: 12, color: '#3b82f6', textDecoration: 'none', fontWeight: 500 }}>View →</a>}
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
