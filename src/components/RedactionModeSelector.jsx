import React from 'react';
import { REDACTION_MODES } from '../utils/redaction';
import { Shield, EyeOff, Hash, Sparkles } from 'lucide-react';

export default function RedactionModeSelector({ mode, onSelectMode }) {
  const modes = [
    {
      id: REDACTION_MODES.FULL,
      name: 'Full Mask',
      tagline: 'Absolute Obfuscation',
      desc: 'Replaces detected PII entities completely with [REDACTED].',
      example: 'rahul@example.com → [REDACTED]',
      icon: EyeOff,
      badge: 'Standard'
    },
    {
      id: REDACTION_MODES.PARTIAL,
      name: 'Partial Mask',
      tagline: 'Context-Preserving',
      desc: 'Masks sensitive portions while keeping format & peripheral context.',
      example: 'rahul@example.com → r***l@e***.com',
      icon: Shield,
      badge: 'Contextual'
    },
    {
      id: REDACTION_MODES.PSEUDONYMIZATION,
      name: 'Consistent Pseudonymization',
      tagline: 'Relational Anonymity',
      desc: 'Assigns deterministic identifiers (USER_01, PHONE_01) across repeated entities.',
      example: 'rahul@example.com → USER_01 (everywhere)',
      icon: Hash,
      badge: 'Advanced'
    }
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Redaction Strategy
          </h3>
          <p className="text-xs text-slate-400">Choose how detected PII entities are transformed in the final output.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {modes.map((m) => {
          const isSelected = mode === m.id;
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMode(m.id)}
              className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-gradient-to-b from-emerald-950/60 to-slate-900 border-emerald-500/60 shadow-lg shadow-emerald-950/30 ring-1 ring-emerald-500/30'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    isSelected ? 'bg-emerald-500/30 text-emerald-200 border border-emerald-500/40' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {m.badge}
                  </span>
                </div>
                <h4 className={`text-sm font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {m.name}
                </h4>
                <p className="text-xs text-slate-400 mt-1 leading-snug">
                  {m.desc}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-800/60">
                <span className="text-[11px] font-mono text-emerald-400/90 block truncate">
                  {m.example}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
