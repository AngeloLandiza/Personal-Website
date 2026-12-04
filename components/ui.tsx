import type { ReactNode } from "react";

/** Eyebrow label over a serif heading. Pass the heading with one <em> word. */
export function SectionHeading({
  label,
  children,
  className = "",
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <p className="label">{label}</p>
      <h2 className="heading-1">{children}</h2>
    </div>
  );
}

export function Tags({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((item) => (
        <li key={item} className="tag">
          {item}
        </li>
      ))}
    </ul>
  );
}

export type Step = { title: string; text: string };

/** Numbered cards for a pipeline. `min` is the narrowest a card may get. */
export function Steps({ steps, min = 200 }: { steps: Step[]; min?: number }) {
  return (
    <ol
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${min}px), 1fr))` }}
    >
      {steps.map((step, i) => (
        <li key={step.title} className="card flex flex-col gap-2 p-6">
          <p className="mono text-walnut">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="heading-3">{step.title}</h3>
          <p className="body-sm text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function StatRow({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="grid gap-x-8 gap-y-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))" }}>
      {stats.map((stat) => (
        <div key={stat.value} className="flex flex-col-reverse gap-2">
          <dt className="text-muted">{stat.label}</dt>
          <dd className="stat-number">{stat.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A titled column under a hairline, used in three- and four-up rows. */
export function Thread({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rule-top flex flex-col gap-2 pt-5">
      <h3 className="heading-3">{title}</h3>
      <p className="text-muted">{children}</p>
    </div>
  );
}
