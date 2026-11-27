import React from 'react';
import { ShieldCheck, Lock, Cpu, CheckCircle } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 via-teal-500 to-cyan-500 p-[2px] shadow-lg shadow-emerald-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                PII <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">SHIELD</span>
              </span>
              <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 rounded-full tracking-wider uppercase">
                v1.0 Client-Core
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">Detect. Protect. Export.</p>
          </div>
        </div>

        {/* Privacy Status Badges */}
        <div className="flex items-center space-x-3">
          <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-semibold tracking-wide">100% LOCAL PROCESSING</span>
          </div>
          
          <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/60 text-slate-300 text-xs">
            <Lock className="w-3.5 h-3.5 text-teal-400" />
            <span className="hidden md:inline text-slate-400">Zero Server Upload:</span>
            <span className="text-teal-300 font-medium">Browser-Isolated</span>
          </div>
        </div>
      </div>
    </header>
  );
}
