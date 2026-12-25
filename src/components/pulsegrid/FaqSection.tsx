'use client';

import { useState } from 'react';

const FAQS = [
  {
    q: 'How long does it take to connect Salesforce or HubSpot?',
    a: 'Read-only event ingestion takes under 10 minutes via OAuth. You can replay historical deal transitions immediately in shadow mode before enabling write-back routing rules.',
  },
  {
    q: 'Does Pulsegrid store sensitive customer PII or payment numbers?',
    a: 'No. By default, Pulsegrid ingests structural deal metadata, stage timestamps, and policy attributes. Sensitive fields are hashed client-side or stripped before reaching our event bus.',
  },
  {
    q: 'Can our RevOps team deploy policies without writing code?',
    a: 'Yes. Every rule policy can be authored in our structured visual builder or versioned directly via GitOps using our CLI and declarative policy syntax.',
  },
  {
    q: 'What happens if a downstream webhook or CRM API goes down?',
    a: 'Failed deliveries are isolated inside a durable dead-letter queue with exponential backoff. Once the upstream service recovers, operators can replay affected events in exact order.',
  },
  {
    q: 'Is this template customizable for our own SaaS product?',
    a: 'Yes. This demo showcases the Pulsegrid concept built by Creative Realm Designs. Every section, token, interactive console dataset, and integration can be adapted to your brand.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="border-t border-border-hairline bg-surface/40 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <h2
            id="faq-heading"
            className="text-3xl font-bold tracking-tight text-fg sm:text-4xl"
          >
            Technical & deployment FAQ
          </h2>
          <p className="mt-3 text-base text-muted">
            Direct answers on integration speed, reliability guarantees, and security posture.
          </p>
        </div>

        <div className="mt-10 divide-y divide-border-hairline overflow-hidden rounded-[10px] border border-border-hairline bg-bg">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-btn-${idx}`;

            return (
              <div key={item.q}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-fg transition-colors duration-150 hover:bg-surface sm:px-6 sm:py-5 sm:text-base"
                  >
                    <span>{item.q}</span>
                    <svg
                      viewBox="0 0 20 20"
                      fill="none"
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? 'rotate-45 text-accent' : ''
                      }`}
                    >
                      <path
                        d="M10 4V16M4 10H16"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen ? 'true' : 'false'}
                  className="pg-accordion-content"
                >
                  <div className="pg-accordion-inner">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
