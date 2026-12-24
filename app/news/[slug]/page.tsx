'use client';

import { Suspense, use, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, Smartphone, BookOpen, Bell, CheckCircle2 } from 'lucide-react';
import { ARTICLES } from '@/lib/articles';

function ArticleContent({ params }: { params: Promise<{ slug: string }> }) {
  // Keep everything that was previously inside ArticlePage right here


  const { slug } = use(params);
  const searchParams = useSearchParams();
  const [storyMode, setStoryMode] = useState(searchParams.get('mode') === 'story');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const article = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];

  if (storyMode) {
    return (
      <div className="h-screen w-full bg-slate-950 text-white overflow-y-scroll snap-y snap-mandatory relative">
        {/* Top Controls */}
        <div className="fixed top-0 left-0 right-0 z-30 p-4 flex items-center justify-between bg-gradient-to-b from-slate-950/90 to-transparent">
          <Link href="/" className="inline-flex items-center gap-1 text-xs font-bold bg-slate-800/90 px-3 py-1.5 rounded-full">
            <ArrowLeft className="w-3.5 h-3.5" /> Mack Sports
          </Link>
          <button
            onClick={() => setStoryMode(false)}
            className="inline-flex items-center gap-1 text-xs font-bold bg-amber-400 text-slate-950 px-3 py-1.5 rounded-full"
          >
            <BookOpen className="w-3.5 h-3.5" /> Full Article
          </button>
        </div>

        {/* Story Slides */}
        {article.slides.map((slide, idx) => (
          <section key={idx} className="h-screen w-full snap-start flex flex-col justify-center px-6 max-w-md mx-auto">
            <span className="text-amber-400 text-xs font-black tracking-widest uppercase mb-2">
              {slide.tag} • {idx + 1}/{article.slides.length}
            </span>
            <h2 className="text-3xl font-black leading-tight mb-4">{slide.title}</h2>
            <p className="text-slate-200 text-base leading-relaxed">{slide.body}</p>
            <p className="text-slate-400 text-xs mt-10 uppercase tracking-widest">Swipe up for next ↑</p>
          </section>
        ))}

        {/* Interstitial Ad & Email Capture Slide */}
        <section className="h-screen w-full snap-start flex flex-col justify-center px-6 max-w-md mx-auto space-y-6">
          <div className="bg-white text-slate-900 rounded-xl p-4 text-center border-2 border-amber-400">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sponsored Slot</span>
            <p className="font-black text-sm mt-1">Full-Screen Vertical Story Ad Placement</p>
          </div>

          <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
            <div className="flex items-center gap-2 text-amber-400 font-black text-xs uppercase mb-2">
              <Bell className="w-4 h-4" /> Mack Sports Daily Drop
            </div>
            <h3 className="text-xl font-black mb-2">Never miss a breaking call.</h3>
            {subscribed ? (
              <p className="text-emerald-400 text-sm font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> You’re on the 7 AM breaking list.
              </p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (email) setSubscribed(true);
                }}
                className="flex gap-2 mt-3"
              >
                <input
                  type="email"
                  required
                  placeholder="Enter your email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-slate-800 text-white text-sm border border-slate-600"
                />
                <button type="submit" className="bg-amber-400 text-slate-950 font-black text-xs px-4 py-2 rounded-lg uppercase">
                  Join
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-4 border-amber-400 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 hover:text-white">
            <ArrowLeft className="w-4 h-4" /> Back to Mack Sports
          </Link>
          <button
            onClick={() => setStoryMode(true)}
            className="inline-flex items-center gap-1.5 bg-amber-400 text-slate-950 text-xs font-black px-3 py-1.5 rounded-lg"
          >
            <Smartphone className="w-3.5 h-3.5" /> Open Swipe Story
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-6">
        <article className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-4">
          <div className="text-xs font-black uppercase text-red-700">
            {article.sport} • {article.publishedAt} • {article.readTime}
          </div>
          <h1 className="text-2xl md:text-3xl font-black leading-tight">{article.headline}</h1>
          <p className="text-sm font-semibold text-slate-500 border-b border-slate-100 pb-4">By {article.author}</p>

          <div className="bg-slate-50 border border-dashed border-slate-300 rounded p-3 text-center text-xs text-slate-400 uppercase">
            In-Article Display Ad Slot (Responsive)
          </div>

          <div className="space-y-4 text-slate-800 leading-relaxed text-base">
            {article.content.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </article>
    {article.series && (
  <div className="my-6 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
      <span className="text-xs font-extrabold tracking-wider text-emerald-800 uppercase">
        ⚡ Desk Series • {article.series.name}
      </span>
      <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800">
        3-PART ARC
      </span>
    </div>

    <div className="space-y-2.5">
      {article.series.items.map((item) => {
        const isCurrent = item.slug === article.slug;
        const isLive = item.status === "LIVE";

        return (
          <div
            key={item.slug}
            className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-sm ${
              isCurrent
                ? "border-emerald-700 bg-emerald-50/70 font-semibold text-slate-900"
                : "border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            <div className="pr-3">
              <span className="mr-2 text-xs font-bold text-emerald-800">
                {item.part}:
              </span>
              {isLive && !isCurrent ? (
                <a
                  href={`/news/${item.slug}`}
                  className="underline decoration-emerald-700/40 underline-offset-2 hover:text-emerald-800"
                >
                  {item.title}
                </a>
              ) : (
                <span>{item.title}</span>
              )}
            </div>

            <span
              className={`shrink-0 rounded px-2 py-0.5 text-[11px] font-bold ${
                isCurrent
                  ? "bg-emerald-800 text-white"
                  : isLive
                  ? "bg-slate-200 text-slate-700"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {isCurrent ? "READING" : isLive ? "READ →" : "QUEUED"}
            </span>
          </div>
        );
      })}
    </div>
  </div>
)}
      </main>
    </div>
  );
  }

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="p-8 text-center">Loading article...</div>}>
      <ArticleContent params={params} />
    </Suspense>
  );
}



