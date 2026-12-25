import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { BentoFeatures } from '@/components/pulsegrid/BentoFeatures';
import { CtaBand } from '@/components/pulsegrid/CtaBand';
import { FaqSection } from '@/components/pulsegrid/FaqSection';
import { HeroConsole } from '@/components/pulsegrid/HeroConsole';
import { LogoStrip } from '@/components/pulsegrid/LogoStrip';
import { MetricsBand } from '@/components/pulsegrid/MetricsBand';
import { PricingSection } from '@/components/pulsegrid/PricingSection';

type IndexPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(_props: IndexPageProps): Promise<Metadata> {
  return {
    title: 'Pulsegrid — Real-Time Revenue Operations & Workflow Intelligence',
    description:
      'Unify CRM events, deal routing, SLA enforcement, and board-grade forecasting on one real-time revenue operations plane.',
  };
}

export default async function Index(props: IndexPageProps) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <>
      {/* Hero Band */}
      <section className="pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-[-0.035em] text-fg sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
              Revenue operations without the lag, drift, or guesswork.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              Pulsegrid turns CRM changes, billing events, and SLA policies into a single
              real-time execution plane—so every deal routes cleanly and every forecast holds
              under boardroom scrutiny.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#pricing"
                className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-5 text-sm font-semibold text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
              >
                Start free workspace
              </a>
              <a
                href="#cta"
                className="inline-flex h-11 items-center justify-center rounded-md border border-border-strong bg-surface px-5 text-sm font-medium text-fg transition-colors duration-150 hover:border-accent hover:text-accent"
              >
                Book a live walkthrough
              </a>
            </div>
            <p className="mt-4 font-mono text-xs text-subtle">
              OAuth setup in &lt; 10 min · SOC 2 Type II ready · Unlimited team seats
            </p>
          </div>

          <div className="mt-12 lg:mt-14">
            <HeroConsole />
          </div>
        </div>
      </section>

      <LogoStrip />
      <BentoFeatures />
      <MetricsBand />
      <PricingSection />
      <FaqSection />
      <CtaBand />
    </>
  );
}
