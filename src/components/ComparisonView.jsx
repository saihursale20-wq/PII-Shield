import React, { useState } from 'react';
import HighlightedViewer from './HighlightedViewer';
import { PII_META } from '../utils/detection';
import { Copy, Check, Download, SplitSquareHorizontal, Layers, ShieldCheck } from 'lucide-react';

export default function ComparisonView({
  originalText,
  sanitizedText,
  detections,
  fileInfo,
  onDownload
}) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState('sideBySide'); // 'sideBySide' or 'tabs'
  const [activeTab, setActiveTab] = useState('sanitized');

  const handleCopy = () => {
    if (!sanitizedText) return;
    navigator.clipboard.writeText(sanitizedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl">
      {/* Header with View Controls & Action buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-bold text-white tracking-wide">
            Sanitization Results & Inspection
          </h3>
        </div>

        <div className="flex items-center space-x-3">
          {/* View mode toggle */}
          <div className="hidden lg:inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            <button
              onClick={() => setViewMode('sideBySide')}
              className={`px-3 py-1 rounded flex items-center space-x-1.5 transition ${
                viewMode === 'sideBySide' ? 'bg-slate-800 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <SplitSquareHorizontal className="w-3.5 h-3.5" />
              <span>Side-by-Side</span>
            </button>
            <button
              onClick={() => setViewMode('tabs')}
              className={`px-3 py-1 rounded flex items-center space-x-1.5 transition ${
                viewMode === 'tabs' ? 'bg-slate-800 text-white font-medium' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Tabbed</span>
            </button>
          </div>

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            disabled={!sanitizedText}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-300" />
                <span>Copy Output</span>
              </>
            )}
          </button>

          {/* Download Button */}
          <button
            onClick={onDownload}
            disabled={!sanitizedText}
            className="flex items-center space-x-1.5 px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs shadow-md transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Sanitized {fileInfo?.type || 'File'}</span>
          </button>
        </div>
      </div>

      {/* Detection Legend */}
      <div className="mt-3 pt-2 pb-2 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 mr-1">PII Legend:</span>
        {Object.entries(PII_META).map(([key, meta]) => (
          <span
            key={key}
            className="inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
            style={{
              backgroundColor: meta.bgLight,
              border: `1px solid ${meta.border}`,
              color: meta.color
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: meta.color }}
            />
            <span>{meta.label}</span>
          </span>
        ))}
      </div>

      {/* Tab bar for mobile or tabbed mode */}
      <div className={`mt-3 lg:${viewMode === 'sideBySide' ? 'hidden' : 'block'}`}>
        <div className="flex border-b border-slate-800">
          <button
            onClick={() => setActiveTab('original')}
            className={`pb-2 px-4 text-xs font-bold border-b-2 transition ${
              activeTab === 'original'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Detected PII Highlights
          </button>
          <button
            onClick={() => setActiveTab('sanitized')}
            className={`pb-2 px-4 text-xs font-bold border-b-2 transition ${
              activeTab === 'sanitized'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Sanitized Output
          </button>
        </div>
      </div>

      {/* Panels Layout */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* LEFT PANEL: Original with Highlights */}
        <div
          className={`flex flex-col rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden ${
            viewMode === 'tabs' && activeTab !== 'original' ? 'hidden lg:flex' : ''
          }`}
        >
          <div className="px-4 py-2.5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
              Original Text (Interactive Highlights)
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              {detections.length} sensitive items detected
            </span>
          </div>
          <div className="p-4 h-80 sm:h-96 overflow-y-auto font-mono text-sm leading-relaxed text-slate-300">
            <HighlightedViewer text={originalText} detections={detections} />
          </div>
        </div>

        {/* RIGHT PANEL: Sanitized Output */}
        <div
          className={`flex flex-col rounded-xl border border-slate-800 bg-slate-950/80 overflow-hidden ${
            viewMode === 'tabs' && activeTab !== 'sanitized' ? 'hidden lg:flex' : ''
          }`}
        >
          <div className="px-4 py-2.5 bg-slate-900/80 border-b border-slate-800 flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Sanitized Output (Ready to Share)
            </span>
            <span className="text-[11px] font-mono text-emerald-400/80">
              No Detected PII Remaining
            </span>
          </div>
          <div className="p-4 h-80 sm:h-96 overflow-y-auto font-mono text-sm leading-relaxed text-slate-200 whitespace-pre-wrap select-all">
            {sanitizedText || (
              <span className="text-slate-500 italic font-mono">
                Sanitized output will appear here after clicking "Scan & Sanitize".
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
