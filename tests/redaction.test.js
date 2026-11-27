import { detectPII } from '../src/utils/detection.js';
import { sanitizeText, REDACTION_MODES } from '../src/utils/redaction.js';
import { SAMPLE_TEXT, SAMPLE_CSV } from '../src/utils/sampleData.js';

console.log('🧪 RUNNING REDACTION & PSEUDONYMIZATION SUITE...');

// 1. Detection on Sample
const detections = detectPII(SAMPLE_TEXT);
if (detections.length !== 16) {
  console.error(`Expected 16 detections, found ${detections.length}`);
  process.exit(1);
}
console.log(`✅ Detection accurate: ${detections.length} entities found.`);

// 2. Mode 1 - Full Mask
const full = sanitizeText(SAMPLE_TEXT, detections, REDACTION_MODES.FULL);
if (!full.sanitizedText.includes('[REDACTED]') || full.sanitizedText.includes('rahul.demo@example.com')) {
  console.error('Full mask failed to redact properly');
  process.exit(1);
}
console.log('✅ Mode 1 (Full Mask) verified: complete [REDACTED] substitution.');

// 3. Mode 2 - Partial Mask
const partial = sanitizeText(SAMPLE_TEXT, detections, REDACTION_MODES.PARTIAL);
if (
  partial.sanitizedText.includes('rahul.demo@example.com') ||
  !partial.sanitizedText.includes('r***o@e***.com') ||
  !partial.sanitizedText.includes('XXXX-XXXX-XXXX-1111')
) {
  console.error('Partial mask failed to preserve format correctly');
  process.exit(1);
}
console.log('✅ Mode 2 (Partial Mask) verified: context preserved safely.');

// 4. Mode 3 - Consistent Pseudonymization
const pseudo = sanitizeText(SAMPLE_TEXT, detections, REDACTION_MODES.PSEUDONYMIZATION);
const user1Matches = pseudo.sanitizedText.match(/USER_01/g) || [];
const phone1Matches = pseudo.sanitizedText.match(/PHONE_01/g) || [];
const card1Matches = pseudo.sanitizedText.match(/CARD_01/g) || [];

if (user1Matches.length !== 2 || phone1Matches.length !== 2 || card1Matches.length !== 2) {
  console.error(`Inconsistent pseudonymization: USER_01=${user1Matches.length}, PHONE_01=${phone1Matches.length}, CARD_01=${card1Matches.length}`);
  process.exit(1);
}
console.log('✅ Mode 3 (Consistent Pseudonymization) verified: repeated entities share identical tokens.');

// 5. CSV Sanitization test
const csvDetections = detectPII(SAMPLE_CSV);
const sanitizedCsv = sanitizeText(SAMPLE_CSV, csvDetections, REDACTION_MODES.FULL);
const lines = sanitizedCsv.sanitizedText.trim().split('\n');
if (lines.length !== 4 || lines[0] !== 'id,name,email,phone,pan,aadhaar,ip_address,card_number,notes') {
  console.error('CSV format or headers altered!');
  process.exit(1);
}
console.log('✅ CSV Sanitization verified: structure and headers intact.');

console.log('🎉 ALL SANITIZATION TESTS PASSED!\n');
