import { isValidLuhn } from './luhn.js';

export const PII_TYPES = {
  EMAIL: 'EMAIL',
  PHONE: 'PHONE',
  IPV4: 'IPV4',
  PAN: 'PAN',
  AADHAAR: 'AADHAAR',
  CREDIT_CARD: 'CREDIT_CARD'
};

export const PII_META = {
  EMAIL: {
    label: 'Email Address',
    color: '#3b82f6', // blue
    bgLight: 'rgba(59, 130, 246, 0.15)',
    border: 'rgba(59, 130, 246, 0.4)',
    tag: 'EMAIL'
  },
  PHONE: {
    label: 'Indian Phone',
    color: '#f97316', // orange
    bgLight: 'rgba(249, 115, 22, 0.15)',
    border: 'rgba(249, 115, 22, 0.4)',
    tag: 'PHONE'
  },
  IPV4: {
    label: 'IPv4 Address',
    color: '#a855f7', // purple
    bgLight: 'rgba(168, 85, 247, 0.15)',
    border: 'rgba(168, 85, 247, 0.4)',
    tag: 'IPV4'
  },
  PAN: {
    label: 'Indian PAN',
    color: '#ec4899', // pink
    bgLight: 'rgba(236, 72, 153, 0.15)',
    border: 'rgba(236, 72, 153, 0.4)',
    tag: 'PAN'
  },
  AADHAAR: {
    label: 'Indian Aadhaar',
    color: '#eab308', // yellow
    bgLight: 'rgba(234, 179, 8, 0.15)',
    border: 'rgba(234, 179, 8, 0.4)',
    tag: 'AADHAAR'
  },
  CREDIT_CARD: {
    label: 'Credit Card',
    color: '#ef4444', // red
    bgLight: 'rgba(239, 68, 68, 0.15)',
    border: 'rgba(239, 68, 68, 0.4)',
    tag: 'CARD'
  }
};

/**
 * Validates Aadhaar format
 * 12 digits, formatted or continuous. Reject obvious invalid patterns such as identical repeat digits.
 */
function isValidAadhaar(raw) {
  const digits = raw.replace(/[\s-]/g, '');
  if (!/^\d{12}$/.test(digits)) return false;
  // Reject identical repeat digits like 000000000000, 111111111111, 222222222222
  if (/^(\d)\1{11}$/.test(digits)) return false;
  return true;
}

/**
 * Validates IPv4 address string (each octet strictly 0-255)
 */
function isValidIPv4(ip) {
  const parts = ip.split('.');
  if (parts.length !== 4) return false;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return false;
    const num = parseInt(part, 10);
    if (num < 0 || num > 255) return false;
    // Reject leading zeroes if multi-digit, e.g. 01.02.03.04
    if (part.length > 1 && part.startsWith('0')) return false;
  }
  return true;
}

/**
 * Scans text and detects all PII entities with precise offsets, validation, and collision resolution.
 * @param {string} text
 * @param {string[]|Set<string>|null} enabledTypes Optional subset of PII_TYPES to detect.
 */
