import React, { useRef, useState } from 'react';
import { Upload, FileText, Trash2, Play, FileCode, Check, RefreshCw } from 'lucide-react';
import { SAMPLE_TEXT, SAMPLE_CSV } from '../utils/sampleData';

export default function InputPanel({
  text,
  setText,
  fileInfo,
  setFileInfo,
  onScan,
  onClear,
  isScanning
}) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  // File loading helper
  const handleFile = (file) => {
    if (!file) return;
    const isTxt = file.name.endsWith('.txt');
    const isCsv = file.name.endsWith('.csv');

    if (!isTxt && !isCsv) {
      alert('Please upload a .txt or .csv file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target.result;
      setText(content);
      setFileInfo({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: isCsv ? 'CSV' : 'TXT',
        rawType: file.type || (isCsv ? 'text/csv' : 'text/plain')
      });
    };
    reader.readAsText(file);
  };

  const onDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const loadSample = (type) => {
    if (type === 'csv') {
      setText(SAMPLE_CSV);
      setFileInfo({
        name: 'sample_customers.csv',
        size: '0.4 KB',
        type: 'CSV',
        rawType: 'text/csv'
      });
    } else {
      setText(SAMPLE_TEXT);
      setFileInfo({
        name: 'sample_support_ticket.txt',
        size: '0.8 KB',
        type: 'TXT',
        rawType: 'text/plain'
      });
    }
  };

  const charCount = text.length;
  const lineCount = text ? text.split('\n').length : 0;

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-col h-full">
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-bold text-white tracking-wide uppercase">Source Data Input</span>
          {fileInfo && (
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-950/80 border border-cyan-800 text-cyan-300">
              {fileInfo.name} ({fileInfo.size})
            </span>
          )}
        </div>

        {/* Quick sample buttons & Clear */}
        <div className="flex items-center space-x-2">
          <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            <button
              onClick={() => loadSample('txt')}
              className="px-2.5 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Load demo support ticket with emails, cards, phone, Aadhaar, PAN"
            >
              Sample Ticket
            </button>
            <button
              onClick={() => loadSample('csv')}
              className="px-2.5 py-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition"
              title="Load synthetic CSV dataset"
            >
              Sample CSV
            </button>
          </div>

          <button
            onClick={onClear}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-red-950/30 hover:bg-red-900/50 border border-red-800/40 text-red-300 text-xs font-medium transition"
            title="Reset workspace and memory"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Text area and Drag & Drop zone */}
      <div
        className={`relative flex-1 mt-3 rounded-xl border transition-all ${
          isDragging
            ? 'border-emerald-500 bg-emerald-950/20 ring-2 ring-emerald-500/20'
            : 'border-slate-800/80 bg-slate-950/70 hover:border-slate-700'
        }`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <textarea
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (fileInfo && !fileInfo.name.startsWith('edited_')) {
              setFileInfo({ ...fileInfo, name: `edited_${fileInfo.name}` });
            }
          }}
          placeholder="Paste unstructured text, customer emails, logs, support tickets, or drag & drop .txt / .csv file here..."
          className="w-full h-64 sm:h-72 p-4 bg-transparent font-mono text-sm text-slate-200 placeholder-slate-500 focus:outline-none resize-none leading-relaxed"
        />

        {/* Floating Upload Button */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFile(e.target.files[0]);
            }
            e.target.value = '';
          }}
          accept=".txt,.csv"
          className="hidden"
        />

        <div className="absolute bottom-3 right-3 flex items-center space-x-2">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 font-medium transition shadow-md"
          >
            <Upload className="w-3.5 h-3.5 text-teal-400" />
            <span>Upload .TXT / .CSV</span>
          </button>
        </div>
      </div>

      {/* Stats bar & Scan Action */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex items-center space-x-4 text-xs font-mono text-slate-400">
          <span>{charCount.toLocaleString()} chars</span>
          <span>•</span>
          <span>{lineCount.toLocaleString()} lines</span>
        </div>

        <button
          onClick={onScan}
          disabled={!text.trim() || isScanning}
          className={`flex items-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-sm tracking-wide transition shadow-lg ${
            !text.trim() || isScanning
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
              : 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 shadow-emerald-500/20 active:scale-95'
          }`}
        >
          {isScanning ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-slate-900" />
              <span>Scanning...</span>
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Scan & Sanitize</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
