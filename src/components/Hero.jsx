import React from 'react';
import { Shield, Cpu, Lock, CheckCircle2, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-6 pb-4">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 blur-[100px] pointer-events-none -z-10 rounded-full" />

      <div className="text-center max-w-3xl mx-auto px-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 text-xs mb-4 shadow-inner">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>PromptWars × NIAT Pune AI Innovation Hackathon 2026</span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
          Protect sensitive data <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
            before you share it.
          </span>
        </h1>

        <p className="mt-3 text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Detect, classify, highlight, and redact Personally Identifiable Information directly in your browser. 
          Sanitize support tickets, resumes, logs, and datasets with zero cloud transmissions.
        </p>

        {/* Feature badges */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-slate-300 font-medium">
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>100% Client-Side Engine</span>
          </div>
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Luhn Algorithm Verification</span>
          </div>
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>3 Privacy Redaction Modes</span>
          </div>
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            <span>Zero Network Calls</span>
          </div>
        </div>
      </div>
    </section>
  );
}
