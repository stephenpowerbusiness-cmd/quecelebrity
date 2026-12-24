import React from 'react';
import Link from 'next/link';

export const metadata = {
  title: 'Privacy Policy | Mack Sports',
  description: 'Privacy Policy, cookie disclosure, and Google AdSense data practices for macksports.com.au.',
};

export default function PrivacyPolicyPage() {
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
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
          <h1 className="text-3xl font-black text-slate-900">Privacy Policy</h1>
          <p className="text-xs text-slate-500 font-bold">Effective Date: December 2026 • Brisbane, QLD, Australia</p>

          <p>
            At <strong>Mack Sports</strong> (https://macksports.com.au), operated by Velocity Matrix, we respect your privacy and handle personal information in accordance with the Australian Privacy Principles (APPs).
          </p>

          <h2 className="text-lg font-black text-slate-900 pt-2">1. Information We Collect</h2>
          <p>
            We collect non-identifying usage analytics (such as page views, device type, and general country/region) to improve site performance. If you voluntarily submit details through partner beta forms (such as Glad AI), we only store the contact details you provide.
          </p>

          <h2 className="text-lg font-black text-slate-900 pt-2">2. Google AdSense &amp; Third-Party Advertising Cookies</h2>
          <p>
            We use third-party advertising partners, including <strong>Google AdSense</strong>, to serve ads when you visit our website. Google and its partners use cookies (including the DoubleClick cookie) to serve ads based on your prior visits to macksports.com.au or other websites on the internet.
          </p>
          <p>
            You may opt out of personalized advertising by visiting Google Ads Settings (https://google.com) or by visiting www.aboutads.info.
          </p>

          <h2 className="text-lg font-black text-slate-900 pt-2">3. Contact &amp; Data Requests</h2>
          <p>
            For any privacy inquiries or data removal requests, please reach out via our <Link href="/contact" className="text-emerald-700 font-bold underline">Contact Page</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
