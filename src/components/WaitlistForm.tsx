import { useState, type FormEvent } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Spinner } from '@/components/ui/spinner';
import { trackEvent } from '@/lib/analytics';
import { cn } from '@/lib/utils';
import { detectWaitlistType, validateWaitlistEntry, type WaitlistType } from '../lib/validation';

type Status =
  | { kind: 'idle' }
  | { kind: 'pending' }
  | { kind: 'success' }
  | { kind: 'error'; message: string };

interface WaitlistFormProps {
  initialMode?: WaitlistType;
  showHeading?: boolean;
  invalidMessage: string;
  successMessage: string;
}

function ModeButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <Button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'h-11 flex-1 rounded-full text-[15px] font-semibold',
        active
          ? 'bg-primary text-primary-foreground hover:bg-primary'
          : 'bg-transparent text-muted-foreground hover:bg-transparent',
      )}
    >
      {label}
    </Button>
  );
}

export function WaitlistForm({
  initialMode = 'whatsapp',
  showHeading = false,
  invalidMessage,
  successMessage,
}: WaitlistFormProps) {
  const [mode, setMode] = useState<WaitlistType>(initialMode);
  const [code, setCode] = useState('+228');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = mode === 'email' ? email.trim() : `${code.trim()}${phone.trim()}`;
    const detected = detectWaitlistType(value);
    const result = detected === mode
      ? validateWaitlistEntry({ type: mode, value })
      : { ok: false as const, error: invalidMessage };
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
      setPhone('');
      setEmail('');
      setStatus({ kind: 'success' });
      trackEvent('waitlist_signup_success', { method: result.type });
    } catch {
      setStatus({ kind: 'error', message: invalidMessage });
    }
  }

  return (
    <form className="flex w-full flex-col gap-4" onSubmit={handleSubmit} noValidate>
      {showHeading && (
        <div className="flex flex-col gap-2">
          <h2 className="font-heading text-[26px] font-bold">Rejoins la liste d’attente</h2>
          <p className="text-[15px] text-muted-foreground">Sois prévenu dès que l’application est prête.</p>
        </div>
      )}

      <div className="flex rounded-[26px] bg-muted p-1">
        <ModeButton label="WhatsApp" active={mode === 'whatsapp'} onClick={() => { setMode('whatsapp'); setStatus({ kind: 'idle' }); trackEvent('waitlist_mode_changed', { mode: 'whatsapp' }); }} />
        <ModeButton label="Email" active={mode === 'email'} onClick={() => { setMode('email'); setStatus({ kind: 'idle' }); trackEvent('waitlist_mode_changed', { mode: 'email' }); }} />
      </div>

      {mode === 'whatsapp' ? (
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="waitlist-phone" className="text-[13px] font-semibold text-muted-foreground">
              Ton numéro WhatsApp
            </FieldLabel>
            <span className="flex gap-2.5">
              <Input
                id="waitlist-code"
                aria-label="Indicatif"
                value={code}
                onChange={(event) => setCode(event.target.value)}
                className="h-14 w-24 rounded-2xl bg-muted px-[18px] text-base font-semibold"
              />
              <Input
                id="waitlist-phone"
                type="tel"
                placeholder="90 00 00 00"
                aria-label="Ton numéro WhatsApp"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="h-14 flex-1 rounded-2xl bg-muted px-[18px] text-base"
              />
            </span>
          </Field>
        </FieldGroup>
      ) : (
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="waitlist-email" className="text-[13px] font-semibold text-muted-foreground">
              Ton adresse email
            </FieldLabel>
            <Input
              id="waitlist-email"
              type="email"
              placeholder="prenom@email.com"
              aria-label="Ton adresse email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="h-14 rounded-2xl bg-muted px-[18px] text-base"
            />
          </Field>
        </FieldGroup>
      )}

      <Button
        type="submit"
        className="h-14 rounded-full font-heading text-[17px] font-semibold"
        disabled={status.kind === 'pending'}
      >
        {status.kind === 'pending' && <Spinner data-icon="inline-start" />}
        {status.kind === 'pending' ? '…' : 'Je rejoins la liste'}
      </Button>

      {status.kind === 'error' && <FieldError>{status.message}</FieldError>}
      {status.kind === 'success' && (
        <Alert role="status" className="border-secondary bg-secondary text-secondary-foreground">
          <AlertDescription>{successMessage}</AlertDescription>
        </Alert>
      )}
      {showHeading && (
        <p className="text-[13px] leading-relaxed text-muted-foreground">
          Ton contact sert uniquement à t'annoncer le lancement.
        </p>
      )}
    </form>
  );
}
