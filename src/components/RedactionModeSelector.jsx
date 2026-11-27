import React from 'react';
import { REDACTION_MODES } from '../utils/redaction';
import { PII_TYPES, PII_META } from '../utils/detection';
import { Shield, EyeOff, Hash, Sparkles, SlidersHorizontal, Tag } from 'lucide-react';

const RULE_OPTIONS = [
  { type: PII_TYPES.EMAIL, label: 'Email Addresses' },
  { type: PII_TYPES.PHONE, label: 'Indian Phone (+91)' },
  { type: PII_TYPES.IPV4, label: 'IPv4 Addresses' },
  { type: PII_TYPES.PAN, label: 'Indian PAN' },
  { type: PII_TYPES.AADHAAR, label: 'Indian Aadhaar' },
  { type: PII_TYPES.CREDIT_CARD, label: 'Credit Cards (Luhn)' }
];

const MASK_PRESETS = ['[REDACTED]', '[CONFIDENTIAL]', '[MASKED]'];

export default function RedactionModeSelector({
  mode,
  onSelectMode,
  enabledCategories,
  onToggleCategory,
  onSelectAllCategories,
  onResetCategories,
  customMaskToken,
  onCustomMaskChange
}) {
  const effectiveMask = (customMaskToken && customMaskToken.trim()) ? customMaskToken.trim() : '[REDACTED]';

  const modes = [
    {
      id: REDACTION_MODES.FULL,
      name: 'Full Mask',
      desc: `Replaces detected PII entities completely with ${effectiveMask}.`,
      example: `rahul@example.com → ${effectiveMask}`,
      icon: EyeOff,
      badge: 'Standard'
    },
    {
      id: REDACTION_MODES.PARTIAL,
      name: 'Partial Mask',
      desc: 'Masks sensitive portions while keeping format & peripheral context.',
      example: 'rahul@example.com → r***l@e***.com',
      icon: Shield,
      badge: 'Contextual'
    },
    {
      id: REDACTION_MODES.PSEUDONYMIZATION,
      name: 'Consistent Pseudonymization',
      desc: 'Assigns deterministic identifiers (USER_01, PHONE_01) across repeated entities.',
      example: 'rahul@example.com → USER_01 (everywhere)',
      icon: Hash,
      badge: 'Advanced'
    }
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Redaction Strategy & Rule Engine
          </h3>
          <p className="text-xs text-slate-400">
            Select how detected PII entities are transformed and which categories to scan.
          </p>
        </div>
      </div>

      {/* 3 Mode Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {modes.map((m) => {
          const isSelected = mode === m.id;
          const Icon = m.icon;
          return (
            <button
              key={m.id}
              onClick={() => onSelectMode(m.id)}
              className={`text-left p-3.5 rounded-xl border transition-all duration-200 relative flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-b from-emerald-950/60 to-slate-900 border-emerald-500/60 shadow-lg shadow-emerald-950/30 ring-1 ring-emerald-500/30'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'}`}>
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
                <p className="text-xs text-slate-400 mt-0.5 leading-snug">
                  {m.desc}
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-slate-800/60">
                <span className="text-[11px] font-mono text-emerald-400/90 block truncate">
                  {m.example}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom Full-Mask Token Selector (visible in Full Mask mode) */}
      {mode === REDACTION_MODES.FULL && (
        <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-2.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <Tag className="w-3.5 h-3.5 text-emerald-400" />
            Mask Token:
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {MASK_PRESETS.map((preset) => {
              const active = customMaskToken === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onCustomMaskChange(preset)}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border transition cursor-pointer ${
                    active
                      ? 'bg-emerald-500/20 border-emerald-500/60 text-emerald-300 font-semibold'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
          <input
            type="text"
            value={customMaskToken}
            onChange={(e) => onCustomMaskChange(e.target.value)}
            placeholder="Custom token..."
            maxLength={32}
            className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 focus:border-emerald-500/60 focus:outline-none text-xs font-mono text-emerald-300 w-40"
            aria-label="Custom full-mask token"
          />
        </div>
      )}

      {/* Active Detection Rules Control Bar */}
      <div className="pt-3 border-t border-slate-800/80 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <SlidersHorizontal className="w-3.5 h-3.5 text-teal-400" />
            Active Detection Rules ({enabledCategories.length}/{RULE_OPTIONS.length})
          </span>
          <div className="flex items-center space-x-3 text-[11px]">
            <button
              type="button"
              onClick={onSelectAllCategories}
              className="text-emerald-400 hover:text-emerald-300 font-semibold transition cursor-pointer"
            >
              Select All
            </button>
            <span className="text-slate-700">|</span>
            <button
              type="button"
              onClick={onResetCategories}
              className="text-slate-400 hover:text-slate-200 font-medium transition cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {RULE_OPTIONS.map((rule) => {
            const isEnabled = enabledCategories.includes(rule.type);
            const meta = PII_META[rule.type];
            return (
              <button
                key={rule.type}
                type="button"
                onClick={() => onToggleCategory(rule.type)}
                aria-pressed={isEnabled}
                className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-medium border transition cursor-pointer ${
                  isEnabled
                    ? 'text-white shadow-sm'
                    : 'bg-slate-950/70 border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                }`}
                style={
                  isEnabled
                    ? {
                        backgroundColor: meta.bgLight,
                        borderColor: meta.border
                      }
                    : undefined
                }
              >
                <span
                  className="w-2 h-2 rounded-full transition-opacity"
                  style={{
                    backgroundColor: meta.color,
                    opacity: isEnabled ? 1 : 0.35
                  }}
                />
                <span>{rule.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
