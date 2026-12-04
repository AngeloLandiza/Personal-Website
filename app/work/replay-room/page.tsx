import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { Steps, Thread } from "@/components/ui";
import {
  CaseHeader,
  Closing,
  ClosingColumn,
  NextCase,
  Split,
  Stack,
} from "@/components/case-study";

export const metadata: Metadata = {
  title: "Replay Room",
  description:
    "Several phones scan a place and it becomes one map you can stand inside: iPhone LiDAR capture, TSDF fusion, and a PICO headset app for reviewing a site you could not visit.",
};

const pipeline = [
  {
    title: "Capture",
    text: "An iPhone app records ARKit poses, LiDAR depth at 15 Hz and full-resolution keyframes. A guide keeps the scan honest.",
  },
  {
    title: "Session tape",
    text: "Every phone’s events land in one log with its blobs. The tape is the source of truth for a recording.",
  },
  {
    title: "Pack tool",
    text: "Depth is fused into a TSDF volume at 1 cm voxels, meshed, textured from the keyframes, and cut into pieces a headset can hold.",
  },
  {
    title: "Site pack",
    text: "GLB meshes, a manifest with each join’s transform, keyframe photos at their poses, and a label saying where the data came from.",
  },
  {
    title: "Headset app",
    text: "Loads packs with no network. Replays the scan on a tabletop, then lets you step inside, measure, pin issues and draft a report.",
  },
];

const replay = [
  {
    src: "/work/emu-t30.jpg",
    time: "0:30",
    caption: "Each phone’s map grows in its own colour.",
    alt: "Emulator view at 30 seconds: two small patches of map, one per phone, not yet connected",
  },
  {
    src: "/work/emu-t43.jpg",
    time: "0:43",
    caption: "Just before the join. The pieces do not line up.",
    alt: "Emulator view at 43 seconds: two larger pieces of the room, overlapping but misaligned",
  },
  {
    src: "/work/emu-t44.jpg",
    time: "0:44",
    caption: "Joined. The second map slides into the first.",
    alt: "Emulator view at 44 seconds: the two pieces have slid together into one complete room",
  },
];

