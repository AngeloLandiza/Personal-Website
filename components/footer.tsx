import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-sunken">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-10">
        <p className="heading-3">{site.name}</p>
        <p className="mono text-muted">
          © {new Date().getFullYear()} · {site.location} ·{" "}
          <a href={`mailto:${site.email}`} className="link">
            {site.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
