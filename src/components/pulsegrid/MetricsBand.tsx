const METRICS = [
  {
    value: '41ms',
    label: 'Median event routing latency',
    detail: 'Across CRM webhooks, enrichment APIs, and Slack escalations.',
  },
  {
    value: '99.98%',
    label: 'Pipeline sync uptime SLA',
    detail: 'Zero silent drops with automatic dead-letter queue replay.',
  },
  {
    value: '3.4×',
    label: 'Faster deal-desk turnaround',
    detail: 'Measured across Series B–D teams after 30 days live.',
  },
  {
    value: '18 hrs',
    label: 'Saved per RevOps lead weekly',
    detail: 'Replaces brittle spreadsheet rollups and manual CRM audits.',
  },
];

export function MetricsBand() {
  return (
    <section
      id="metrics"
      aria-labelledby="metrics-heading"
      className="border-y border-border-hairline bg-surface/50 py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="metrics-heading"
            className="text-3xl font-bold tracking-tight text-fg sm:text-4xl"
          >
            Built for teams that measure revenue in milliseconds, not Fridays.
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[10px] border border-border-hairline bg-border-hairline sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <div key={metric.label} className="bg-bg p-6">
              <p className="font-mono text-3xl font-semibold tracking-tight text-accent tabular-nums sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-fg">{metric.label}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
