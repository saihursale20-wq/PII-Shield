/**
 * Luhn Algorithm Checksum Validator
 * Validates potential credit card numbers.
 * Cleans delimiters (spaces, hyphens), rejects non-numeric/invalid lengths,
 * and ensures random 16-digit strings that fail Luhn are not falsely classified.
 */
export function isValidLuhn(input) {
  if (!input || typeof input !== 'string') return false;
  
  // Strip out spaces and dashes
  const clean = input.replace(/[\s-]/g, '');
  
  // Common payment card numbers are between 13 and 19 digits
  if (!/^\d{13,19}$/.test(clean)) return false;
  
  // Reject numbers that are all zeroes or single-digit repetitions
  if (/^0+$/.test(clean) || /^(\d)\1+$/.test(clean)) return false;
  
  let sum = 0;
  let shouldDouble = false;
  
  for (let i = clean.length - 1; i >= 0; i--) {
    let digit = parseInt(clean.charAt(i), 10);
    
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }
    
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  
  return sum % 10 === 0;
}
