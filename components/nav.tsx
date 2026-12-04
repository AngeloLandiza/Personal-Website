import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#direction", label: "Direction" },
  { href: "#contact", label: "Contact" },
];

type NavProps = {
  /** "home" shows the section links; "case" shows a way back to the work. */
  variant?: "home" | "case";
};

export function Nav({ variant = "home" }: NavProps) {
  return (
    <nav
      aria-label="Primary"
      className="wrap relative z-10 flex flex-wrap items-center justify-between gap-4 py-6"
    >
      <Link href="/" className="font-serif text-[28px] leading-8 font-semibold text-ink">
        {site.shortName}
      </Link>
      {variant === "home" ? (
        <div className="flex flex-wrap items-center gap-1 rounded-full bg-raised p-1.5 shadow-rest">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm btn-primary"
          >
            Résumé →
          </a>
        </div>
      ) : (
        <Link href="/#work" className="btn btn-sm btn-quiet">
          ← All work
        </Link>
      )}
    </nav>
  );
}
