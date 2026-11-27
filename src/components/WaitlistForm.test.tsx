import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { trackEvent } from '@/lib/analytics';
import { WaitlistForm } from './WaitlistForm';

vi.mock('@/lib/analytics', () => ({ trackEvent: vi.fn() }));

const props = {
  invalidMessage: 'Saisis un contact valide.',
  successMessage: 'Tu es sur la liste — on te prévient bientôt.',
};

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  vi.clearAllMocks();
  fetchMock = vi.fn().mockResolvedValue({ ok: true });
  vi.stubGlobal('fetch', fetchMock);
});

describe('WaitlistForm', () => {
  it('defaults to WhatsApp with a country-code field and a phone field', () => {
    render(<WaitlistForm {...props} />);
    expect(screen.getByRole('button', { name: 'WhatsApp' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('textbox', { name: 'Indicatif' })).toHaveValue('+228');
    expect(screen.getByRole('textbox', { name: 'Ton numéro WhatsApp' })).toHaveAttribute('placeholder', '90 00 00 00');
    expect(screen.queryByRole('textbox', { name: 'Ton adresse email' })).not.toBeInTheDocument();
  });

  it('posts a combined and normalised WhatsApp number', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Ton numéro WhatsApp' }), '90 12 34 56');
    await user.click(screen.getByRole('button', { name: 'Je rejoins la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ type: 'whatsapp', value: '+22890123456' }),
      }),
    );
  });

  it('switches to Email and posts a normalised address', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} initialMode="email" />);
    expect(screen.getByRole('button', { name: 'Email' })).toHaveAttribute('aria-pressed', 'true');
    await user.type(screen.getByRole('textbox', { name: 'Ton adresse email' }), 'User@Example.com');
    await user.click(screen.getByRole('button', { name: 'Je rejoins la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        body: JSON.stringify({ type: 'email', value: 'user@example.com' }),
      }),
    );
    expect(trackEvent).toHaveBeenCalledWith('waitlist_signup_success', { method: 'email' });
  });

  it('tracks a mode switch without sending any personal data', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.click(screen.getByRole('button', { name: 'Email' }));
    expect(trackEvent).toHaveBeenCalledWith('waitlist_mode_changed', { mode: 'email' });
  });

  it('shows an error and skips the request for an empty phone number', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.click(screen.getByRole('button', { name: 'Je rejoins la liste' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(props.invalidMessage);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('renders the design heading and fine print only when showHeading is set', () => {
    const { rerender } = render(<WaitlistForm {...props} showHeading />);
    expect(screen.getByRole('heading', { name: 'Rejoins la liste d’attente' })).toBeInTheDocument();
    expect(screen.getByText("Ton contact sert uniquement à t'annoncer le lancement.")).toBeInTheDocument();
    rerender(<WaitlistForm {...props} />);
    expect(screen.queryByRole('heading', { name: 'Rejoins la liste d’attente' })).not.toBeInTheDocument();
  });
});
