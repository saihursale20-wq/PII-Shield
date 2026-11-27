import React from 'react';
import { PII_TYPES, PII_META } from '../utils/detection';
import { ShieldAlert, Mail, Phone, Globe, CreditCard, FileCheck, Layers } from 'lucide-react';

export default function StatsDashboard({ detections = [] }) {
  // Aggregate stats
  const counts = {
    [PII_TYPES.EMAIL]: 0,
    [PII_TYPES.PHONE]: 0,
    [PII_TYPES.IPV4]: 0,
    [PII_TYPES.PAN]: 0,
    [PII_TYPES.AADHAAR]: 0,
    [PII_TYPES.CREDIT_CARD]: 0
  };

  detections.forEach((d) => {
    if (counts[d.type] !== undefined) {
      counts[d.type]++;
    }
  });

  const total = detections.length;

  const cards = [
    {
      type: 'TOTAL',
      label: 'Total Detected',
      count: total,
      color: '#10b981',
      bgGlow: 'from-emerald-950/40 to-slate-900',
      border: 'border-emerald-500/40',
      icon: ShieldAlert,
      desc: 'Sensitive entities'
    },
    {
      type: PII_TYPES.EMAIL,
      label: 'Emails',
      count: counts[PII_TYPES.EMAIL],
      color: PII_META.EMAIL.color,
      bgGlow: 'from-blue-950/30 to-slate-900',
      border: 'border-blue-500/30',
      icon: Mail,
      desc: 'RFC compliant'
    },
    {
      type: PII_TYPES.PHONE,
      label: 'Phone Numbers',
      count: counts[PII_TYPES.PHONE],
      color: PII_META.PHONE.color,
      bgGlow: 'from-orange-950/30 to-slate-900',
      border: 'border-orange-500/30',
      icon: Phone,
      desc: 'Indian mobile'
    },
    {
      type: PII_TYPES.IPV4,
      label: 'IPv4 Addresses',
      count: counts[PII_TYPES.IPV4],
      color: PII_META.IPV4.color,
      bgGlow: 'from-purple-950/30 to-slate-900',
      border: 'border-purple-500/30',
      icon: Globe,
      desc: '0-255 octets'
    },
    {
      type: PII_TYPES.PAN,
      label: 'Indian PAN',
      count: counts[PII_TYPES.PAN],
      color: PII_META.PAN.color,
      bgGlow: 'from-pink-950/30 to-slate-900',
      border: 'border-pink-500/30',
      icon: FileCheck,
      desc: 'Income Tax format'
    },
    {
      type: PII_TYPES.AADHAAR,
      label: 'Indian Aadhaar',
      count: counts[PII_TYPES.AADHAAR],
      color: PII_META.AADHAAR.color,
      bgGlow: 'from-yellow-950/30 to-slate-900',
      border: 'border-yellow-500/30',
      icon: Layers,
      desc: '12-digit format'
    },
    {
      type: PII_TYPES.CREDIT_CARD,
      label: 'Credit Cards',
      count: counts[PII_TYPES.CREDIT_CARD],
      color: PII_META.CREDIT_CARD.color,
      bgGlow: 'from-red-950/30 to-slate-900',
      border: 'border-red-500/30',
      icon: CreditCard,
      desc: 'Luhn verified'
    }
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.type}
            className={`p-3 rounded-xl border bg-gradient-to-b ${card.bgGlow} ${card.border} shadow-lg transition-transform hover:-translate-y-0.5`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-slate-400 truncate">
                {card.label}
              </span>
              <Icon className="w-3.5 h-3.5" style={{ color: card.color }} />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-white font-mono">
                {card.count}
              </span>
              <span className="text-[10px] text-slate-400 font-sans">
                {card.desc}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
