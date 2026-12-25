'use client';

import { useState } from 'react';

export function CtaBand() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setError('Enter a valid work email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section id="cta" aria-labelledby="cta-heading" className="py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[10px] border border-border-strong bg-surface p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-xl">
            <h2
              id="cta-heading"
              className="text-2xl font-bold tracking-tight text-fg sm:text-3xl"
            >
              Replace spreadsheet forecasts with live operational telemetry.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Book a 20-minute walkthrough with a solutions engineer or spin up a sandbox
              workspace pre-loaded with sample pipeline events.
            </p>
          </div>

          <div className="mt-8 w-full max-w-md lg:mt-0">
            {submitted ? (
              <div
                role="status"
                className="rounded-md border border-success/40 bg-success/10 px-4 py-3.5 text-sm text-fg"
              >
                <p className="font-semibold text-success">Workspace invite queued</p>
                <p className="mt-1 text-xs text-muted">
                  Check <span className="font-mono text-fg">{email}</span> for sandbox access instructions.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="work-email" className="sr-only">
                  Work email address
                </label>
                <input
                  id="work-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@company.com"
                  className="h-11 flex-1 rounded-md border border-border-strong bg-bg px-3.5 text-sm text-fg placeholder:text-subtle focus:border-accent"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
                >
                  Request sandbox
                </button>
              </form>
            )}
            {error && (
              <p role="alert" className="mt-2 text-xs text-error">
                {error}
              </p>
            )}
            {!submitted && !error && (
              <p className="mt-2.5 text-xs text-subtle">
                No credit card required · Demo submission only (no email sent).
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
