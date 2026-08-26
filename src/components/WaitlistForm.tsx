'use client';

import { FormEvent, useState } from 'react';

type Status = 'idle' | 'loading' | 'sent' | 'error';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email.trim() || status === 'loading') return;

    setStatus('loading');
    setError('');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus('error');
        setError(data.error ?? 'Failed to submit. Please try again.');
        return;
      }

      setStatus('sent');
      setEmail('');
    } catch {
      setStatus('error');
      setError('Failed to submit. Please try again.');
    }
  }

  if (status === 'sent') {
    return (
      <div
        className="animate-fade-up-delay flex w-full max-w-3xl flex-col items-center gap-2 text-center"
        role="status"
        aria-live="polite"
      >
        <p className="font-mono text-sm tracking-[0.08em] text-neon sm:text-base">
          Thank you for submitting we will get back to you.
        </p>
        <p className="font-mono text-xs tracking-[0.12em] text-neon uppercase sm:text-sm">
          UNFUCK YOUR LIFE, 1 GAME AT A TIME.
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-up-delay flex w-full max-w-3xl flex-col items-center gap-3">
      <form onSubmit={handleSubmit} className="w-full">
        <label className="sr-only" htmlFor="email">
          Email
        </label>
        <div className="neon-field-shell">
          <input
            id="email"
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="join as a beta tester"
            value={email}
            disabled={status === 'loading'}
            onChange={(event) => {
              setStatus('idle');
              setError('');
              setEmail(event.target.value);
            }}
            className="neon-field-inline min-w-0 flex-1 font-mono text-sm tracking-wide disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="neon-button-inset animate-glow-pulse shrink-0 whitespace-nowrap font-mono text-xs tracking-wide sm:text-sm disabled:cursor-wait disabled:opacity-60"
          >
            {status === 'loading' ? 'Sending' : 'Design & Gamify Your Life In A Weekend'}
          </button>
        </div>
      </form>
      {error ? (
        <p className="text-center font-mono text-xs tracking-[0.08em] text-red-400 uppercase">
          {error}
        </p>
      ) : null}
    </div>
  );
}
