export function shareUrl(code: string, origin: string): string {
  return `${origin.replace(/\/$/, "")}/r/${code}`;
}

export function isValidEmail(input: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.trim());
}

export function normalizeEmail(input: string): string {
  return input.trim().toLowerCase();
}
