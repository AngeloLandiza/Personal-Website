import { site } from "@/lib/site";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section id="contact" className="wrap section pb-[clamp(96px,10vw,128px)]">
      <Reveal>
        <div className="card flex flex-wrap items-end justify-between gap-12 rounded-xl p-[clamp(32px,5vw,64px)]">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-4">
            <p className="label">Contact</p>
            <h2 className="display">
              Let’s <em>talk</em>.
            </h2>
            <p className="lead max-w-[52ch]">
              I am happy to talk about mapping, robotics, AI systems, or a
              research or engineering role where they meet. Email is the fastest
              way to reach me.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="link mono text-[15px] leading-6 [overflow-wrap:anywhere]"
            >
              {site.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-primary">
              Email me →
            </a>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              Résumé
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              LinkedIn
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
