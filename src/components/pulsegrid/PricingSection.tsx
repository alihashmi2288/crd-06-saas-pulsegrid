'use client';

import { useState } from 'react';

type BillingCycle = 'annual' | 'monthly';

type Plan = {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  cta: string;
  featured: boolean;
  features: string[];
};

const PLANS: Plan[] = [
  {
    id: 'growth',
    name: 'Growth',
    description: 'For Series A revenue teams consolidating CRM routing and SLA alerts.',
    monthlyPrice: 290,
    annualPrice: 240,
    cta: 'Start free trial',
    featured: false,
    features: [
      'Up to 100k workflow events / month',
      'Salesforce or HubSpot real-time sync',
      'Slack & email SLA escalations',
      '30-day replayable audit log',
    ],
  },
  {
    id: 'scale',
    name: 'Scale',
    description: 'For multi-pod GTM orgs running deterministic forecasting and deal desks.',
    monthlyPrice: 790,
    annualPrice: 640,
    cta: 'Start 14-day pilot',
    featured: true,
    features: [
      'Up to 1M workflow events / month',
      'Multi-region routing & quota guards',
      'Snowflake & BigQuery bi-directional sync',
      '1-year immutable audit history',
      'Priority engineering support (< 1h)',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'For global organizations with custom data residency and SOC 2 workflows.',
    monthlyPrice: null,
    annualPrice: null,
    cta: 'Talk to sales',
    featured: false,
    features: [
      'Unlimited events & custom rate limits',
      'Single-tenant VPC deployment option',
      'SAML SSO, SCIM & fine-grained RBAC',
      'Dedicated RevOps solutions architect',
    ],
  },
];

export function PricingSection() {
  const [cycle, setCycle] = useState<BillingCycle>('annual');

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <h2
              id="pricing-heading"
              className="text-3xl font-bold tracking-tight text-fg sm:text-4xl"
            >
              Predictable pricing tied to volume, not seat taxes.
            </h2>
            <p className="mt-3 text-base text-muted">
              Invite your entire sales, finance, and operations team without per-user penalties.
            </p>
          </div>

          {/* Billing Toggle */}
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center rounded-full border border-border-hairline bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setCycle('monthly')}
              aria-pressed={cycle === 'monthly'}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                cycle === 'monthly'
                  ? 'bg-surface-elevated text-fg'
                  : 'text-muted hover:text-fg'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setCycle('annual')}
              aria-pressed={cycle === 'annual'}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-150 ${
                cycle === 'annual'
                  ? 'bg-accent text-accent-fg'
                  : 'text-muted hover:text-fg'
              }`}
            >
              <span>Annual</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                  cycle === 'annual'
                    ? 'bg-accent-fg/15 text-accent-fg'
                    : 'bg-surface-elevated text-accent'
                }`}
              >
                -18%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {PLANS.map((plan) => {
            const price =
              cycle === 'annual' ? plan.annualPrice : plan.monthlyPrice;

            return (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-[10px] border p-6 sm:p-7 ${
                  plan.featured
                    ? 'border-accent bg-surface-elevated'
                    : 'border-border-hairline bg-surface'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-fg">{plan.name}</h3>
                    {plan.featured && (
                      <span className="rounded-[5px] border border-accent/40 bg-accent/15 px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
                        Most selected
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-y border-border-hairline py-5">
                    {price !== null ? (
                      <>
                        <span className="font-mono text-4xl font-semibold tracking-tight text-fg tabular-nums">
                          ${price}
                        </span>
                        <span className="text-sm text-muted">
                          /mo{cycle === 'annual' ? ', billed yearly' : ''}
                        </span>
                      </>
                    ) : (
                      <span className="font-mono text-3xl font-semibold tracking-tight text-fg">
                        Custom
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-fg">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        >
                          <path
                            d="M3.5 8.5L6.5 11.5L12.5 4.5"
                            stroke="currentColor"
                            strokeWidth="1.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#cta"
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-md text-sm font-semibold transition-colors duration-150 ${
                    plan.featured
                      ? 'bg-accent text-accent-fg hover:bg-accent-hover'
                      : 'border border-border-strong bg-bg text-fg hover:border-accent hover:text-accent'
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
