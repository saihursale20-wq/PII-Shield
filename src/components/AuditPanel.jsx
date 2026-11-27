import React from 'react';
import { PII_META } from '../utils/detection';
import { generatePartialMask } from '../utils/redaction';
import { ShieldCheck, CheckCircle, AlertTriangle } from 'lucide-react';

export default function AuditPanel({ detections = [] }) {
  if (!detections || detections.length === 0) {
    return null;
  }

  // Get human friendly validation note
  const getValidationNote = (type) => {
    switch (type) {
      case 'CREDIT_CARD':
        return 'Luhn Checksum (Mod 10) Passed';
      case 'AADHAAR':
        return 'UIDAI 12-Digit Pattern Validated';
      case 'PAN':
        return 'Income Tax PAN Format Validated';
      case 'IPV4':
        return 'Valid Octets (0–255)';
      case 'EMAIL':
        return 'RFC 5322 Syntax Validated';
      case 'PHONE':
        return 'Valid Indian Mobile Format';
      default:
        return 'Pattern Validated';
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Detection & Compliance Audit Log
          </h3>
          <p className="text-xs text-slate-400">
            Cryptographic, structural, and pattern verification details. Original sensitive data is protected.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
          {detections.length} Entities Audited
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs font-mono border-collapse">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400">
              <th className="py-2.5 px-3 font-semibold">#</th>
              <th className="py-2.5 px-3 font-semibold">Classification</th>
              <th className="py-2.5 px-3 font-semibold">Protected Sample</th>
              <th className="py-2.5 px-3 font-semibold">Index Range</th>
              <th className="py-2.5 px-3 font-semibold">Verification Standard</th>
              <th className="py-2.5 px-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {detections.map((d, index) => {
              const meta = PII_META[d.type] || {
                label: d.type,
                color: '#38bdf8',
                bgLight: 'rgba(56, 189, 248, 0.2)'
              };

              // Safely mask sample so raw PII is never exposed in the audit panel
              const safeMaskedSample = generatePartialMask(d.type, d.value);

              return (
                <tr key={`${d.type}-${index}-${d.start}`} className="hover:bg-slate-800/30 transition">
                  <td className="py-2.5 px-3 text-slate-400 font-sans">{index + 1}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold"
                      style={{
                        backgroundColor: meta.bgLight,
                        color: meta.color,
                        border: `1px solid ${meta.color}40`
                      }}
                    >
                      {meta.label}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-slate-200">
                    <code className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 text-emerald-400">
                      {safeMaskedSample}
                    </code>
                  </td>
                  <td className="py-2.5 px-3 text-slate-400">
                    [{d.start} : {d.end}] ({d.end - d.start} chars)
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 font-sans">
                    {getValidationNote(d.type)}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className="inline-flex items-center space-x-1 text-emerald-400 font-sans font-medium">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>Sanitized</span>
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
