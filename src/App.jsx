import React, { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InputPanel from './components/InputPanel';
import RedactionModeSelector from './components/RedactionModeSelector';
import StatsDashboard from './components/StatsDashboard';
import ComparisonView from './components/ComparisonView';
import AuditPanel from './components/AuditPanel';
import Footer from './components/Footer';

import { detectPII, PII_TYPES } from './utils/detection';
import { sanitizeText, REDACTION_MODES } from './utils/redaction';

const ALL_CATEGORIES = Object.values(PII_TYPES);

export default function App() {
  const [text, setText] = useState('');
  const [fileInfo, setFileInfo] = useState(null);
  const [mode, setMode] = useState(REDACTION_MODES.FULL);
  const [enabledCategories, setEnabledCategories] = useState(ALL_CATEGORIES);
  const [customMaskToken, setCustomMaskToken] = useState('[REDACTED]');
  const [autoScan, setAutoScan] = useState(false);

  const [detections, setDetections] = useState([]);
  const [sanitizedText, setSanitizedText] = useState('');
  const [sessionMap, setSessionMap] = useState(new Map());
  const [isScanning, setIsScanning] = useState(false);
  const [hasScanned, setHasScanned] = useState(false);

  const runDetectionAndSanitize = useCallback(
    (sourceText, activeMode, categories, maskToken) => {
      const detected = detectPII(sourceText, categories);
      setDetections(detected);

      const { sanitizedText: resultText, map: updatedMap } = sanitizeText(
        sourceText,
        detected,
        activeMode,
        new Map(),
        maskToken
      );

      setSanitizedText(resultText);
      setSessionMap(updatedMap);
      setHasScanned(true);
    },
    []
  );

  // Update input text and clear stale scan results when auto-scan is off
  const handleTextChange = useCallback(
    (newText) => {
      setText(newText);
      if (!autoScan || !newText.trim()) {
        setDetections([]);
        setSanitizedText('');
        setSessionMap(new Map());
        setHasScanned(false);
      }
    },
    [autoScan]
  );

  // Debounced Live Auto-Scan effect
  useEffect(() => {
    if (!autoScan) return;
    if (!text.trim()) {
      setDetections([]);
      setSanitizedText('');
      setSessionMap(new Map());
      setHasScanned(false);
      return;
    }

    const timer = setTimeout(() => {
      runDetectionAndSanitize(text, mode, enabledCategories, customMaskToken);
    }, 200);

    return () => clearTimeout(timer);
  }, [autoScan, text, mode, enabledCategories, customMaskToken, runDetectionAndSanitize]);

  // Manual Scan & Sanitize action
  const handleScan = useCallback(() => {
    if (!text.trim()) return;

    setIsScanning(true);

    setTimeout(() => {
      runDetectionAndSanitize(text, mode, enabledCategories, customMaskToken);
      setIsScanning(false);
    }, 120);
  }, [text, mode, enabledCategories, customMaskToken, runDetectionAndSanitize]);

  // Switch redaction mode and regenerate output if already scanned
  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (hasScanned && !autoScan) {
      const { sanitizedText: resultText, map: updatedMap } = sanitizeText(
        text,
        detections,
        newMode,
        new Map(),
        customMaskToken
      );
      setSanitizedText(resultText);
      setSessionMap(updatedMap);
    }
  };

  // Update custom full-mask token and regenerate output if already scanned
  const handleCustomMaskChange = (newToken) => {
    setCustomMaskToken(newToken);
    if (hasScanned && !autoScan && mode === REDACTION_MODES.FULL) {
      const { sanitizedText: resultText, map: updatedMap } = sanitizeText(
        text,
        detections,
        mode,
        new Map(),
        newToken
      );
      setSanitizedText(resultText);
      setSessionMap(updatedMap);
    }
  };

  // Toggle an active PII rule category
  const handleToggleCategory = (categoryType) => {
    setEnabledCategories((prev) =>
      prev.includes(categoryType)
        ? prev.filter((c) => c !== categoryType)
        : [...prev, categoryType]
    );
    if (!autoScan && hasScanned) {
      setDetections([]);
      setSanitizedText('');
      setSessionMap(new Map());
      setHasScanned(false);
    }
  };

  const handleSelectAllCategories = () => {
    setEnabledCategories(ALL_CATEGORIES);
    if (!autoScan && hasScanned) {
      setDetections([]);
      setSanitizedText('');
      setSessionMap(new Map());
      setHasScanned(false);
    }
  };

  const handleResetCategories = () => {
    setEnabledCategories(ALL_CATEGORIES);
    if (!autoScan && hasScanned) {
      setDetections([]);
      setSanitizedText('');
      setSessionMap(new Map());
      setHasScanned(false);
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

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
        <Hero />

        {/* Redaction Strategy & Rule Engine */}
        <RedactionModeSelector
          mode={mode}
          onSelectMode={handleModeChange}
          enabledCategories={enabledCategories}
          onToggleCategory={handleToggleCategory}
          onSelectAllCategories={handleSelectAllCategories}
          onResetCategories={handleResetCategories}
          customMaskToken={customMaskToken}
          onCustomMaskChange={handleCustomMaskChange}
        />

        {/* Input & Editor Panel */}
        <InputPanel
          text={text}
          setText={handleTextChange}
          fileInfo={fileInfo}
          setFileInfo={setFileInfo}
          onScan={handleScan}
          onClear={handleClear}
          isScanning={isScanning}
          autoScan={autoScan}
          onToggleAutoScan={setAutoScan}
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