export default function ReplayRoom() {
  return (
    <>
      <Nav variant="case" />
      <main>
        <CaseHeader
          label="Case study · 2026, in progress"
          title={
            <>
              Replay Room: several phones scan a place, and it becomes one map
              you can stand <em>inside</em>.
            </>
          }
          lead="A crew scans a unit with their iPhones. The scans are joined into a single model. Someone who was never there puts on a headset, watches the place assemble on their desk, steps inside at full scale, measures it and pins what needs fixing."
          meta={[
            {
              term: "My role",
              detail: "Owner. I set the goal and the rules, make the calls and record the test scans.",
            },
            { term: "Built for", detail: "The PICO Space Program hackathon, due Feb 1, 2027." },
            {
              term: "Stack",
              detail: "Swift and Metal with ARKit, Python, Kotlin with the PICO Spatial SDK.",
            },
            {
              term: "Status",
              detail: "Replays, measuring, pins and reports run in the PICO OS 6 emulator.",
            },
          ]}
        />

        <section aria-label="Before and after the join" className="wrap pt-16">
          <div
            className="grid gap-6"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}
          >
            <figure className="flex flex-col gap-3">
              <div className="flex min-h-[340px] flex-1 items-center justify-center rounded-lg bg-sunken p-8">
                <Image
                  src="/work/rm-apart.webp"
                  alt="Two partial maps of the same room, drawn side by side, each with its phone’s walking path"
                  width={1765}
                  height={966}
                  priority
                  sizes="(max-width: 900px) 90vw, 520px"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mono text-muted">
                Before. Each phone builds its own map in its own coordinate
                frame. Neither knows where the other is.
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-3">
              <div className="flex min-h-[340px] flex-1 items-center justify-center rounded-lg bg-sunken p-8">
                <Image
                  src="/work/rm-joined.webp"
                  alt="The two maps joined into one complete room, with a small warm light at the point where they met"
                  width={1746}
                  height={1339}
                  priority
                  sizes="(max-width: 900px) 90vw, 520px"
                  className="h-auto w-full max-w-[520px]"
                />
              </div>
              <figcaption className="mono text-muted">
                After. One transform puts the second map in the first one’s
                frame. The light marks where the join happened.
              </figcaption>
            </figure>
          </div>
          <p className="mono mt-4 text-muted">
            Rendered from the project’s sample pack: a computer-generated room,
            scanned by two simulated phones. 170,000 triangles, 56 seconds of
            capture.
          </p>
        </section>

        <Split
          label="The problem"
          title={
            <>
              A site visit you could not <em>make</em>
            </>
          }
        >
          <div className="flex max-w-[68ch] flex-col gap-4">
            <p>
              A property manager between tenants, a contractor’s estimator, an
              insurance adjuster: each needs to judge a place they have not
              seen. Photos lose the layout. A single phone scan misses whatever
              that one person did not walk past.
            </p>
            <p>
              Several people scanning at once cover a place quickly, but each
              phone tracks itself from its own starting point. You end up with
              several good maps that do not agree on where anything is. Finding
              the transform that lines them up, and knowing how far to trust it,
              is the hard part.
            </p>
          </div>
        </Split>

        <Stack
          label="How it works"
          title={
            <>
              From a phone in a room to a room on a <em>desk</em>
            </>
          }
        >
          <Reveal>
            <Steps steps={pipeline} />
          </Reveal>
        </Stack>

        <Stack
          label="In the headset"
          title={
            <>
              Two maps grow, then snap <em>together</em>
            </>
          }
          note="Real captures from the PICO OS 6 emulator, playing the sample pack. The bedroom is the emulator’s own backdrop; the checkered model is the scan."
        >
          <Reveal>
            <div
              className="grid gap-6"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))" }}
            >
              {replay.map((shot) => (
                <figure key={shot.src} className="flex flex-col gap-3">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    width={1400}
                    height={933}
                    sizes="(max-width: 700px) 90vw, 360px"
                    className="h-auto w-full rounded-lg bg-sunken"
                  />
                  <figcaption className="mono text-muted">
                    <span className="text-walnut">{shot.time}</span> {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
          <Reveal>
            <figure className="flex flex-col gap-3">
              <Image
                src="/work/emu-measure.jpg"
                alt="Emulator view of the finished model with six measured lengths and three pinned issues, beside an issue list and a control panel"
                width={1800}
                height={1200}
                sizes="(max-width: 1180px) 92vw, 1084px"
                className="h-auto w-full rounded-lg bg-sunken"
              />
              <figcaption className="mono text-muted">
                Measuring and pinning on the tabletop model. Every length
                carries its error, here 4.00 m ± 0.08 m, plus whatever the join
                adds.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal>
            <div
              className="grid items-start gap-6"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))" }}
            >
              <figure className="flex flex-col gap-3">
                <Image
                  src="/work/emu-report.jpg"
                  alt="A review report window listing two issues with photos and four measurements"
                  width={1400}
                  height={933}
                  sizes="(max-width: 900px) 90vw, 530px"
                  className="h-auto w-full rounded-lg bg-sunken"
                />
                <figcaption className="mono text-muted">
                  The review report: issues with their photos, then
                  measurements. This run used a test fixture in place of a model
                  call, and the window says so.
                </figcaption>
              </figure>
              <figure className="flex flex-col gap-3">
                <Image
                  src="/work/capture-guide.jpg"
                  alt="The phone capture guide: a ring that fills as photos cover each direction, with instructions to turn slowly and sweep the floor"
                  width={1206}
                  height={1610}
                  sizes="(max-width: 900px) 90vw, 420px"
                  className="h-auto w-full max-w-[420px] rounded-lg bg-sunken"
                />
                <figcaption className="mono text-muted">
                  The capture guide on the phone. Turn slowly at each spot until
                  the ring fills, then sweep the floor.
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </Stack>

        <Split
          label="How I run it"
          title={
            <>
              Like a small <em>lab</em>
            </>
          }
          aside="The code is written by Claude agents that I direct through Claude Code. My job is deciding what gets built, what counts as better, and what is allowed to merge. So far: 731 commits and about 63,000 lines across Kotlin, Python, Swift and TypeScript."
        >
          <Reveal>
            <div
              className="grid gap-x-10 gap-y-8"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))" }}
            >
              <Thread title="A brief, a builder, a checker">
                Each task gets a written brief and a time box. One agent builds
                it in its own worktree. A second agent that wrote none of the
                code checks the milestone before it merges.
              </Thread>
              <Thread title="Rules before results">
                A change to rendering quality has to beat a benchmark, and the
                pass mark is written down first. One idea was dropped under the
                rule set for it in advance.
              </Thread>
              <Thread title="Held-out views">
                Quality is scored on photos the pipeline never saw: each pack is
                rebuilt from a copy of its recording with the test keyframes
                removed.
              </Thread>
              <Thread title="Labels that tell the truth">
                Every pack carries its provenance into the app. A simulated room
                says it is simulated, and a scripted join says it was not
                computed.
              </Thread>
            </div>
          </Reveal>
        </Split>

        <Closing>
          <ClosingColumn label="Where it started" title="RoomMapper, then Ghostmap">
            <p className="text-muted">
              It began as RoomMapper: one iPhone as the only sensor, mapping a
              room with ARKit and LiDAR. The first shared version,{" "}
              <a
                href="https://github.com/AngeloLandiza/ghostmap-backend"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                Ghostmap
              </a>
              , stored maps in Cloud Storage behind an API on Vercel, with
              realtime sessions where up to four accounts map one room together.
            </p>
            <p className="text-muted">
              I then moved the server onto a Mac on the local network so I could
              watch every map build live, and the capture app was rebuilt from
              nothing for Replay Room.
            </p>
          </ClosingColumn>
          <ClosingColumn label="Not done yet" title="What is still open">
            <ul className="flex list-disc flex-col gap-2 pl-5 text-muted">
              <li>
                The join in the sample is scripted from a known offset.
                Computing it reliably from real overlapping scans is where most
                of the work is going.
              </li>
              <li>
                There is no headset yet. Everything runs in the emulator, so
                frame rate on a device is unknown.
              </li>
              <li>
                My bar for realism is that standing still should look like a
                photo. It does not yet.
              </li>
            </ul>
          </ClosingColumn>
        </Closing>

        <NextCase current="replay-room" />
      </main>
      <Footer />
    </>
  );
}
