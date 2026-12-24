import Link from 'next/link';

interface GladAiAdProps {
  variant?: 'ticker' | 'leaderboard' | 'sidebar';
}

export default function GladAiAd({ variant = 'ticker' }: GladAiAdProps) {
  const gladUrl = '/glad-beta';

  if (variant === 'ticker') {
    return (
      <Link
        href={gladUrl}
        className="block bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-amber-500/40 text-white py-2.5 px-4 hover:bg-slate-800 transition cursor-pointer"
      >
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500 text-slate-950 font-black uppercase text-[10px] px-2 py-0.5 rounded">
              Sponsor • Glad AI
            </span>
            <span className="font-semibold text-slate-200">
              Built for Aussie Tradies: Turn 30-Second Voice Notes Into Ready-to-Send Quotes — Free Beta Testers Wanted
            </span>
          </div>
          <span className="text-amber-400 font-extrabold uppercase tracking-wider text-xs whitespace-nowrap">
            Test Free →
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={gladUrl}
      className="group my-8 bg-slate-900 hover:bg-slate-800/95 border-l-4 border-amber-500 rounded-xl p-6 text-white shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition cursor-pointer"
    >
      <div>
        <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400">
          Tradie Partner • Free Beta
        </span>
        <h3 className="text-lg sm:text-xl font-black mt-1 group-hover:text-amber-300 transition">
          Stop Losing Weekend Quotes.
        </h3>
        <p className="text-sm text-slate-300 mt-1">
          Speak your job notes for 30 seconds. <strong className="text-white">Glad AI</strong> writes the quote &amp; connects you with local Brisbane homeowners.
        </p>
      </div>
      <span className="bg-amber-500 group-hover:bg-amber-400 text-slate-950 font-black uppercase tracking-wider text-xs px-5 py-3 rounded-lg whitespace-nowrap transition">
        Try Glad AI Free →
      </span>
    </Link>
  );
}
