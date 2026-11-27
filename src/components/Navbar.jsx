import React, { useState } from 'react';
import { ShieldCheck, Lock, Info, X, CheckCircle2, AlertTriangle, Cpu } from 'lucide-react';

export default function Navbar() {
  const [showSpecs, setShowSpecs] = useState(false);

  const detectionSpecs = [
    { name: 'Email Addresses', rule: 'RFC 5322 syntax pattern with domain TLD validation' },
    { name: 'Indian Phone (+91)', rule: '10-digit mobile series (6–9) with optional +91, 91, or 0 prefix' },
    { name: 'IPv4 Addresses', rule: 'Strict dotted-decimal octet validation (0–255 per octet)' },
    { name: 'Indian PAN', rule: 'Standard 10-char Income Tax format [A-Z]{5}[0-9]{4}[A-Z]' },
    { name: 'Indian Aadhaar', rule: '12-digit pattern (spaced/hyphenated/continuous), rejects uniform repeats' },
    { name: 'Credit Cards (Luhn)', rule: '13–19 digit normalization + ISO/IEC 7812 Mod-10 Luhn checksum' }
  ];

  return (
    <>
      <header className="border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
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
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 rounded-full tracking-wider uppercase">
                  v1.0 Client-Core
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Detect. Protect. Export.</p>
            </div>
          </div>

          {/* Privacy Status Badges & Specs Button */}
          <div className="flex items-center space-x-2.5">
            <div className="hidden lg:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-semibold tracking-wide">100% LOCAL PROCESSING</span>
            </div>

            <div className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700/60 text-slate-300 text-xs">
              <Lock className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-slate-400">Zero Server Upload:</span>
              <span className="text-teal-300 font-medium">Browser-Isolated</span>
            </div>

            <button
              onClick={() => setShowSpecs(true)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 text-xs font-semibold transition cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 text-emerald-400" />
              <span>How It Works & Privacy</span>
            </button>
          </div>
        </div>
      </header>

      {/* Engine & Privacy Specs Modal */}
      {showSpecs && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setShowSpecs(false)}
        >
          <div
            className="bg-slate-900 border border-slate-700/80 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl p-5 sm:p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30">
                  <Cpu className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Engine & Privacy Architecture</h2>
                  <p className="text-xs text-slate-400">Client-side detection standards & zero-upload guarantees</p>
                </div>
              </div>
              <button
                onClick={() => setShowSpecs(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 6 Detection Standards */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2.5">
                6 Supported PII Detection & Validation Rules
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {detectionSpecs.map((spec) => (
                  <div
                    key={spec.name}
                    className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80"
                  >
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>{spec.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{spec.rule}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Browser-Isolated Guarantees */}
            <div className="p-3.5 rounded-xl bg-emerald-950/25 border border-emerald-500/25 space-y-1.5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>100% Browser-Isolated Architecture</span>
              </h3>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside leading-relaxed">
                <li>Zero backend servers, zero external AI APIs, and zero network transmissions of user text or files.</li>
                <li>No <code className="text-emerald-300">localStorage</code> or <code className="text-emerald-300">sessionStorage</code> persistence of raw input.</li>
                <li>Consistent pseudonymization mappings live strictly in transient memory and wipe on Clear.</li>
              </ul>
            </div>

            {/* Honest Scope Note */}
            <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-500/25 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300 leading-relaxed">
                <strong className="text-amber-300">Scope Notice:</strong> Pattern- and checksum-based detection assists privacy workflows by catching structured identifiers. It does not perform government ID verification and does not replace human review before high-sensitivity disclosures.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
