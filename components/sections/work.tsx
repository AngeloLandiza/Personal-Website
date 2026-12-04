import Image from "next/image";
import Link from "next/link";
import { FieldDiagram } from "@/components/field-diagram";
import { Reveal } from "@/components/reveal";
import { SectionHeading, Tags } from "@/components/ui";

const pipeline = [
  { text: "10-K PDF" },
  { text: "→ parse, rank revenue pages" },
  { text: "→ LLM proposes rows" },
  { text: "→ Pydantic validates every row", strong: true },
  { text: "→ analyst approves · CSV, XLSX, audit JSON" },
];

export function Work() {
  return (
    <section id="work" className="wrap section flex flex-col gap-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading label="Selected work" className="flex-[0_1_560px]">
          Work I would walk you through <em>first</em>.
        </SectionHeading>
        <p className="flex-[0_1_380px] text-muted">
          Three have full write-ups: the problem, how it works, what broke and
          what is still unfinished.
        </p>
      </Reveal>

      <Reveal>
        <article className="card card-lift flex flex-wrap items-stretch gap-8 rounded-xl p-6">
          <div className="flex min-w-0 flex-[7_1_420px] items-center justify-center overflow-hidden rounded-lg bg-sunken p-6">
            <Image
              src="/work/rm-joined.webp"
              alt="Isometric render of one room built from two phones’ scans, with each phone’s walking path drawn inside"
              width={1746}
              height={1339}
              sizes="(max-width: 768px) 90vw, 640px"
              className="h-auto w-full max-w-[640px]"
            />
          </div>
          <div className="flex min-w-0 flex-[5_1_340px] flex-col gap-4 py-2 pr-2">
            <p className="mono text-walnut">2026 — in progress</p>
            <h3 className="heading-1 -mt-2">Replay Room</h3>
            <p className="text-muted">
              Two or three people scan a place with their iPhones. Their maps
              are joined into one, and someone who was never there steps inside
              it in a headset, measures it and pins what needs fixing. It grew
              out of RoomMapper, my collaborative mapping project.
            </p>
            <Tags items={["ARKit + LiDAR", "TSDF fusion", "Swift · Metal", "Kotlin · PICO Spatial SDK"]} />
            <div className="mt-auto pt-2">
              <Link href="/work/replay-room" className="btn btn-primary">
                Read the case study →
              </Link>
            </div>
          </div>
        </article>
      </Reveal>

      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))" }}
      >
        <Reveal className="flex">
          <article className="card card-lift flex flex-1 flex-col gap-4 p-6">
            <div className="well h-[200px]">
              <Image
                src="/work/luna-arena.jpg"
                alt="Top-down relief of a simulated lunar arena with detected boulders and craters outlined"
                width={2000}
                height={1479}
                sizes="(max-width: 768px) 90vw, 360px"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mono text-walnut">2026</p>
            <h3 className="heading-2 -mt-2">Mapping a lunar arena with one depth camera</h3>
            <p className="body-sm text-muted">
              Stereo visual-inertial SLAM on a RealSense D455, plus a terrain
              map that finds boulders and craters and keeps up while the rover
              digs. In simulation it found 30 of 31 boulders and 15 of 16
              craters.
            </p>
            <Tags items={["ROS 2", "RTAB-Map", "Isaac Sim"]} />
            <Link href="/work/lunabotics" className="link mt-auto text-[15px] font-semibold no-underline">
              Read the case study →
            </Link>
          </article>
        </Reveal>

        <Reveal delay={90} className="flex">
          <article className="card card-lift flex flex-1 flex-col gap-4 p-6">
            <div className="well h-[200px]">
              <FieldDiagram />
            </div>
            <p className="mono text-walnut">2022 — 2025</p>
            <h3 className="heading-2 -mt-2">A competition robot, then its autonomy</h3>
            <p className="body-sm text-muted">
              Swerve-drive code and autonomous routines for FRC Team 4787
              Axiom, then a simulator, a LIDAR obstacle pipeline and an RL agent
              to make the robot drive itself.
            </p>
            <Tags items={["Java · WPILib", "PyTorch", "PPO"]} />
            <Link href="/work/axiom-4787" className="link mt-auto text-[15px] font-semibold no-underline">
              Read the case study →
            </Link>
          </article>
        </Reveal>

        <Reveal delay={180} className="flex">
          <article className="card card-lift flex flex-1 flex-col gap-4 p-6">
            <div aria-hidden="true" className="well flex h-[200px] flex-col justify-center gap-2 p-5">
              {pipeline.map((line) => (
                <p key={line.text} className={`mono ${line.strong ? "text-ink" : "text-muted"}`}>
                  {line.text}
                </p>
              ))}
            </div>
            <p className="mono text-walnut">2026</p>
            <h3 className="heading-2 -mt-2">Revenue segment extraction platform</h3>
            <p className="body-sm text-muted">
              Retrieval-augmented extraction from annual reports and 10-Ks,
              built for Fitch with three finance students and presented to
              company representatives. Scales out on ECS Fargate.
            </p>
            <Tags items={["Python", "RAG", "Pydantic"]} />
            <a
              href="https://github.com/AngeloLandiza/Revenue-Segment-Extraction-Platform"
              target="_blank"
              rel="noopener noreferrer"
              className="link mt-auto text-[15px] font-semibold no-underline"
            >
              View the code →
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
