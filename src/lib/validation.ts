export type WaitlistType = 'email' | 'whatsapp';

export type WaitlistEntryResult =
  | { ok: true; type: WaitlistType; value: string }
  | { ok: false; error: string };

const EMAIL_ERROR = 'Enter a valid email address';
const WHATSAPP_ERROR = 'Enter a valid WhatsApp number (8-15 digits, optional +)';

export function normalizeEmail(input: string): string | null {
  const value = input.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : null;
}

export function normalizeWhatsApp(input: string): string | null {
  let value = input.trim().replace(/[\s()-]/g, '');
  if (value.startsWith('00')) value = `+${value.slice(2)}`;
  const digits = value.replace(/\D/g, '');
  if (value.replace(/\+/g, '').length !== digits.length) return null;
  if (digits.length < 8 || digits.length > 15) return null;
  return `+${digits}`;
}

export function validateWaitlistEntry(body: unknown): WaitlistEntryResult {
  if (typeof body !== 'object' || body === null) {
    return { ok: false, error: 'Enter an email address or WhatsApp number' };
  }
  const { type, value } = body as { type?: unknown; value?: unknown };
  if (type !== 'email' && type !== 'whatsapp') {
    return { ok: false, error: 'Choose email or WhatsApp' };
  }
  const error = type === 'email' ? EMAIL_ERROR : WHATSAPP_ERROR;
  if (typeof value !== 'string') return { ok: false, error };
  const normalized = type === 'email' ? normalizeEmail(value) : normalizeWhatsApp(value);
  return normalized === null ? { ok: false, error } : { ok: true, type, value: normalized };
}

export function detectWaitlistType(value: string): WaitlistType | null {
  if (normalizeEmail(value) !== null) return 'email';
  if (normalizeWhatsApp(value) !== null) return 'whatsapp';
  return null;
}
