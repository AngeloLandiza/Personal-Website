import Image from "next/image";
import { now, site } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip">
      <div aria-hidden="true" className="lamp-glow" />
      <div className="wrap relative flex flex-wrap items-end gap-16 pt-14">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7 pb-6">
          <p className="label">
            {site.tagline} · {site.location}
          </p>
          <h1 className="display-xl">
            I build software that maps a room, steers a robot, and holds up in{" "}
            <em>production</em>.
          </h1>
          <p className="lead max-w-[60ch]">
            I’m Angelo Landiza, a data science student at the University of
            Illinois Chicago and a software engineer intern at Morningstar. By
            day I ship features on a RAG platform used by 2,000+ people. The
            rest of my time goes to SLAM, robot autonomy and reinforcement
            learning, with research as the goal. I build with Claude Code and AI
            agents, and I stay close to new models as they ship.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              See the work →
            </a>
            <a href="#contact" className="btn btn-quiet">
              Get in touch
            </a>
          </div>
          <p className="mono flex flex-wrap gap-x-3 gap-y-1 text-muted">
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="link">
              github.com/AngeloLandiza
            </a>
            <span aria-hidden="true">·</span>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="link">
              linkedin.com/in/angelo-landiza
            </a>
          </p>
        </div>
        <figure className="flex max-w-[420px] flex-[1_1_320px] flex-col gap-3">
          <div className="relative h-[500px] overflow-hidden rounded-t-full rounded-b-lg bg-sunken shadow-rest">
            <Image
              src="/work/rm-hero.webp"
              alt="A room mapped by two phones and joined into one model, with a small warm light where the two maps met"
              width={1400}
              height={1008}
              priority
              sizes="(max-width: 480px) 110vw, 462px"
              className="absolute bottom-11 left-1/2 h-auto w-[110%] max-w-none -translate-x-1/2"
            />
          </div>
          <figcaption className="mono text-muted">
            Two phones, one room. Olive is what the first phone mapped, tan is
            what the second added. Rendered from my Replay Room sample data.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Now() {
  return (
    <section aria-label="Now" className="wrap pt-[72px]">
      <div className="card flex flex-wrap gap-x-10 gap-y-5 px-8 py-6">
        <p className="label flex-[0_0_120px] pt-[5px]">{now.label}</p>
        {now.items.map((item) => (
          <div key={item.title} className="flex-[1_1_240px]">
            <p className="font-semibold">{item.title}</p>
            <p className="body-sm text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
