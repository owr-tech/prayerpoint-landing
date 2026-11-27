import { useState, type FormEvent } from 'react';
import { validateWaitlistEntry, type WaitlistType } from '../lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

export function WaitlistForm({ ctaLabel }: { ctaLabel: string }) {
  const [type, setType] = useState<WaitlistType>('email');
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateWaitlistEntry({ type, value });
    if (!result.ok) {
      setStatus({ kind: 'error', message: result.error });
      return;
    }
    setStatus({ kind: 'pending' });
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ type: result.type, value: result.value }),
      });
      if (!response.ok) {
        const payload = (await response.json().catch(() => ({}))) as { error?: string };
        setStatus({ kind: 'error', message: payload.error ?? 'Please try again later.' });
        return;
      }
      setValue('');
      setStatus({ kind: 'success' });
    } catch {
      setStatus({ kind: 'error', message: 'Something went wrong. Please try again.' });
    }
  }

  function switchMode(next: WaitlistType) {
    setType(next);
    setValue('');
    setStatus({ kind: 'idle' });
  }

  return (
    <form className="waitlist" onSubmit={handleSubmit} noValidate>
      <div className="mode-switch" role="group" aria-label="Contact method">
        <button type="button" aria-pressed={type === 'email'} onClick={() => switchMode('email')}>
          Email
        </button>
        <button type="button" aria-pressed={type === 'whatsapp'} onClick={() => switchMode('whatsapp')}>
          WhatsApp
        </button>
      </div>
      <label className="sr-only" htmlFor="waitlist-value">
        {type === 'email' ? 'Email address' : 'WhatsApp number'}
      </label>
      <input
        id="waitlist-value"
        type={type === 'email' ? 'email' : 'tel'}
        inputMode={type === 'email' ? 'email' : 'tel'}
        placeholder={type === 'email' ? 'you@example.com' : '+237 612 345 678'}
        aria-label={type === 'email' ? 'Email address' : 'WhatsApp number'}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" disabled={status.kind === 'pending'}>
        {status.kind === 'pending' ? 'Joining…' : ctaLabel}
      </button>
      {status.kind === 'error' && <p role="alert">{status.message}</p>}
      {status.kind === 'success' && <p role="status">You're on the list — we'll be in touch.</p>}
    </form>
  );
}
