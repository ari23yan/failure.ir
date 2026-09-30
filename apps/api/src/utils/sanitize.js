/**
 * Sanitize user input to prevent XSS.
 * Strips HTML tags and trims whitespace.
 */
export function sanitizeText(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/[<>]/g, '')
    .trim();
}

/**
 * Sanitize an array of strings.
 */
export function sanitizeArray(arr) {
  if (!Array.isArray(arr)) return [];
  return arr.map(sanitizeText).filter(Boolean);
}
