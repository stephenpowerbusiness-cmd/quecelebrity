'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { DAILY_AUDITS } from '@/lib/audits';

export default function MackAuditPage() {
  const [oddsA, setOddsA] = useState<string>('1.90');
  const [oddsB, setOddsB] = useState<string>('1.95');
  const [oddsDraw, setOddsDraw] = useState<string>('');
  const [activeLabel, setActiveLabel] = useState<string>('Custom Market Check');

  const valA = parseFloat(oddsA) || 0;
  const valB = parseFloat(oddsB) || 0;
  const valD = parseFloat(oddsDraw) || 0;

  const impA = valA > 1 ? (1 / valA) * 100 : 0;
  const impB = valB > 1 ? (1 / valB) * 100 : 0;
  const impD = valD > 1 ? (1 / valD) * 100 : 0;

  const totalImplied = impA + impB + impD;
  const overround = totalImplied > 0 ? totalImplied - 100 : 0;

  const fairA = totalImplied > 0 ? (impA / totalImplied) * 100 : 0;
  const fairB = totalImplied > 0 ? (impB / totalImplied) * 100 : 0;
  const fairD = totalImplied > 0 ? (impD / totalImplied) * 100 : 0;

  const verdict =
    overround <= 0
      ? { label: 'Enter Valid Decimal Odds (> 1.00)', badge: 'bg-slate-200 text-slate-700' }
      : overround <= 4.5
      ? { label: 'SHARP MARKET (Fair Price)', badge: 'bg-emerald-100 text-emerald-900 border border-emerald-300' }
      : overround <= 7.5
      ? { label: 'STANDARD BOOKIE JUICE', badge: 'bg-amber-100 text-amber-900 border border-amber-300' }
      : { label: 'HEAVY OVERROUND ALERT (Taxed Line)', badge: 'bg-red-100 text-red-900 border border-red-300' };

  const loadPreset = (title: string, a: string, b: string) => {
    setActiveLabel(title);
    setOddsA(a);
    setOddsB(b);
    setOddsDraw('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-4 border-amber-500">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded uppercase tracking-wider">
              Mack Audit
            </span>
            <span className="text-sm font-bold text-slate-300 hidden sm:inline">
              Market Sanity &amp; Lower-Tier Form Watchdog
            </span>
          </div>
          <Link href="/" className="text-xs font-bold text-amber-400 hover:underline">
            ← Mack Sports Desk
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h1 className="text-2xl font-black text-slate-900">
              Overround &amp; True Probability Watchdog
            </h1>
            <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded">
              Active: {activeLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Selection A Odds</label>
              <input type="number" step="0.01" value={oddsA} onChange={(e) => setOddsA(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Selection B Odds</label>
              <input type="number" step="0.01" value={oddsB} onChange={(e) => setOddsB(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold" />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Draw / 3rd (Optional)</label>
              <input type="number" step="0.01" placeholder="2-way blank" value={oddsDraw} onChange={(e) => setOddsDraw(e.target.value)} className="w-full border border-slate-300 rounded-lg px-3 py-2.5 font-bold" />
            </div>
          </div>

          <div className="mt-6 bg-slate-900 text-white rounded-xl p-5 border-l-4 border-amber-500 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Bookmaker Margin</span>
              <div className="text-3xl font-black text-amber-400">{overround > 0 ? `${overround.toFixed(2)}%` : '0.00%'}</div>
              <span className={`inline-block mt-2 text-xs font-extrabold px-2.5 py-1 rounded ${verdict.badge}`}>{verdict.label}</span>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center bg-slate-800/80 p-3.5 rounded-lg">
              <div>
                <div className="text-[11px] text-slate-400 font-bold">TRUE A</div>
                <div className="text-lg font-black text-emerald-400">{fairA.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold">TRUE B</div>
                <div className="text-lg font-black text-emerald-400">{fairB.toFixed(1)}%</div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400 font-bold">DRAW</div>
                <div className="text-lg font-black text-slate-200">{fairD > 0 ? `${fairD.toFixed(1)}%` : '—'}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Daily Desk Audit Cards */}
        <section className="space-y-4">
          <h2 className="text-lg font-black text-slate-900 uppercase tracking-wide">
            Daily Desk Audits &amp; Flashscore Blind Spots
          </h2>
          {DAILY_AUDITS.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-black text-amber-700 uppercase">{item.sport} • {item.event}</span>
                  <h3 className="text-xl font-black text-slate-900 mt-0.5">{item.matchup}</h3>
                </div>
                <span className="bg-slate-900 text-amber-400 text-xs font-black px-3 py-1 rounded">
                  {item.verdictBadge}
                </span>
              </div>

              <ul className="space-y-2 text-sm text-slate-700">
                {item.angles.map((angle, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-amber-600 font-black">▸</span>
                    <span>{angle}</span>
                  </li>
                ))}
              </ul>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs font-bold text-slate-700">
                  {item.selectionA.name} (<span className="text-slate-950 font-black">{item.selectionA.odds}</span>) vs.{' '}
                  {item.selectionB.name} (<span className="text-slate-950 font-black">{item.selectionB.odds}</span>) •{' '}
                  <span className="text-amber-700">{item.overroundTag}</span>
                </div>
                <button
                  onClick={() => loadPreset(item.matchup, item.selectionA.odds, item.selectionB.odds)}
                  className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-3.5 py-2 rounded-lg transition"
                >
                  Load Into Calculator ⚡
                </button>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