export function detectPII(text, enabledTypes = null) {
  if (!text || typeof text !== 'string') return [];

  const activeSet = enabledTypes
    ? (enabledTypes instanceof Set ? enabledTypes : new Set(enabledTypes))
    : null;
  const isEnabled = (type) => !activeSet || activeSet.has(type);

  const rawMatches = [];

  // Helper to ensure token boundaries
  const isBoundary = (idx, len) => {
    const prev = idx > 0 ? text[idx - 1] : ' ';
    const next = idx + len < text.length ? text[idx + len] : ' ';
    return !/[a-zA-Z0-9]/.test(prev) && !/[a-zA-Z0-9]/.test(next);
  };

  // 1. Credit Card detection (13-19 digits, with spaces/hyphens or continuous, Luhn validated)
  let match;
  if (isEnabled(PII_TYPES.CREDIT_CARD)) {
    const cardRegex = /(?:\d[ -]?){13,19}\d/g;
    while ((match = cardRegex.exec(text)) !== null) {
      const val = match[0];
      const cleanDigits = val.replace(/[\s-]/g, '');
      if (cleanDigits.length >= 13 && cleanDigits.length <= 19) {
        if (isBoundary(match.index, val.length) && isValidLuhn(val)) {
          rawMatches.push({
            type: PII_TYPES.CREDIT_CARD,
            value: val,
            start: match.index,
            end: match.index + val.length,
            priority: 100
          });
        }
      }
    }
  }

  // 2. Indian Aadhaar detection
  // Standard format: 4-4-4 digits e.g. 1234 5678 9012 or 1234-5678-9012 or 12 continuous digits
  if (isEnabled(PII_TYPES.AADHAAR)) {
    const aadhaarRegex = /\b\d{4}[\s-]\d{4}[\s-]\d{4}\b|\b\d{12}\b/g;
    while ((match = aadhaarRegex.exec(text)) !== null) {
      const val = match[0];
      if (isBoundary(match.index, val.length) && isValidAadhaar(val)) {
        rawMatches.push({
          type: PII_TYPES.AADHAAR,
          value: val,
          start: match.index,
          end: match.index + val.length,
          priority: 85
        });
      }
    }
  }

  // 3. Indian PAN detection
  // 5 uppercase letters, 4 digits, 1 uppercase letter
  if (isEnabled(PII_TYPES.PAN)) {
    const panRegex = /\b[A-Za-z]{5}[0-9]{4}[A-Za-z]{1}\b/g;
    while ((match = panRegex.exec(text)) !== null) {
      const val = match[0];
      if (isBoundary(match.index, val.length)) {
        rawMatches.push({
          type: PII_TYPES.PAN,
          value: val,
          start: match.index,
          end: match.index + val.length,
          priority: 75
        });
      }
    }
  }

  // 4. Email addresses
  if (isEnabled(PII_TYPES.EMAIL)) {
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    while ((match = emailRegex.exec(text)) !== null) {
      const val = match[0];
      rawMatches.push({
        type: PII_TYPES.EMAIL,
        value: val,
        start: match.index,
        end: match.index + val.length,
        priority: 110
      });
    }
  }

  // 5. IPv4 addresses
  if (isEnabled(PII_TYPES.IPV4)) {
    const ipRegex = /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/g;
    while ((match = ipRegex.exec(text)) !== null) {
      const val = match[0];
      if (isBoundary(match.index, val.length) && isValidIPv4(val)) {
        rawMatches.push({
          type: PII_TYPES.IPV4,
          value: val,
          start: match.index,
          end: match.index + val.length,
          priority: 60
        });
      }
    }
  }

  // 6. Indian Phone Numbers
  // Format: 10 digits starting with 6,7,8,9, optionally prefixed by +91, 91, or 0
  if (isEnabled(PII_TYPES.PHONE)) {
    const phoneRegex = /(?:\+91[\s-]?|91[\s-]|0)?[6-9]\d{4}[\s-]?\d{5}\b|(?:\+91[\s-]?|91[\s-]|0)?[6-9]\d{9}\b/g;
    while ((match = phoneRegex.exec(text)) !== null) {
      const val = match[0];
      if (isBoundary(match.index, val.length)) {
        rawMatches.push({
          type: PII_TYPES.PHONE,
          value: val,
          start: match.index,
          end: match.index + val.length,
          priority: 50
        });
      }
    }
  }

  // Sort matches by priority descending, then length descending, then start position ascending
  rawMatches.sort((a, b) => {
    if (b.priority !== a.priority) return b.priority - a.priority;
    const lenDiff = (b.end - b.start) - (a.end - a.start);
    if (lenDiff !== 0) return lenDiff;
    return a.start - b.start;
  });

  // Resolve overlapping matches: accept highest-priority non-overlapping intervals
  const resolved = [];
  for (const m of rawMatches) {
    const overlaps = resolved.some((r) => m.start < r.end && m.end > r.start);
    if (!overlaps) {
      resolved.push({
        type: m.type,
        value: m.value,
        start: m.start,
        end: m.end
      });
    }
  }

  // Sort resolved detections by start position ascending for sequential sanitization/highlighting
  resolved.sort((a, b) => a.start - b.start);

  return resolved;
}
