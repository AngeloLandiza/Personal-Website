import type { ReactNode } from "react";
import Link from "next/link";
import { caseStudies } from "@/lib/site";

type Meta = { term: string; detail: ReactNode };

export function CaseHeader({
  label,
  title,
  lead,
  meta,
}: {
  label: string;
  title: ReactNode;
  lead: string;
  meta: Meta[];
}) {
  return (
    <header className="wrap flex flex-col gap-6 pt-14">
      <p className="label">{label}</p>
      <h1 className="display max-w-[900px]">{title}</h1>
      <p className="lead max-w-[64ch]">{lead}</p>
      <dl
        className="mt-4 grid gap-x-8 gap-y-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))" }}
      >
        {meta.map((item) => (
          <div key={item.term} className="rule-top pt-4">
            <dt className="label">{item.term}</dt>
            <dd className="mt-2">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

/** Heading in five columns, content in seven. Stacks on narrow screens. */
export function Split({
  label,
  title,
  aside,
  children,
}: {
  label: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="wrap section flex flex-wrap gap-12">
      <div className="flex flex-[5_1_300px] flex-col gap-3">
        <p className="label">{label}</p>
        <h2 className="heading-1">{title}</h2>
        {aside ? <p className="mt-2 max-w-[40ch] text-muted">{aside}</p> : null}
      </div>
      <div className="min-w-0 flex-[7_1_520px]">{children}</div>
    </section>
  );
}

/** Heading on the left, a short note on the right, content underneath. */
export function Stack({
  label,
  title,
  note,
  children,
}: {
  label: string;
  title: ReactNode;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="wrap section flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="flex flex-[0_1_620px] flex-col gap-3">
          <p className="label">{label}</p>
          <h2 className="heading-1">{title}</h2>
        </div>
        {note ? <p className="flex-[0_1_400px] text-muted">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** Two closing columns: where it came from, and what is still open. */
export function Closing({ children }: { children: ReactNode }) {
  return (
    <section
      className="wrap section grid gap-12"
      style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}
    >
      {children}
    </section>
  );
}

export function ClosingColumn({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4">
      <p className="label">{label}</p>
      <h2 className="heading-2">{title}</h2>
      {children}
    </div>
  );
}

export function NextCase({ current }: { current: (typeof caseStudies)[number]["slug"] }) {
  const index = caseStudies.findIndex((study) => study.slug === current);
  const next = caseStudies[(index + 1) % caseStudies.length];
  return (
    <section aria-label="Next" className="wrap section pb-[clamp(96px,10vw,128px)]">
      <div className="card flex flex-wrap items-center justify-between gap-8 rounded-xl p-[clamp(32px,5vw,56px)]">
        <div className="flex flex-col gap-2">
          <p className="label">Next case study</p>
          <p className="heading-1">{next.title}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`/work/${next.slug}`} className="btn btn-primary">
            Read it →
          </Link>
          <Link href="/#work" className="btn btn-quiet">
            All work
          </Link>
        </div>
      </div>
    </section>
  );
}
