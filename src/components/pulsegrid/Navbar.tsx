'use client';

import { useState } from 'react';

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Metrics', href: '#metrics' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export function PulsegridLogo({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 13H9.2L11 8.5L13.4 15.5L15.1 11.5H17.5"
        stroke="var(--pg-accent)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border-hairline bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 text-fg transition-opacity duration-150 hover:opacity-90"
        >
          <PulsegridLogo className="h-6 w-6 text-fg" />
          <span className="text-[15px] font-semibold tracking-tight">Pulsegrid</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors duration-150 hover:text-fg"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#cta"
            className="inline-flex h-9 items-center justify-center rounded-md px-3.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-fg"
          >
            Book walkthrough
          </a>
          <a
            href="#pricing"
            className="inline-flex h-9 items-center justify-center rounded-md bg-accent px-4 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
          >
            Start free
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-hairline bg-surface text-fg transition-colors duration-150 hover:border-border-strong md:hidden"
        >
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="h-5 w-5"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M3 6H17M3 10H17M3 14H17"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border-hairline bg-surface px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors duration-150 hover:bg-surface-elevated hover:text-fg"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-border-hairline pt-3">
              <a
                href="#cta"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-md border border-border-strong bg-surface-elevated text-sm font-medium text-fg"
              >
                Book walkthrough
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-md bg-accent text-sm font-semibold text-accent-fg"
              >
                Start free
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
