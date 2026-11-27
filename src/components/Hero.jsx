import React from 'react';
import { CheckCircle2, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-1 pb-1">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[460px] h-[120px] bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 blur-[80px] pointer-events-none -z-10 rounded-full" />

      <div className="text-center max-w-4xl mx-auto px-2">
        <div className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 text-[11px] mb-2">
          <Zap className="w-3 h-3 text-amber-400" />
          <span>PromptWars × NIAT Pune AI Innovation Hackathon 2026</span>
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
          Protect sensitive data{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            before you share it.
          </span>
        </h1>

        <p className="mt-1.5 text-slate-400 text-xs sm:text-sm max-w-2xl mx-auto">
          Detect, classify, highlight, and redact PII directly in your browser with zero cloud transmissions.
        </p>

        {/* Sleek horizontal privacy pills */}
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px] text-slate-300 font-medium">
          <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>100% Client-Side</span>
          </div>
          <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Luhn Verified</span>
          </div>
          <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>3 Redaction Modes</span>
          </div>
          <div className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Zero Network Calls</span>
          </div>
        </div>
      </div>
    </section>
  );
}
