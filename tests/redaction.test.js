import { detectPII, PII_TYPES } from '../src/utils/detection.js';
import { sanitizeText, REDACTION_MODES } from '../src/utils/redaction.js';
import { SAMPLE_TEXT, SAMPLE_CSV, SAMPLE_HR_RESUME, SAMPLE_LUHN_EDGE } from '../src/utils/sampleData.js';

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

// 6. All-category pseudonymization (repeated + distinct + no mapping leak)
const pseudoDoc = [
  'E1: a@test.com E2: b@test.com E1_again: a@test.com',
  'P1: +91 9876543210 P2: 9823456780 P1_again: 9876543210',
  'PAN1: ABCDE1234F PAN2: FGHIJ5678K PAN1_again: abcde1234f',
  'AAD1: 1234 5678 9012 AAD2: 9876 5432 1098 AAD1_again: 123456789012',
  'CARD1: 4111111111111111 CARD2: 4242-4242-4242-4242 CARD1_again: 4111 1111 1111 1111',
  'IP1: 192.168.1.10 IP2: 10.0.0.1 IP1_again: 192.168.1.10'
].join('\n');

const pseudoDetections = detectPII(pseudoDoc);
const pseudoOut = sanitizeText(pseudoDoc, pseudoDetections, REDACTION_MODES.PSEUDONYMIZATION, new Map());

const expectedSubstrings = [
  'E1: USER_01 E2: USER_02 E1_again: USER_01',
  'P1: PHONE_01 P2: PHONE_02 P1_again: PHONE_01',
  'PAN1: PAN_01 PAN2: PAN_02 PAN1_again: PAN_01',
  'AAD1: AADHAAR_01 AAD2: AADHAAR_02 AAD1_again: AADHAAR_01',
  'CARD1: CARD_01 CARD2: CARD_02 CARD1_again: CARD_01',
  'IP1: IP_01 IP2: IP_02 IP1_again: IP_01'
];

for (const expectedLine of expectedSubstrings) {
  if (!pseudoOut.sanitizedText.includes(expectedLine)) {
    console.error(`❌ FAILED Pseudonymization line: expected "${expectedLine}" in:\n${pseudoOut.sanitizedText}`);
    process.exit(1);
  }
}

// Verify no raw PII leaked in sanitizedText
const rawSecrets = ['a@test.com', 'b@test.com', '9876543210', 'ABCDE1234F', '1234 5678 9012', '4111111111111111', '192.168.1.10'];
for (const secret of rawSecrets) {
  if (pseudoOut.sanitizedText.includes(secret)) {
    console.error(`❌ FAILED Leak check: found raw secret "${secret}" in output`);
    process.exit(1);
  }
}
console.log('✅ All 6 categories consistent pseudonymization & zero-leak verified.');

// 7. Empty input & mode switching verification
const emptyDetections = detectPII('');
const emptyOut = sanitizeText('', emptyDetections, REDACTION_MODES.FULL);
if (emptyDetections.length !== 0 || emptyOut.sanitizedText !== '') {
  console.error('❌ FAILED Empty input handling');
  process.exit(1);
}
console.log('✅ Empty input handling verified.');

// 8. Category filtering & custom full-mask token
const filteredDetections = detectPII(SAMPLE_TEXT, [PII_TYPES.EMAIL]);
if (filteredDetections.length !== 3 || filteredDetections.some(d => d.type !== PII_TYPES.EMAIL)) {
  console.error('❌ FAILED Category filtering test');
  process.exit(1);
}
const customMaskOut = sanitizeText(SAMPLE_TEXT, filteredDetections, REDACTION_MODES.FULL, null, '[CONFIDENTIAL]');
if (!customMaskOut.sanitizedText.includes('[CONFIDENTIAL]') || customMaskOut.sanitizedText.includes('[REDACTED]')) {
  console.error('❌ FAILED Custom mask token test');
  process.exit(1);
}
console.log('✅ Category rule filtering & custom full-mask token verified.');

// 9. New sample presets (HR Resume & Luhn Edge-Case Test)
const luhnEdgeDetections = detectPII(SAMPLE_LUHN_EDGE);
const luhnCards = luhnEdgeDetections.filter(d => d.type === PII_TYPES.CREDIT_CARD);
const luhnIps = luhnEdgeDetections.filter(d => d.type === PII_TYPES.IPV4);
const luhnAadhaar = luhnEdgeDetections.filter(d => d.type === PII_TYPES.AADHAAR);
if (luhnCards.length !== 1 || luhnCards[0].value !== '4111111111111111' || luhnIps.length !== 1 || luhnIps[0].value !== '192.168.1.50' || luhnAadhaar.length !== 1) {
  console.error('❌ FAILED Luhn edge-case preset verification:', luhnEdgeDetections);
  process.exit(1);
}
const hrDetections = detectPII(SAMPLE_HR_RESUME);
if (hrDetections.length < 7) {
  console.error('❌ FAILED HR Resume preset detection');
  process.exit(1);
}
console.log('✅ Expanded sample presets (HR Resume & Luhn Edge-Case Test) verified.');

console.log('🎉 ALL SANITIZATION TESTS PASSED!\n');
