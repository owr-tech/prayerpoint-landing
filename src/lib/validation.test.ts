import { describe, expect, it } from 'vitest';
import { detectWaitlistType, normalizeEmail, normalizeWhatsApp, validateWaitlistEntry } from './validation';

describe('normalizeEmail', () => {
  it('trims and lowercases a valid address', () => {
    expect(normalizeEmail('  User@Example.COM ')).toBe('user@example.com');
  });

  it('returns null for a malformed address', () => {
    expect(normalizeEmail('not-an-email')).toBeNull();
  });
});

describe('normalizeWhatsApp', () => {
  it('strips formatting and keeps the country code', () => {
    expect(normalizeWhatsApp('+237 612 345 678')).toBe('+237612345678');
  });

  it('returns null for fewer than 8 digits', () => {
    expect(normalizeWhatsApp('12345')).toBeNull();
  });
});

describe('validateWaitlistEntry', () => {
  it('accepts an email entry', () => {
    expect(validateWaitlistEntry({ type: 'email', value: ' User@Example.com ' })).toEqual({
      ok: true,
      type: 'email',
      value: 'user@example.com',
    });
  });

  it('rejects an unknown type', () => {
    expect(validateWaitlistEntry({ type: 'sms', value: '123' })).toEqual({
      ok: false,
      error: 'Choose email or WhatsApp',
    });
  });
});

describe('detectWaitlistType', () => {
  it('detects an email address', () => {
    expect(detectWaitlistType(' User@Example.COM ')).toBe('email');
  });

  it('detects a formatted WhatsApp number', () => {
    expect(detectWaitlistType('+237 612 345 678')).toBe('whatsapp');
  });

  it('returns null for input that is neither', () => {
    expect(detectWaitlistType('hello world')).toBeNull();
  });
});
