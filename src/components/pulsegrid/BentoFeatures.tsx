const RULE_LINES = [
  { num: '01', text: "when event.type == 'deal.stage_changed'", tone: 'text-fg' },
  { num: '02', text: '  and deal.arr >= 75000', tone: 'text-accent' },
  { num: '03', text: "  and deal.stage == 'security_review'", tone: 'text-fg' },
  { num: '04', text: 'then route.queue("enterprise-se")', tone: 'text-success' },
  { num: '05', text: '  and sla.enforce(minutes: 45)', tone: 'text-warning' },
  { num: '06', text: '  and notify.slack("#revops-escalations")', tone: 'text-muted' },
];

const STAGE_BARS = [
  { stage: 'Discovery', days: '4.2d', pct: 34 },
  { stage: 'Technical Eval', days: '9.8d', pct: 78 },
  { stage: 'Security Review', days: '6.1d', pct: 49 },
  { stage: 'Procurement', days: '4.5d', pct: 36 },
];

const AUDIT_LOGS = [
  { time: '14:22:09', actor: 'policy:sla-guard', action: 'Reassigned #DL-8841 to EMEA Pod B', tag: 'Auto' },
  { time: '14:21:54', actor: 'm.chen@pulsegrid', action: 'Approved 18% multi-year discount', tag: 'Human' },
  { time: '14:21:41', actor: 'sync:snowflake', action: 'Updated Q4 commit snapshot (412 rows)', tag: 'System' },
];

export function BentoFeatures() {
  return (
    <section id="platform" aria-labelledby="platform-heading" className="py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="platform-heading"
            className="text-3xl font-bold tracking-tight text-fg sm:text-4xl"
          >
            Every revenue signal, wired into one deterministic control plane.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Stop stitching fragile webhook zaps together. Pulsegrid observes CRM mutations,
            enforces commercial guardrails, and logs every routing decision with full replayability.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {/* Card 1: Wide (7 cols) — Declarative Workflow Rules */}
          <article className="flex flex-col justify-between rounded-[10px] border border-border-hairline bg-surface p-6 lg:col-span-7">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                Versioned routing rules without fragile flowcharts
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Express territory splits, SLA timers, and approval thresholds in readable policies.
                Test against last quarter&apos;s historical events before publishing live.
              </p>
            </div>

            <div className="mt-6 overflow-x-auto rounded-md border border-border-hairline bg-bg p-4">
              <div className="mb-3 flex items-center justify-between border-b border-border-hairline pb-2">
                <span className="font-mono text-[11px] text-muted">policies/enterprise-sla.pg</span>
                <span className="rounded-[5px] border border-success/30 bg-success/10 px-2 py-0.5 font-mono text-[10px] font-medium text-success">
                  Validated
                </span>
              </div>
              <pre className="font-mono text-xs leading-6">
                <code>
                  {RULE_LINES.map((line) => (
                    <div key={line.num} className="flex gap-4">
                      <span className="select-none text-subtle tabular-nums">{line.num}</span>
                      <span className={line.tone}>{line.text}</span>
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </article>

          {/* Card 2: Narrow (5 cols) — Stage Velocity Diagnostics */}
          <article className="flex flex-col justify-between rounded-[10px] border border-border-hairline bg-surface p-6 lg:col-span-5">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                Spot stage bottlenecks early
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Compare median dwell time by segment and owner before deals quietly slip past close date.
              </p>
            </div>

            <div className="mt-6 space-y-3.5 rounded-md border border-border-hairline bg-bg p-4">
              {STAGE_BARS.map((item) => (
                <div key={item.stage}>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-fg">{item.stage}</span>
                    <span className="font-mono text-muted tabular-nums">{item.days}</span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-surface-elevated">
                    <div
                      className={`h-full rounded-full ${
                        item.pct >= 70 ? 'bg-warning' : 'bg-accent'
                      }`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>

          {/* Card 3: Narrow (5 cols) — Bi-Directional Stack Sync */}
          <article className="flex flex-col justify-between rounded-[10px] border border-border-hairline bg-surface p-6 lg:col-span-5">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                Native sync across your stack
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Bi-directional connectors with conflict resolution keep CRM, billing, and data warehouses aligned.
              </p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5">
              {[
                { name: 'Salesforce', rate: '48ms sync' },
                { name: 'HubSpot', rate: '34ms sync' },
                { name: 'Snowflake', rate: '2m batch' },
                { name: 'Stripe Billing', rate: '19ms hook' },
              ].map((conn) => (
                <div
                  key={conn.name}
                  className="rounded-md border border-border-hairline bg-bg px-3.5 py-3"
                >
                  <p className="text-xs font-semibold text-fg">{conn.name}</p>
                  <p className="mt-1 font-mono text-[11px] text-accent tabular-nums">
                    {conn.rate}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Card 4: Wide (7 cols) — Immutable Audit Trail */}
          <article className="flex flex-col justify-between rounded-[10px] border border-border-hairline bg-surface p-6 lg:col-span-7">
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                Immutable audit trail for finance and security
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Every automated assignment, discount override, and forecast adjustment is cryptographically
                stamped with the actor, diff payload, and rule version.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-md border border-border-hairline bg-bg">
              <div className="divide-y divide-border-hairline">
                {AUDIT_LOGS.map((entry) => (
                  <div
                    key={entry.time}
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-subtle tabular-nums">{entry.time}</span>
                      <span className="font-mono text-accent">{entry.actor}</span>
                      <span className="text-fg">{entry.action}</span>
                    </div>
                    <span className="rounded-[5px] border border-border-strong bg-surface-elevated px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                      {entry.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
