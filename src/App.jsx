import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InputPanel from './components/InputPanel';
import RedactionModeSelector from './components/RedactionModeSelector';
import StatsDashboard from './components/StatsDashboard';
import ComparisonView from './components/ComparisonView';
import AuditPanel from './components/AuditPanel';
import Footer from './components/Footer';

import { detectPII } from './utils/detection';
import { sanitizeText, REDACTION_MODES } from './utils/redaction';

export default function App() {
  const [text, setText] = useState('');
  const [fileInfo, setFileInfo] = useState(null);
  const [mode, setMode] = useState(REDACTION_MODES.FULL);
  
  const [detections, setDetections] = useState([]);
  const [sanitizedText, setSanitizedText] = useState('');
  const [sessionMap, setSessionMap] = useState(new Map());
  const [isScanning, setIsScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);

  // Update input text and clear any stale scan results
  const handleTextChange = useCallback((newText) => {
    setText(newText);
    setDetections([]);
    setSanitizedText('');
    setSessionMap(new Map());
    setHasScanned(false);
  }, []);

  // Scan & Sanitize action
  const handleScan = useCallback(() => {
    if (!text.trim()) return;

    setIsScanning(true);

    // Run synchronous detection locally in client browser
    setTimeout(() => {
      const detected = detectPII(text);
      setDetections(detected);

      // Re-initialize or maintain pseudonymization map
      const { sanitizedText: resultText, map: updatedMap } = sanitizeText(
        text,
        detected,
        mode,
        new Map() // Clean session map per explicit scan
      );

      setSanitizedText(resultText);
      setSessionMap(updatedMap);
      setIsScanning(false);
      setHasScanned(true);
    }, 150);
  }, [text, mode]);

  // When user switches redaction mode, re-sanitize existing detections if already scanned
  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (hasScanned && detections.length > 0) {
      const { sanitizedText: resultText, map: updatedMap } = sanitizeText(
        text,
        detections,
        newMode,
        new Map()
      );
      setSanitizedText(resultText);
      setSessionMap(updatedMap);
    }
  };

  // Clear function: resets all state cleanly
  const handleClear = () => {
    setText('');
    setFileInfo(null);
    setDetections([]);
    setSanitizedText('');
    setSessionMap(new Map());
    setHasScanned(false);
  };

  // Download functionality using browser-native Blob
  const handleDownload = () => {
    if (!sanitizedText) return;

    const isCsv = fileInfo?.type === 'CSV' || fileInfo?.name?.endsWith('.csv');
    const mimeType = isCsv ? 'text/csv;charset=utf-8;' : 'text/plain;charset=utf-8;';
    const extension = isCsv ? '.csv' : '.txt';
    
    let filename = 'sanitized_output' + extension;
    if (fileInfo?.name) {
      const baseName = fileInfo.name.replace(/\.[^/.]+$/, '');
      filename = `${baseName}_sanitized${extension}`;
    }

    const blob = new Blob([sanitizedText], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#070c14] text-slate-100 flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navbar />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        <Hero />

        {/* Redaction Strategy Mode Selector */}
        <RedactionModeSelector mode={mode} onSelectMode={handleModeChange} />

        {/* Input & Editor Panel */}
        <InputPanel
          text={text}
          setText={handleTextChange}
          fileInfo={fileInfo}
          setFileInfo={setFileInfo}
          onScan={handleScan}
          onClear={handleClear}
          isScanning={isScanning}
        />

        {/* Results Section */}
        {hasScanned && (
          <div className="space-y-6 animate-fadeIn">
            {/* Statistics Dashboard */}
            <StatsDashboard detections={detections} />

            {/* Side-by-Side Comparison & Highlights */}
            <ComparisonView
              originalText={text}
              sanitizedText={sanitizedText}
              detections={detections}
              fileInfo={fileInfo}
              onDownload={handleDownload}
            />

            {/* Audit Log Panel */}
            <AuditPanel detections={detections} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
