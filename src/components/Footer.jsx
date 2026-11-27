import React from 'react';
import { ShieldCheck, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-slate-800/80 bg-slate-950/60 py-8 text-center text-xs text-slate-400">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center space-y-3">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-slate-300 tracking-wider">PII SHIELD</span>
          <span>•</span>
          <span className="text-slate-400">Detect. Protect. Export.</span>
        </div>

        <p className="max-w-2xl text-slate-400 leading-relaxed">
          PII Shield operates with 100% client-side privacy guarantees. 
          No text or files are uploaded to any server or AI model. 
          Regex & heuristic-based sanitization provides baseline protection; users are advised to audit outputs before public disclosure.
        </p>

        <div className="pt-2 text-slate-400 font-mono text-[11px]">
          PromptWars × NIAT Pune AI Innovation Hackathon 2026 — Built with React & Vite
        </div>
      </div>
    </footer>
  );
}
