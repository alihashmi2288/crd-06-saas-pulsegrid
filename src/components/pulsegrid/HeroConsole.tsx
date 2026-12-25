'use client';

import { useState } from 'react';

type ConsoleView = 'pipeline' | 'workflows' | 'forecast';

type KpiItem = {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
};

type EventRow = {
  id: string;
  account: string;
  stage: string;
  value: string;
  latency: string;
  status: 'Routed' | 'Verified' | 'Escalated';
};

type ViewPayload = {
  label: string;
  summary: string;
  kpis: KpiItem[];
  bars: { label: string; pct: number; amount: string }[];
  events: EventRow[];
};

const VIEW_DATA: Record<ConsoleView, ViewPayload> = {
  pipeline: {
    label: 'Pipeline',
    summary: 'Active commercial velocity across 4 regional CRM shards',
    kpis: [
      { label: 'Qualified ARR', value: '$4.82M', delta: '+18.4%', positive: true },
      { label: 'Median Cycle', value: '24.6d', delta: '-3.8d', positive: true },
      { label: 'Win Rate', value: '31.2%', delta: '+2.4%', positive: true },
      { label: 'At-Risk Deals', value: '7', delta: '-4 vs last wk', positive: true },
    ],
    bars: [
      { label: 'W1', pct: 48, amount: '$540k' },
      { label: 'W2', pct: 62, amount: '$710k' },
      { label: 'W3', pct: 55, amount: '$628k' },
      { label: 'W4', pct: 74, amount: '$860k' },
      { label: 'W5', pct: 68, amount: '$785k' },
      { label: 'W6', pct: 86, amount: '$994k' },
      { label: 'W7', pct: 92, amount: '$1.08M' },
      { label: 'W8', pct: 79, amount: '$912k' },
    ],
    events: [
      { id: 'evt_9841', account: 'Northstar Rail', stage: 'Security Review', value: '$148,000', latency: '42ms', status: 'Verified' },
      { id: 'evt_9840', account: 'Helios Freight', stage: 'Procurement', value: '$92,500', latency: '38ms', status: 'Routed' },
      { id: 'evt_9839', account: 'Kestrel Bio', stage: 'SLA Check', value: '$210,000', latency: '118ms', status: 'Escalated' },
      { id: 'evt_9838', account: 'Meridian Pay', stage: 'Proposal Sent', value: '$64,800', latency: '29ms', status: 'Routed' },
    ],
  },
  workflows: {
    label: 'Workflows',
    summary: 'Deterministic routing rules and webhook replay telemetry',
    kpis: [
      { label: 'Events / min', value: '14,280', delta: '+9.1%', positive: true },
      { label: 'P95 Latency', value: '61ms', delta: '-14ms', positive: true },
      { label: 'Rule Accuracy', value: '99.94%', delta: '+0.08%', positive: true },
      { label: 'Dead Letters', value: '0', delta: '0 past 24h', positive: true },
    ],
    bars: [
      { label: '00h', pct: 52, amount: '8.1k' },
      { label: '03h', pct: 44, amount: '6.9k' },
      { label: '06h', pct: 61, amount: '9.4k' },
      { label: '09h', pct: 88, amount: '13.6k' },
      { label: '12h', pct: 95, amount: '14.8k' },
      { label: '15h', pct: 91, amount: '14.1k' },
      { label: '18h', pct: 76, amount: '11.8k' },
      { label: '21h', pct: 64, amount: '9.9k' },
    ],
    events: [
      { id: 'wf_4412', account: 'Vektor Grid', stage: 'Enrich & Score', value: 'Tier 1', latency: '19ms', status: 'Verified' },
      { id: 'wf_4411', account: 'Alder Cloud', stage: 'Owner Assign', value: 'EMEA-West', latency: '24ms', status: 'Routed' },
      { id: 'wf_4410', account: 'Northstar Rail', stage: 'Contract Sync', value: 'HubSpot -> ERP', latency: '51ms', status: 'Verified' },
      { id: 'wf_4409', account: 'Quarry Labs', stage: 'Quota Guard', value: 'Discount > 20%', latency: '87ms', status: 'Escalated' },
    ],
  },
  forecast: {
    label: 'Forecast',
    summary: 'Commit accuracy modeled against historical close slippage',
    kpis: [
      { label: 'Q4 Commit', value: '$11.40M', delta: '96.2% conf.', positive: true },
      { label: 'Best Case', value: '$13.85M', delta: '+$1.12M', positive: true },
      { label: 'Slippage Risk', value: '$410k', delta: '-34% QoQ', positive: true },
      { label: 'Net Retention', value: '126.4%', delta: '+4.1 pts', positive: true },
    ],
    bars: [
      { label: 'Oct', pct: 66, amount: '$3.1M' },
      { label: 'Nov', pct: 78, amount: '$3.7M' },
      { label: 'Dec', pct: 94, amount: '$4.6M' },
      { label: 'Jan', pct: 72, amount: '$3.4M' },
      { label: 'Feb', pct: 81, amount: '$3.9M' },
      { label: 'Mar', pct: 89, amount: '$4.3M' },
      { label: 'Apr', pct: 84, amount: '$4.0M' },
      { label: 'May', pct: 96, amount: '$4.8M' },
    ],
    events: [
      { id: 'fc_2104', account: 'Enterprise NA', stage: 'Commit Lock', value: '$4,920,000', latency: '97.1%', status: 'Verified' },
      { id: 'fc_2103', account: 'Mid-Market NA', stage: 'Weighted Adj.', value: '$3,140,000', latency: '94.8%', status: 'Routed' },
      { id: 'fc_2102', account: 'EMEA Core', stage: 'Slippage Flag', value: '$1,890,000', latency: '88.3%', status: 'Escalated' },
      { id: 'fc_2101', account: 'APAC Expansion', stage: 'Renewal Cohort', value: '$1,450,000', latency: '98.4%', status: 'Verified' },
    ],
  },
};

