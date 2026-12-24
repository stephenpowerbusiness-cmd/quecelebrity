'use client';

import { useState } from 'react';
import Link from 'next/link';
import { createClient } from '@supabase/supabase-js';

export default function GladBetaPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [tradeType, setTradeType] = useState('Builder / Carpenter');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
    );

    const { error } = await supabase.from('beta_leads').insert([
      {
        full_name: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim() || null,
        trade_type: tradeType,
        source: 'macksports_glad_beta',
      },
    ]);

    if (error) {
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-900 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300"
          >
            ← Back to Mack Sports
          </Link>
          <span className="bg-red-600 text-white text-[11px] font-extrabold uppercase px-2.5 py-1 rounded">
            Free Beta Access
          </span>
        </div>

        <div className="bg-white rounded-xl shadow-xl border-t-4 border-amber-500 p-6 sm:p-8">
          <p className="text-xs font-extrabold uppercase tracking-widest text-slate-500 mb-1">
            Mack Sports Partner • Brisbane &amp; QLD Tradies
          </p>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight mb-3">
            Turn 30-Second Voice Notes Into Ready-to-Send Quotes
          </h1>
          <p className="text-sm text-slate-600 mb-6">
            Skip the paperwork after hours. Join the <strong className="text-slate-900">Glad AI Free Beta</strong>—normally{' '}
            <span className="line-through text-slate-400">$49/mo</span>,{' '}
            <span className="font-bold text-emerald-700">$0 during launch testing</span>.
          </p>

          {status === 'success' ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 text-center">
              <p className="text-emerald-800 font-extrabold text-lg mb-1">
                You’re on the Beta List
              </p>
              <p className="text-sm text-emerald-700 mb-4">
                We’ve locked in your free beta spot for <strong>{email}</strong>. Watch your inbox or SMS for your onboarding link.
              </p>
              <Link
                href="/"
                className="inline-block bg-slate-900 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-lg hover:bg-slate-800"
              >
                Return to Mack Sports Headlines
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  First &amp; Last Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Jake Thompson"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jake@brisbanebuilds.com.au"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Mobile (For SMS Beta Link)
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="04XX XXX XXX"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Trade / Industry
                  </label>
                  <select
                    value={tradeType}
                    onChange={(e) => setTradeType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:border-slate-900 focus:outline-none"
                  >
                    <option>Builder / Carpenter</option>
                    <option>Electrician</option>
                    <option>Plumber / Gasfitter</option>
                    <option>Landscaper / Concreter</option>
                    <option>Painter / Plasterer</option>
                    <option>Other Trade / Business</option>
                  </select>
                </div>
              </div>

              {status === 'error' && (
                <p className="text-xs font-semibold text-red-600">
                  Something went wrong saving your spot—please check your connection and try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black uppercase tracking-wider text-sm py-3.5 rounded-lg shadow transition disabled:opacity-60"
              >
                {status === 'loading' ? 'Locking In Your Spot...' : 'Claim Free Beta Access →'}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
