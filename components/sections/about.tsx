import Link from "next/link";
import { background, coursework, moreWork, tools } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading, Tags, Thread } from "@/components/ui";

const threeUp = { gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))" };

export function HowIWork() {
  return (
    <section id="how" className="wrap section flex flex-col gap-12">
      <Reveal className="flex max-w-[760px] flex-col gap-3">
        <SectionHeading label="How I work">
          I build with AI agents every <em>day</em>
        </SectionHeading>
        <p className="lead mt-2">
          Claude Code and AI agents are how my ideas get built. I decide what to
          make, how it will be judged and what is allowed to merge. That lets me
          take on projects that would normally need a team, and it keeps me
          close to every new model and tool as it ships.
        </p>
      </Reveal>
      <Reveal>
        <div className="grid gap-x-12 gap-y-8" style={threeUp}>
          <Thread title="Agents do the typing">
            I use Claude Code daily, with Cursor, GitHub Copilot and Google
            Antigravity alongside. I write the plan, the brief and the rules for
            done. Agents write the code, and a separate agent that wrote none of
            it checks the work.
          </Thread>
          <Thread title="Whole projects, not snippets">
            <Link href="/work/replay-room" className="link">
              Replay Room
            </Link>{" "}
            is built this way end to end: an orchestrator, build agents in their
            own worktrees, checkers and a benchmark every change has to beat.
            731 commits so far.
          </Thread>
          <Thread title="Current, on purpose">
            I try new models and tools as they come out. I have{" "}
            <Link href="/work/lunabotics" className="link">
              benchmarked a vision-language model
            </Link>{" "}
            quantized to run on a laptop GPU, added a Claude provider to{" "}
            <a
              href="https://github.com/AngeloLandiza/Zephium-Claude-CLI"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              an open-source agent browser
            </a>
            , and built{" "}
            <a
              href="https://github.com/AngeloLandiza/MacOS-AI-Usage-Side-Notch-Tracker"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              a macOS notch app
            </a>{" "}
            that tracks my usage limits across Claude, OpenAI and Gemini.
          </Thread>
        </div>
      </Reveal>
    </section>
  );
}

export function Direction() {
  return (
    <section id="direction" className="wrap section flex flex-col gap-12">
      <Reveal className="flex max-w-[720px] flex-col gap-3">
        <SectionHeading label="Direction">
          Where this is <em>going</em>
        </SectionHeading>
        <p className="lead mt-2">
          I want to do research in mapping and autonomy: SLAM, robot learning,
          autonomous vehicles and drones. I am working toward it from both ends,
          with projects that force the hard problems and the math underneath
          them.
        </p>
      </Reveal>
      <Reveal>
        <div className="grid gap-x-12 gap-y-8" style={threeUp}>
          <Thread title="Mapping">
            Joining maps from several devices in{" "}
            <Link href="/work/replay-room" className="link">
              Replay Room
            </Link>
            . Stereo-inertial SLAM and terrain mapping for{" "}
            <Link href="/work/lunabotics" className="link">
              Lunabotics
            </Link>
            .
          </Thread>
          <Thread title="Control and learning">
            RL navigation and path planning for a{" "}
            <Link href="/work/axiom-4787" className="link">
              swerve robot
            </Link>
            . AutoPID, a lab comparing genetic, RL and heuristic PID tuning on
            simulated motors.
          </Thread>
          <Thread title="Systems that hold up">
            Evaluation harnesses, regression suites and auto-scaling
            infrastructure at Morningstar. The habit carries over: measure
            first, then change one thing.
          </Thread>
        </div>
      </Reveal>
    </section>
  );
}

export function MoreWork() {
  return (
    <section id="more" className="wrap section flex flex-wrap gap-12">
      <Reveal className="flex-[4_1_280px]">
        <SectionHeading label="More work">
          Smaller things, all <em>public</em>
        </SectionHeading>
      </Reveal>
      <Reveal className="flex min-w-0 flex-[8_1_600px] flex-col">
        {moreWork.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="row-link"
          >
            <span>
              <strong className="font-semibold">{item.title}</strong>
              <br />
              <span className="body-sm text-muted">{item.description}</span>
            </span>
            <span className="mono whitespace-nowrap text-muted">{item.meta} →</span>
          </a>
        ))}
      </Reveal>
    </section>
  );
}

export function Background() {
  return (
    <section id="background" className="wrap section flex flex-col gap-8">
      <Reveal>
        <SectionHeading label="Education, coursework and tools">
          The rest of the <em>room</em>
        </SectionHeading>
      </Reveal>

      <Reveal>
        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}
        >
          {background.map((item) => (
            <article key={item.title} className="card flex flex-col gap-2 p-8">
              <p className="mono text-walnut">{item.period}</p>
              <h3 className="heading-2">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <div className="card flex flex-col gap-6 p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="heading-2">Relevant coursework</h3>
            <p className="mono text-muted">University of Illinois Chicago</p>
          </div>
          <div className="grid gap-x-8 gap-y-6" style={threeUp}>
            {coursework.groups.map((group) => (
              <div key={group.label} className="flex flex-col gap-3">
                <p className="label">{group.label}</p>
                <Tags items={group.items} />
                {"note" in group && group.note ? (
                  <p className="body-sm text-muted">{group.note}</p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div
          className="grid gap-x-6 gap-y-8 pt-4"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))" }}
        >
          {tools.map((group) => (
            <div key={group.label} className="flex flex-col gap-3">
              <p className="label">{group.label}</p>
              <Tags items={group.items} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