const TABS: ConsoleView[] = ['pipeline', 'workflows', 'forecast'];

const STATUS_STYLES: Record<EventRow['status'], string> = {
  Verified: 'border-success/30 bg-success/10 text-success',
  Routed: 'border-accent/30 bg-accent/10 text-accent',
  Escalated: 'border-warning/30 bg-warning/10 text-warning',
};

export function HeroConsole() {
  const [activeTab, setActiveTab] = useState<ConsoleView>('pipeline');
  const current = VIEW_DATA[activeTab];

  return (
    <div className="overflow-hidden rounded-[10px] border border-border-hairline bg-surface">
      {/* Console top bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-hairline bg-surface-elevated/60 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-muted">workspace/prod-revops</span>
          <span className="hidden h-3 w-px bg-border-strong sm:inline-block" aria-hidden="true" />
          <span className="hidden text-xs text-subtle sm:inline-block">{current.summary}</span>
        </div>

        <div
          role="tablist"
          aria-label="Live console views"
          className="inline-flex items-center rounded-md border border-border-hairline bg-bg p-0.5"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab}`}
                id={`tab-${tab}`}
                onClick={() => setActiveTab(tab)}
                className={`rounded-[5px] px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? 'bg-surface-elevated text-fg'
                    : 'text-muted hover:text-fg'
                }`}
              >
                {VIEW_DATA[tab].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Console body */}
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="p-4 sm:p-5"
      >
        {/* KPI strip */}
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border-hairline bg-border-hairline lg:grid-cols-4">
          {current.kpis.map((kpi) => (
            <div key={kpi.label} className="bg-bg p-3.5 sm:p-4">
              <p className="text-xs font-medium text-muted">{kpi.label}</p>
              <div className="mt-1.5 flex items-baseline justify-between gap-2">
                <span className="font-mono text-lg font-semibold tracking-tight text-fg tabular-nums sm:text-xl">
                  {kpi.value}
                </span>
                <span
                  className={`font-mono text-[11px] font-medium tabular-nums ${
                    kpi.positive ? 'text-success' : 'text-error'
                  }`}
                >
                  {kpi.delta}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Chart + Event table */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          {/* Bar visualization */}
          <div className="flex flex-col justify-between rounded-md border border-border-hairline bg-bg p-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-fg">
                {activeTab === 'pipeline'
                  ? 'Weekly Velocity'
                  : activeTab === 'workflows'
                    ? 'Event Throughput (24h)'
                    : 'Projected Close Curve'}
              </span>
              <span className="font-mono text-[11px] text-accent">UTC Live</span>
            </div>

            <div className="mt-6 flex h-36 items-end gap-2" aria-hidden="true">
              {current.bars.map((bar, idx) => (
                <div
                  key={bar.label}
                  className="group flex flex-1 flex-col items-center gap-1.5"
                >
                  <span className="font-mono text-[10px] text-subtle opacity-0 transition-opacity duration-150 group-hover:opacity-100 tabular-nums">
                    {bar.amount}
                  </span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className={`w-full rounded-t-[3px] transition-all duration-200 ${
                        idx === current.bars.length - 2 || idx === current.bars.length - 1
                          ? 'bg-accent'
                          : 'bg-border-strong group-hover:bg-accent/70'
                      }`}
                      style={{ height: `${bar.pct}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] text-subtle">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Live Events Table */}
          <div className="overflow-x-auto rounded-md border border-border-hairline bg-bg lg:col-span-7">
            <table className="w-full min-w-[460px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-border-hairline bg-surface-elevated/40 text-muted">
                  <th className="px-3.5 py-2.5 font-medium">Event ID</th>
                  <th className="px-3.5 py-2.5 font-medium">Account / Segment</th>
                  <th className="px-3.5 py-2.5 font-medium">Stage</th>
                  <th className="px-3.5 py-2.5 text-right font-medium">
                    {activeTab === 'forecast' ? 'Amount' : 'Payload'}
                  </th>
                  <th className="px-3.5 py-2.5 text-right font-medium">
                    {activeTab === 'forecast' ? 'Conf.' : 'Latency'}
                  </th>
                  <th className="px-3.5 py-2.5 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-hairline">
                {current.events.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors duration-150 hover:bg-surface-elevated/50"
                  >
                    <td className="px-3.5 py-2.5 font-mono text-subtle">{row.id}</td>
                    <td className="px-3.5 py-2.5 font-medium text-fg">{row.account}</td>
                    <td className="px-3.5 py-2.5 text-muted">{row.stage}</td>
                    <td className="px-3.5 py-2.5 text-right font-mono text-fg tabular-nums">
                      {row.value}
                    </td>
                    <td className="px-3.5 py-2.5 text-right font-mono text-muted tabular-nums">
                      {row.latency}
                    </td>
                    <td className="px-3.5 py-2.5 text-right">
                      <span
                        className={`inline-flex items-center rounded-[5px] border px-2 py-0.5 text-[11px] font-medium ${STATUS_STYLES[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
