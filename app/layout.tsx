import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QueCelebrity | Global Celebrity Culture, Style, Home & Living",
  description: "Your global digital glossy covering celebrity power shifts, runway style, modern entertaining, and curated living.",
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
         <body className="min-h-full flex flex-col bg-[#FAF9F6] text-gray-900">
        <div className="flex-1">{children}</div>
        <footer className="bg-[#111827] text-gray-300 border-t-4 border-[#FF5A36] mt-auto py-8 px-4 text-xs">

          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4">
            <p className="font-bold tracking-wide">
              QUECELEBRITY © 2026 Velocity Matrix • Global Celebrity, Style & Living
            </p>
            <div className="flex items-center gap-4 font-semibold">
              <Link href="/" className="hover:text-[#06B6D4]">Home</Link>
              <Link href="/about" className="hover:text-[#06B6D4]">About</Link>
              <Link href="/privacy-policy" className="hover:text-[#06B6D4]">Privacy Policy</Link>
              <Link href="/contact" className="hover:text-[#06B6D4]">Contact</Link>
            </div>
          </div>
        </footer>  
        <Analytics />
      </body>
    </html>
  );
}
