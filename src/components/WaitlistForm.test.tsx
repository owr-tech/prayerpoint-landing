import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WaitlistForm } from './WaitlistForm';

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
  fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
  vi.stubGlobal('fetch', fetchMock);
});

describe('WaitlistForm', () => {
  it('renders the email input by default', () => {
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Join the waitlist' })).toBeEnabled();
  });

  it('switching to WhatsApp validates a phone number before submitting', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    await user.click(screen.getByRole('button', { name: 'WhatsApp' }));
    expect(screen.getByPlaceholderText('+237 612 345 678')).toBeInTheDocument();
    await user.type(screen.getByPlaceholderText('+237 612 345 678'), '123');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Enter a valid WhatsApp number (8-15 digits, optional +)',
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('submitting a valid email shows the success message', async () => {
    const user = userEvent.setup();
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    await user.type(screen.getByPlaceholderText('you@example.com'), 'user@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('status')).toHaveTextContent(
      "You're on the list — we'll be in touch.",
    );
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/waitlist',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ type: 'email', value: 'user@example.com' }),
      }),
    );
  });

  it('shows the server error message when the API rejects the entry', async () => {
    fetchMock.mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'Please try again later.' }),
    });
    const user = userEvent.setup();
    render(<WaitlistForm ctaLabel="Join the waitlist" />);
    await user.type(screen.getByPlaceholderText('you@example.com'), 'user@example.com');
    await user.click(screen.getByRole('button', { name: 'Join the waitlist' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Please try again later.');
  });
});
