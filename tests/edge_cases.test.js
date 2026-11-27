import { isValidLuhn } from '../src/utils/luhn.js';
import { detectPII, PII_TYPES } from '../src/utils/detection.js';

console.log('🧪 RUNNING RIGOROUS EDGE CASE TESTS...');

// 1. IP validation edge cases
const ipTests = [
  { text: 'Valid IP: 192.168.1.1', expected: true },
  { text: 'Valid IP: 8.8.8.8', expected: true },
  { text: 'Valid IP: 255.255.255.255', expected: true },
  { text: 'Valid IP: 0.0.0.0', expected: true },
  { text: 'Invalid IP octet: 999.999.999.999', expected: false },
  { text: 'Invalid IP octet: 192.168.300.1', expected: false },
  { text: 'Invalid IP octet: 256.0.0.1', expected: false }
];

for (const t of ipTests) {
  const matches = detectPII(t.text).filter(m => m.type === PII_TYPES.IPV4);
  const pass = (matches.length > 0) === t.expected;
  if (!pass) {
    console.error(`❌ FAILED IP test: "${t.text}"`);
    process.exit(1);
  }
}
console.log('✅ IPv4 tests passed (7/7)');

// 2. Credit Card vs Luhn
const cardTests = [
  { text: 'Valid Card: 4111 1111 1111 1111', expected: true },
  { text: 'Valid Card: 4111111111111111', expected: true },
  { text: 'Valid Card: 4242-4242-4242-4242', expected: true },
  { text: 'Invalid Card (fails Luhn): 4111 1111 1111 1112', expected: false },
  { text: 'Random 16 digit non-card: 1234567890123456', expected: false },
  { text: 'All zeros: 0000 0000 0000 0000', expected: false }
];

for (const t of cardTests) {
  const matches = detectPII(t.text).filter(m => m.type === PII_TYPES.CREDIT_CARD);
  const pass = (matches.length > 0) === t.expected;
  if (!pass) {
    console.error(`❌ FAILED Card test: "${t.text}"`);
    process.exit(1);
  }
}
console.log('✅ Credit Card (Luhn) tests passed (6/6)');

// 3. Aadhaar edge cases
const aadhaarTests = [
  { text: 'Valid Aadhaar: 1234 5678 9012', expected: true },
  { text: 'Valid Aadhaar: 9876-5432-1098', expected: true },
  { text: 'Valid Aadhaar continuous: 234567890123', expected: true },
  { text: 'Invalid Aadhaar repeated digits: 1111 1111 1111', expected: false },
  { text: 'Invalid Aadhaar repeated digits: 000000000000', expected: false },
  { text: 'Invalid Aadhaar 11 digits: 1234 5678 901', expected: false }
];

for (const t of aadhaarTests) {
  const matches = detectPII(t.text).filter(m => m.type === PII_TYPES.AADHAAR);
  const pass = (matches.length > 0) === t.expected;
  if (!pass) {
    console.error(`❌ FAILED Aadhaar test: "${t.text}"`);
    process.exit(1);
  }
}
console.log('✅ Aadhaar tests passed (6/6)');

// 4. PAN edge cases
const panTests = [
  { text: 'Valid PAN: ABCDE1234F', expected: true },
  { text: 'Valid PAN lowercase: abcde1234f', expected: true },
  { text: 'Invalid PAN bad char: ABC1E1234F', expected: false },
  { text: 'Invalid PAN short: ABCD1234F', expected: false }
];

for (const t of panTests) {
  const matches = detectPII(t.text).filter(m => m.type === PII_TYPES.PAN);
  const pass = (matches.length > 0) === t.expected;
  if (!pass) {
    console.error(`❌ FAILED PAN test: "${t.text}"`);
    process.exit(1);
  }
}
console.log('✅ PAN tests passed (4/4)');

// 5. Indian Phone edge cases
const phoneTests = [
  { text: 'Valid Phone: 9876543210', expected: true },
  { text: 'Valid Phone +91: +91 9876543210', expected: true },
  { text: 'Valid Phone hyphen: +91-9876543210', expected: true },
  { text: 'Valid Phone 91: 91 9876543210', expected: true },
  { text: 'Invalid Phone short: 98765', expected: false },
  { text: 'Invalid Phone starts with 1: 1876543210', expected: false }
];

for (const t of phoneTests) {
  const matches = detectPII(t.text).filter(m => m.type === PII_TYPES.PHONE);
  const pass = (matches.length > 0) === t.expected;
  if (!pass) {
    console.error(`❌ FAILED Phone test: "${t.text}"`);
    process.exit(1);
  }
}
console.log('✅ Indian Phone tests passed (6/6)');

console.log('🎉 ALL EDGE CASES PASSED PERFECTLY!\n');
