import { useState, type FormEvent } from 'react';
import { detectWaitlistType, validateWaitlistEntry } from '../lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

interface WaitlistFormProps {
  ctaLabel: string;
  placeholder: string;
  invalidMessage: string;
  successMessage: string;
}

export function WaitlistForm({
  ctaLabel,
  placeholder,
  invalidMessage,
  successMessage,
}: WaitlistFormProps) {
  const [value, setValue] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const type = detectWaitlistType(value);
    if (type === null) {
      setStatus({ kind: 'error', message: invalidMessage });
      return;
    }
    const result = validateWaitlistEntry({ type, value });
    if (!result.ok) {
      setStatus({ kind: 'error', message: invalidMessage });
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
        setStatus({ kind: 'error', message: invalidMessage });
        return;
      }
      setValue('');
      setStatus({ kind: 'success' });
    } catch {
      setStatus({ kind: 'error', message: invalidMessage });
    }
  }

  return (
    <form className="waitlist" onSubmit={handleSubmit} noValidate>
      <label className="sr-only" htmlFor="waitlist-value">Email ou WhatsApp</label>
      <input
        id="waitlist-value"
        type="text"
        inputMode="text"
        autoComplete="email"
        placeholder={placeholder}
        aria-label="Email ou WhatsApp"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit" disabled={status.kind === 'pending'}>
        {status.kind === 'pending' ? '…' : ctaLabel}
      </button>
      {status.kind === 'error' && <p role="alert">{status.message}</p>}
      {status.kind === 'success' && <p role="status">{successMessage}</p>}
    </form>
  );
}
