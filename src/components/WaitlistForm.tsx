import { useState, type FormEvent } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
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
    <form className="mx-auto flex w-full max-w-xl flex-col gap-3" onSubmit={handleSubmit} noValidate>
      <FieldGroup>
        <Field data-invalid={status.kind === 'error'}>
          <FieldLabel htmlFor="waitlist-value" className="sr-only">Email ou WhatsApp</FieldLabel>
          <Input
            id="waitlist-value"
            type="text"
            inputMode="text"
            autoComplete="email"
            placeholder={placeholder}
            aria-label="Email ou WhatsApp"
            aria-invalid={status.kind === 'error'}
            className="h-12 rounded-full border-primary-foreground/30 bg-white px-5 text-base text-foreground placeholder:text-muted-foreground"
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
          {status.kind === 'error' && <FieldError>{status.message}</FieldError>}
        </Field>
      </FieldGroup>
      <Button
        type="submit"
        variant="secondary"
        size="lg"
        className="h-12 rounded-full px-8 text-base font-semibold"
        disabled={status.kind === 'pending'}
      >
        {status.kind === 'pending' && <Spinner data-icon="inline-start" />}
        {status.kind === 'pending' ? '…' : ctaLabel}
      </Button>
      {status.kind === 'success' && (
        <Alert role="status" className="border-secondary bg-secondary text-secondary-foreground">
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}
    </form>
  );
}
