/**
 * Checks for a standard valid email syntax
 */
export function isValidEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

/**
 * Checks for a standard 10-digit Indian mobile number
 * Strips whitespace, hyphens, and optional +91 or 0 prefix
 */
export function isValidIndianMobile(mobile: string): boolean {
  const cleaned = mobile.replace(/[\s\-+]/g, '').replace(/^91/, '').replace(/^0/, '');
  return /^[6-9]\d{9}$/.test(cleaned);
}

/**
 * Formats mobile number to +91 XXXXX XXXXX
 */
export function formatIndianMobile(raw: string): string {
  const cleaned = raw.replace(/\D/g, '').replace(/^91/, '').replace(/^0/, '');
  if (cleaned.length === 10) {
    return `+91 ${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return raw;
}
