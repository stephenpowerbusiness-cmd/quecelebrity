import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Contact the Desk | Mack Sports',
  description: 'Contact the Mack Sports editorial desk, tip line, and advertising team in Brisbane, Australia.',
};

export default function ContactPage() {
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
          <h1 className="text-3xl font-black text-slate-900">Contact the Mack Sports Desk</h1>
          <p className="text-slate-700 leading-relaxed">
            Have a breaking tip, editorial correction, partnership inquiry, or advertising question? Reach our Brisbane editorial desk directly.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-5 space-y-2 text-sm">
            <div><strong>Publisher:</strong> Velocity Matrix (Mack Sports)</div>
            <div><strong>Location:</strong> Brisbane, Queensland, Australia</div>
            <div><strong>Editorial &amp; Media Inquiries:</strong> desk@macksports.com.au</div>
            <div><strong>Social Channels:</strong> @MackSportsTV (YouTube, TikTok, Instagram) • @MackSportsTV1 (X)</div>


          </div>

          <p className="text-xs text-slate-500">
            We aim to respond to all editorial corrections and commercial inquiries within 24–48 business hours (AEST).
          </p>
        </div>
      </main>
    </div>
  );
}
