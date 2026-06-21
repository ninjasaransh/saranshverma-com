"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Tender {
  id: string;
  title: string;
  agency: string;
  deadline: string;
  description: string;
  value: string;
  category: string;
  url: string;
  status: "new" | "reviewing" | "bid" | "won" | "lost";
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = "tender-tracker";
const CATEGORIES = ["Accounting & Finance", "IT & Technology", "Consulting", "Translation & Language", "Training & Education", "Cleaning & Maintenance", "Construction", "Other Services"];
const STATUSES = [
  { value: "new" as const, label: "New", color: "text-emerald-400" },
  { value: "reviewing" as const, label: "Reviewing", color: "text-amber-400" },
  { value: "bid" as const, label: "Bid Submitted", color: "text-blue-400" },
  { value: "won" as const, label: "Won", color: "text-green-400" },
  { value: "lost" as const, label: "Lost", color: "text-red-400" },
];

export default function TendersPage() {
  const [tenders, setTenders] = useState<Tender[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setTenders(JSON.parse(saved));
    } catch (e) { /* ignore */ }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tenders));
  }, [tenders]);

  const editingTender = editingId ? tenders.find(t => t.id === editingId) : null;

  const addTender = (data: Omit<Tender, "id" | "createdAt">) => {
    setTenders(prev => [{ ...data, id: Date.now().toString(36), createdAt: new Date().toISOString() }, ...prev]);
    setShowForm(false);
  };

  const updateTender = (id: string, data: Partial<Tender>) => {
    setTenders(prev => prev.map(t => t.id === id ? { ...t, ...data } : t));
    setEditingId(null);
    setShowForm(false);
  };

  const deleteTender = (id: string) => setTenders(prev => prev.filter(t => t.id !== id));

  const filtered = tenders.filter(t => {
    if (filter !== "all" && t.status !== filter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.agency.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: tenders.length,
    new: tenders.filter(t => t.status === "new").length,
    reviewing: tenders.filter(t => t.status === "reviewing").length,
    bid: tenders.filter(t => t.status === "bid").length,
    won: tenders.filter(t => t.status === "won").length,
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur-md border-b border-emerald-500/10 z-50">
        <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
          <Link href="/c" className="text-sm text-gray-400 hover:text-white transition font-mono">← home</Link>
          <span className="text-xs text-emerald-400 uppercase tracking-widest font-mono">Tender Tracker</span>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-8 pt-28 py-12">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold font-mono text-emerald-400">// Tender Tracker</h1>
            <p className="text-gray-500 text-sm mt-2">Track government tenders. Add them manually from websites you find.</p>
          </div>
          <button onClick={() => { setEditingId(null); setShowForm(true); }} className="px-4 py-2 bg-emerald-500 text-gray-950 rounded-lg text-sm font-semibold hover:bg-emerald-400 transition font-mono">+ Add Tender</button>
        </div>

        <div className="grid grid-cols-5 gap-3 mb-8">
          {[
            { label: "Total", value: stats.total, color: "text-white" },
            { label: "New", value: stats.new, color: "text-emerald-400" },
            { label: "Reviewing", value: stats.reviewing, color: "text-amber-400" },
            { label: "Bid", value: stats.bid, color: "text-blue-400" },
            { label: "Won", value: stats.won, color: "text-green-400" },
          ].map(s => (
            <div key={s.label} className="bg-gray-900/50 border border-gray-800 rounded-lg p-3 text-center">
              <div className={`text-xl font-bold font-mono ${s.color}`}>{s.value}</div>
              <div className="text-[10px] text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3 mb-6 flex-wrap">
          <input type="text" placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white placeholder-gray-600 focus:border-emerald-500 focus:outline-none flex-1 min-w-[200px]" />
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className="bg-gray-900/50 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none">
            <option value="all">All Status</option>
            {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 font-mono text-lg">No tenders yet.</p>
            <p className="text-gray-600 text-sm mt-2">Click &quot;+ Add Tender&quot; to start tracking.</p>
            <p className="text-gray-600 text-sm mt-4">
              Useful links:{" "}
              <a href="https://canadabuys.canada.ca/en/tender-opportunities" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">CanadaBuys</a> ·{" "}
              <a href="https://www.purchasingconnection.ca" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">Alberta PC</a> ·{" "}
              <a href="https://www.merx.com" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">MERX</a> ·{" "}
              <a href="https://www.bcbid.gov.bc.ca" target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">BC Bid</a>
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map(tender => {
              const st = STATUSES.find(s => s.value === tender.status);
              return (
                <div key={tender.id} className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-emerald-500/30 transition">
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className="text-lg font-semibold font-mono text-emerald-400">{tender.title}</h3>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border border-gray-700 ${st?.color}`}>{st?.label}</span>
                      </div>
                      <p className="text-sm text-gray-500">{tender.agency}</p>
                    </div>
                    <div className="text-right">
                      {tender.value && <div className="text-lg font-bold text-emerald-400 font-mono">{tender.value}</div>}
                      {tender.deadline && <div className="text-xs text-gray-500">{tender.deadline}</div>}
                    </div>
                  </div>
                  {tender.description && <p className="text-gray-400 text-sm mb-2">{tender.description}</p>}
                  {tender.notes && <p className="text-gray-500 text-xs mb-2 italic">Notes: {tender.notes}</p>}
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex gap-2 items-center">
                      <span className="text-xs px-2 py-1 bg-gray-800 text-gray-400 rounded-full">{tender.category}</span>
                      {tender.url && <a href={tender.url} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-400 hover:text-emerald-300">View →</a>}
                    </div>
                    <div className="flex gap-2 items-center">
                      <select value={tender.status} onChange={(e) => updateTender(tender.id, { status: e.target.value as Tender["status"] })} className="text-xs bg-gray-800 border border-gray-700 rounded px-2 py-1 text-white">
                        {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                      </select>
                      <button onClick={() => { setEditingId(tender.id); setShowForm(true); }} className="text-xs text-gray-400 hover:text-white px-2">Edit</button>
                      <button onClick={() => deleteTender(tender.id)} className="text-xs text-red-400 hover:text-red-300 px-2">Delete</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {showForm && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl font-bold font-mono text-emerald-400 mb-4">{editingTender ? 'Edit Tender' : 'Add New Tender'}</h2>
              <form onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const data = {
                  title: fd.get("title") as string,
                  agency: fd.get("agency") as string,
                  deadline: fd.get("deadline") as string,
                  description: fd.get("description") as string,
                  value: fd.get("value") as string,
                  category: fd.get("category") as string,
                  url: fd.get("url") as string,
                  status: (fd.get("status") || "new") as Tender["status"],
                  notes: fd.get("notes") as string,
                };
                if (editingTender) updateTender(editingTender.id, data);
                else addTender(data);
              }} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Title *</label>
                  <input name="title" type="text" required defaultValue={editingTender?.title || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" placeholder="e.g., Bookkeeping Services for Alberta Health" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Agency</label>
                    <input name="agency" type="text" defaultValue={editingTender?.agency || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" placeholder="e.g., Government of Alberta" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Category</label>
                    <select name="category" defaultValue={editingTender?.category || "Other Services"} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none">
                      {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Deadline</label>
                    <input name="deadline" type="text" defaultValue={editingTender?.deadline || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" placeholder="e.g., March 15, 2026" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Value</label>
                    <input name="value" type="text" defaultValue={editingTender?.value || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" placeholder="e.g., $15,000" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">URL</label>
                  <input name="url" type="url" defaultValue={editingTender?.url || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none" placeholder="https://..." />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Description</label>
                  <textarea name="description" defaultValue={editingTender?.description || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none h-24 resize-none" placeholder="Brief description..." />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes</label>
                  <textarea name="notes" defaultValue={editingTender?.notes || ""} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none h-20 resize-none" placeholder="Your notes..." />
                </div>
                <input type="hidden" name="status" value={editingTender?.status || "new"} />
                <div className="flex gap-3 justify-end pt-2">
                  <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="px-4 py-2 border border-gray-700 rounded-lg text-sm text-gray-400 hover:text-white transition">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-emerald-500 text-gray-950 rounded-lg text-sm font-semibold hover:bg-emerald-400 transition font-mono">{editingTender ? 'Update' : 'Add Tender'}</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}