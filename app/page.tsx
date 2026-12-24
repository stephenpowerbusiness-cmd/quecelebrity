"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Radio, ArrowUpRight, BookOpen } from "lucide-react";
import { ARTICLES } from "@/lib/articles";

const WIRE_FEED = [
  { desk: "STYLE", headline: "Quiet Tailoring Replaces Logo Dressing" },
  { desk: "TABLE", headline: "The 20-Minute Coastal Summer Platter" },
 {/* { desk: "86IT AI", headline: "Caregiver Co-Pilot Beta Queue Open" },*/}
];

export default function QueCelebrityHome() {
  const [selectedDesk, setSelectedDesk] = useState<string>("All");

  const desks = Array.from(
    new Set([
      "All",
      "Fame & Culture",
      "Style & Runway",
      "At Home & Table",
      "The Cover Story",
      ...ARTICLES.map((a) => a.sport),
    ])
  );

  const filtered =
    selectedDesk === "All"
      ? ARTICLES
      : ARTICLES.filter((a) => a.sport === selectedDesk);

  const [coverStory, ...stories] = filtered;

  return (
    <div className="bg-[#FAF9F6] text-[#111827]">
      {/* Editorial Top Bar */}
      <div className="bg-[#111827] text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="bg-[#FF5A36] text-white px-2 py-0.5 rounded text-[10px] font-black">
              ISSUE 01
            </span>
            Global Celebrity • Style • Modern Living
          </span>
          <span className="text-[#06B6D4] hidden sm:inline">
             {/*Q82 Lounge & 86it Co-Pilot Inside*/}
          </span>
        </div>
      </div>

      {/* Glossy Masthead Header */}
      <header className="bg-white border-b-2 border-[#111827] sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="bg-[#FF5A36] text-white font-black px-2.5 py-0.5 rounded text-lg tracking-tight">
              QUE
            </span>
            <span className="text-2xl font-black tracking-tight text-[#111827]">
              CELEBRITY
            </span>
          </Link>

          <nav className="flex items-center gap-1.5 overflow-x-auto">
            {desks.map((desk) => (
              <button
                key={desk}
                onClick={() => setSelectedDesk(desk)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide transition shrink-0 ${
                  selectedDesk === desk
                    ? "bg-[#FF5A36] text-white"
                    : "bg-[#FAF9F6] text-[#111827] border border-gray-200 hover:border-[#FF5A36]"
                }`}
              >
                {desk}
              </button>
            ))}
           {/* <span className="px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-[#06B6D4] text-[#111827] flex items-center gap-1 shrink-0">
              <Sparkles className="w-3.5 h-3.5" /> 86it AI
            </span>*/}
          </nav>
        </div>

        {/* Editorial Wire Strip */}
        <div className="bg-[#FAF9F6] border-t border-gray-200 px-4 py-2 overflow-x-auto">
          <div className="max-w-6xl mx-auto flex items-center gap-3">
            <span className="text-[10px] font-black uppercase text-[#FF5A36] flex items-center gap-1 shrink-0">
              <Radio className="w-3 h-3" /> FRONT ROW
            </span>
            {WIRE_FEED.map((item, i) => (
              <div
                key={i}
                className="bg-white border border-gray-200 rounded-full px-3 py-1 text-xs text-[#111827] shrink-0 flex items-center gap-2"
              >
                <span className="text-[10px] font-black text-[#0891B2]">{item.desk}</span>
                <span className="font-semibold">{item.headline}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main Magazine Spread */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {coverStory ? (
          <article className="bg-white border border-gray-200 rounded-2xl p-6 md:p-10 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#FF5A36] mb-3">
              <span>COVER STORY • {coverStory.sport}</span>
              <span className="text-gray-400">• {coverStory.publishedAt}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-[#111827] leading-tight mb-4">
              {coverStory.headline}
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mb-6">{coverStory.summary}</p>
            <Link
              href={`/news/${coverStory.slug}`}
              className="inline-flex items-center gap-2 bg-[#111827] text-white font-bold text-sm px-5 py-3 rounded-full hover:bg-[#FF5A36] transition"
            >
              <BookOpen className="w-4 h-4" /> Read Full Issue <ArrowUpRight className="w-4 h-4" />
            </Link>
          </article>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center">
            <p className="text-sm font-bold text-gray-500 uppercase">
              New stories queuing soon for {selectedDesk}.
            </p>
          </div>
        )}

        {/* Secondary Features Grid */}
        {stories.length > 0 && (
          <section className="grid md:grid-cols-2 gap-6">
            {stories.map((article) => (
              <Link
                key={article.slug}
                href={`/news/${article.slug}`}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-[#06B6D4] transition flex flex-col justify-between shadow-sm"
              >
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-[#0891B2]">
                    {article.sport} • {article.readTime}
                  </span>
                  <h2 className="text-xl font-black text-[#111827] mt-2 mb-2">
                    {article.headline}
                  </h2>
                  <p className="text-sm text-gray-600">{article.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-black uppercase text-[#FF5A36]">
                  Open Story <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
