const CUSTOMERS = [
  'Northstar Rail',
  'Helios Freight',
  'Kestrel Bio',
  'Meridian Pay',
  'Vektor Grid',
  'Alder Cloud',
];

export function LogoStrip() {
  return (
    <section
      aria-label="Customer organizations"
      className="border-y border-border-hairline bg-surface/40 py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-medium tracking-wide text-subtle">
          Operating inside high-velocity revenue teams at
        </p>
        <div className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-5 sm:grid-cols-3 lg:grid-cols-6">
          {CUSTOMERS.map((company, index) => (
            <div
              key={company}
              className="flex items-center justify-center gap-2 text-muted transition-colors duration-150 hover:text-fg"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 text-subtle"
              >
                {index % 3 === 0 && (
                  <rect x="2.5" y="2.5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
                )}
                {index % 3 === 1 && (
                  <path d="M8 2L14 13H2L8 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                )}
                {index % 3 === 2 && (
                  <circle cx="8" cy="8" r="5.5" stroke="currentColor" strokeWidth="1.5" />
                )}
              </svg>
              <span className="text-sm font-semibold tracking-tight whitespace-nowrap">
                {company}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
