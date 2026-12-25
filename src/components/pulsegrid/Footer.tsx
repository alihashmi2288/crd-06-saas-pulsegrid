import { PulsegridLogo } from './Navbar';

const FOOTER_COLUMNS = [
  {
    heading: 'Product',
    links: [
      { label: 'Workflow Engine', href: '#platform' },
      { label: 'Live Console', href: '#top' },
      { label: 'Metrics & SLA', href: '#metrics' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Revenue Operations', href: '#platform' },
      { label: 'Deal Desk Automation', href: '#platform' },
      { label: 'Forecast Governance', href: '#metrics' },
      { label: 'Enterprise Security', href: '#faq' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#faq' },
      { label: 'API Status', href: '#metrics' },
      { label: 'Changelog', href: '#top' },
      { label: 'Request Sandbox', href: '#cta' },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-hairline bg-bg py-14 pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="inline-flex items-center gap-2.5 text-fg">
              <PulsegridLogo className="h-6 w-6 text-fg" />
              <span className="text-[15px] font-semibold tracking-tight">Pulsegrid</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Real-time revenue operations and workflow intelligence built for modern B2B teams.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="text-xs font-semibold text-fg">{col.heading}</p>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-muted transition-colors duration-150 hover:text-fg"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border-hairline pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>© {year} Pulsegrid Systems Inc. All rights reserved.</p>
          <p className="text-muted">
            Concept &amp; Build by Creative Realm Designs · Customizable Template
          </p>
        </div>
      </div>
    </footer>
  );
}
