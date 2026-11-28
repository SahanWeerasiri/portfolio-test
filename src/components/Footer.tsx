"use client";

import React from "react";
import { sound } from "@/lib/sound";
import { Mail, ArrowUp, Terminal } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    sound.playClick();
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12 px-4 sm:px-6 mt-16 font-mono text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand & Lore */}
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-amber-400 font-bold">
            <Terminal className="w-4 h-4" />
            <span>ALEX VANCE // REALM_V2.0</span>
          </div>
          <p className="text-slate-400 max-w-sm text-[11px] leading-relaxed">
            Crafted with Next.js 16, React 19, TypeScript, Tailwind CSS, Better-SQLite3, and pure Web Audio API 8-bit sound synthesis.
          </p>
        </div>

        {/* Center: Social links with SVG icons */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="p-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-amber-400 transition-colors"
            title="GitHub Guild Profile"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="p-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-cyan-400 transition-colors"
            title="LinkedIn Tavern"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => sound.playClick()}
            className="p-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-purple-400 transition-colors"
            title="Town Crier (X / Twitter)"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a
            href="mailto:alex@example.com"
            onClick={() => sound.playCoin()}
            className="p-2.5 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-emerald-400 transition-colors"
            title="Send Raven (Email)"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right: Scroll to top */}
        <div className="flex items-center gap-4">
          <span className="text-[11px] text-slate-500">
            © 2026 Alex Vance. All Rights Reserved.
          </span>
          <button
            onClick={scrollToTop}
            className="p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:text-amber-300 hover:border-amber-500/40 transition-colors cursor-pointer"
            title="Ascend to Citadel Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
