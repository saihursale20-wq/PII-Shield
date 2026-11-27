import { PII_TYPES } from './detection.js';

export const REDACTION_MODES = {
  FULL: 'FULL',
  PARTIAL: 'PARTIAL',
  PSEUDONYMIZATION: 'PSEUDONYMIZATION'
};

/**
 * Generate partial mask for an entity based on its category
 */
export function generatePartialMask(type, value) {
  if (!value) return '';

  switch (type) {
    case PII_TYPES.EMAIL: {
      const parts = value.split('@');
      if (parts.length === 2) {
        const [username, domain] = parts;
        const maskedUser = username.length > 2 
          ? `${username[0]}***${username[username.length - 1]}`
          : `${username[0]}***`;
        const domainParts = domain.split('.');
        const domainExt = domainParts.length > 1 ? '.' + domainParts.slice(1).join('.') : '';
        const domainName = domainParts[0];
        const maskedDomain = domainName.length > 1 ? `${domainName[0]}***` : domainName;
        return `${maskedUser}@${maskedDomain}${domainExt}`;
      }
      return `${value[0]}***@***.com`;
    }

    case PII_TYPES.PHONE: {
      const cleanDigits = value.replace(/\D/g, '');
      const lastFour = cleanDigits.slice(-4);
      return `******${lastFour}`;
    }

    case PII_TYPES.AADHAAR: {
      const cleanDigits = value.replace(/\D/g, '');
      const lastFour = cleanDigits.slice(-4);
      return `XXXX-XXXX-${lastFour}`;
    }

    case PII_TYPES.PAN: {
      const clean = value.trim();
      if (clean.length === 10) {
        return `XXXXX${clean.slice(5, 9)}X`;
      }
      return 'XXXXX1234X';
    }

    case PII_TYPES.CREDIT_CARD: {
      const cleanDigits = value.replace(/\D/g, '');
      const lastFour = cleanDigits.slice(-4);
      return `XXXX-XXXX-XXXX-${lastFour}`;
    }

    case PII_TYPES.IPV4: {
      const octets = value.split('.');
      if (octets.length === 4) {
        return `${octets[0]}.${octets[1]}.XXX.XXX`;
      }
      return '192.168.XXX.XXX';
    }

    default:
      return '[MASKED]';
  }
}

/**
 * Normalizes an entity value for session lookup
 */
function normalizeEntityKey(type, value) {
  switch (type) {
    case PII_TYPES.EMAIL:
      return value.trim().toLowerCase();
    case PII_TYPES.PAN:
      return value.trim().toUpperCase();
    case PII_TYPES.PHONE:
      return value.replace(/\D/g, '').slice(-10);
    case PII_TYPES.AADHAAR:
    case PII_TYPES.CREDIT_CARD:
      return value.replace(/\D/g, '');
    case PII_TYPES.IPV4:
      return value.trim();
    default:
      return value.trim();
  }
}

/**
 * Category prefix tag for pseudonymization
 */
function getPseudoPrefix(type) {
  switch (type) {
    case PII_TYPES.EMAIL: return 'USER';
    case PII_TYPES.PHONE: return 'PHONE';
    case PII_TYPES.PAN: return 'PAN';
    case PII_TYPES.AADHAAR: return 'AADHAAR';
    case PII_TYPES.CREDIT_CARD: return 'CARD';
    case PII_TYPES.IPV4: return 'IP';
    default: return 'ENTITY';
  }
}

/**
 * Sanitizes original text given resolved detection matches and selected mode.
 * In PSEUDONYMIZATION mode, maintains consistent mappings across repeated occurrences.
 */
export function sanitizeText(text, detections, mode, sessionMap = null, customMaskToken = '[REDACTED]') {
  if (!text) return { sanitizedText: '', map: sessionMap || new Map() };
  if (!detections || detections.length === 0) return { sanitizedText: text, map: sessionMap || new Map() };

  const fullMaskReplacement = (customMaskToken && customMaskToken.trim()) ? customMaskToken.trim() : '[REDACTED]';

  const currentMap = sessionMap || new Map();
  const counters = {
    USER: 0,
    PHONE: 0,
    PAN: 0,
    AADHAAR: 0,
    CARD: 0,
    IP: 0,
    ENTITY: 0
  };

  // Recalculate counters from existing map if present
  for (const [key, id] of currentMap.entries()) {
    const match = id.match(/^([A-Z]+)_(\d+)$/);
    if (match) {
      const prefix = match[1];
      const num = parseInt(match[2], 10);
      if (counters[prefix] !== undefined && num > counters[prefix]) {
        counters[prefix] = num;
      }
    }
  }

  let result = '';
  let cursor = 0;

  for (const d of detections) {
    // Append untainted text before this match
    result += text.slice(cursor, d.start);

    let replacement = '';
    if (mode === REDACTION_MODES.FULL) {
      replacement = fullMaskReplacement;
    } else if (mode === REDACTION_MODES.PARTIAL) {
      replacement = generatePartialMask(d.type, d.value);
    } else if (mode === REDACTION_MODES.PSEUDONYMIZATION) {
      const normKey = `${d.type}:${normalizeEntityKey(d.type, d.value)}`;
      if (currentMap.has(normKey)) {
        replacement = currentMap.get(normKey);
      } else {
        const prefix = getPseudoPrefix(d.type);
        counters[prefix] = (counters[prefix] || 0) + 1;
        const numStr = String(counters[prefix]).padStart(2, '0');
        replacement = `${prefix}_${numStr}`;
        currentMap.set(normKey, replacement);
      }
    } else {
      replacement = '[REDACTED]';
    }

    result += replacement;
    cursor = d.end;
  }

  // Append remaining text
  result += text.slice(cursor);

  return {
    sanitizedText: result,
    map: currentMap
  };
}
