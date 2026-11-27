import React from 'react';
import { PII_META } from '../utils/detection';

/**
 * Safe React text renderer that highlights detected PII entities without dangerouslySetInnerHTML.
 */
export default function HighlightedViewer({ text, detections = [] }) {
  if (!text) {
    return <span className="text-slate-500 italic">No content to display.</span>;
  }

  if (!detections || detections.length === 0) {
    return <span className="font-mono whitespace-pre-wrap break-words">{text}</span>;
  }

  // Build list of segments
  const segments = [];
  let cursor = 0;

  detections.forEach((d, idx) => {
    // Add text preceding this detection
    if (d.start > cursor) {
      segments.push({
        key: `txt-${cursor}-${d.start}`,
        isMatch: false,
        content: text.slice(cursor, d.start)
      });
    }

    // Add matched highlight
    const meta = PII_META[d.type] || {
      label: d.type,
      color: '#38bdf8',
      bgLight: 'rgba(56, 189, 248, 0.2)',
      border: 'rgba(56, 189, 248, 0.4)'
    };

    segments.push({
      key: `match-${idx}-${d.start}`,
      isMatch: true,
      type: d.type,
      meta,
      content: text.slice(d.start, d.end)
    });

    cursor = d.end;
  });

  // Add trailing text
  if (cursor < text.length) {
    segments.push({
      key: `txt-${cursor}-end`,
      isMatch: false,
      content: text.slice(cursor)
    });
  }

  return (
    <div className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words">
      {segments.map((seg) => {
        if (!seg.isMatch) {
          return <span key={seg.key}>{seg.content}</span>;
        }

        return (
          <mark
            key={seg.key}
            style={{
              backgroundColor: seg.meta.bgLight,
              color: '#ffffff',
              borderBottom: `2px solid ${seg.meta.color}`,
              padding: '2px 5px',
              borderRadius: '4px',
              margin: '0 1px',
              display: 'inline-block'
            }}
            title={`${seg.meta.label}: ${seg.content}`}
            className="highlight-pill font-mono relative transition-all duration-150 cursor-pointer"
          >
            {seg.content}
            <span
              style={{
                backgroundColor: seg.meta.color,
                color: '#0f172a',
                fontSize: '9px',
                fontWeight: 700,
                padding: '1px 4px',
                borderRadius: '3px',
                marginLeft: '5px',
                verticalAlign: 'middle',
                letterSpacing: '0.5px'
              }}
            >
              {seg.meta.tag}
            </span>
          </mark>
        );
      })}
    </div>
  );
}
