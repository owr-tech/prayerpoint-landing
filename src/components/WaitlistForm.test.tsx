import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WaitlistForm } from './WaitlistForm';

const props = {
  ctaLabel: 'Rejoindre la liste',
  placeholder: 'ton email ou ton numéro WhatsApp',
  invalidMessage: 'Saisis un email ou un numéro WhatsApp valide.',
  successMessage: 'Tu es sur la liste — on te prévient bientôt.',
};

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
  vi.stubGlobal('fetch', fetchMock);
});

describe('WaitlistForm', () => {
  it('renders a single dual-purpose field and no mode buttons', () => {
    render(<WaitlistForm {...props} />);
    expect(screen.getByRole('textbox', { name: 'Email ou WhatsApp' })).toHaveAttribute(
      'placeholder',
      'ton email ou ton numéro WhatsApp',
    );
    expect(screen.queryByRole('button', { name: 'WhatsApp' })).not.toBeInTheDocument();
  });

  it('shows the French error and skips the request for invalid input', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Email ou WhatsApp' }), 'hello world');
    await user.click(screen.getByRole('button', { name: 'Rejoindre la liste' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(props.invalidMessage);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('posts a detected email and shows the success message', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Email ou WhatsApp' }), 'User@Example.com');
    await user.click(screen.getByRole('button', { name: 'Rejoindre la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ type: 'email', value: 'user@example.com' }),
      }),
    );
  });

  it('posts a detected WhatsApp number', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm {...props} />);
    await user.type(screen.getByRole('textbox', { name: 'Email ou WhatsApp' }), '+237 612 345 678');
    await user.click(screen.getByRole('button', { name: 'Rejoindre la liste' }));
    expect(await screen.findByRole('status')).toHaveTextContent(props.successMessage);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        body: JSON.stringify({ type: 'whatsapp', value: '+237612345678' }),
      }),
    );
  });
});
