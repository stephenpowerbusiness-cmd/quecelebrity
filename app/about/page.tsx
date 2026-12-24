import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'About Mack Sports | Independent Australian Sports Desk & Market Audit',
  description: 'Independent Australian sports journalism, tactical analysis, and market sanity watchdog based in Brisbane, Queensland.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-4 border-emerald-600">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="font-black tracking-tight text-lg">MACK SPORTS</span>
          <Link href="/" className="text-xs font-bold text-emerald-400 hover:underline">
            ← Back to Front Page
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-10">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 space-y-5">
          <span className="inline-block bg-emerald-100 text-emerald-900 text-xs font-black px-2.5 py-1 rounded uppercase">
            Editorial Masthead
          </span>
          <h1 className="text-3xl font-black text-slate-900">About Mack Sports</h1>
          <p className="text-slate-700 leading-relaxed">
            <strong>Mack Sports</strong> (macksports.com.au) is an independent Australian sports news, tactical analysis, and market-audit publication operated by <strong>Velocity Matrix</strong> in Brisbane, Queensland.
          </p>
          <p className="text-slate-700 leading-relaxed">
            We cover NRL, Australian Cricket, Combat Sports, NFL, and international Tennis—cutting past surface-level headlines to examine selection politics, athlete workload, and market pricing realities.
          </p>
          <h2 className="text-xl font-black text-slate-900 pt-2">What Is Mack Audit?</h2>
          <p className="text-slate-700 leading-relaxed">
            Our <strong>Mack Audit</strong> division provides transparent overround calculators and analytical form breakdowns designed to help sports fans understand implied probabilities and bookmaker margins. Mack Sports is a media and educational analytics publisher—not a licensed bookmaker—and encourages responsible engagement at all times.
          </p>
        </div>
      </main>
    </div>
  );
}
