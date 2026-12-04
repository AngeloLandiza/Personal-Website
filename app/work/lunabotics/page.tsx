import type { Metadata } from "next";
import Image from "next/image";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { StatRow, Steps, Tags } from "@/components/ui";
import {
  CaseHeader,
  Closing,
  ClosingColumn,
  NextCase,
  Split,
  Stack,
} from "@/components/case-study";

export const metadata: Metadata = {
  title: "Mapping a lunar arena with one depth camera",
  description:
    "Stereo visual-inertial SLAM on an Intel RealSense D455, plus a terrain map that finds boulders and craters and stays correct while a Lunabotics rover digs.",
};

const repo = "https://github.com/AngeloLandiza/lunabotics-d455-vislam";

const pipeline = [
  {
    title: "Sensor",
    text: "A hardware-synced infrared stereo pair at 848 × 480 and 30 Hz, with the camera’s gyro and accelerometer merged at 200 Hz.",
  },
  {
    title: "Odometry",
    text: "Stereo visual odometry with the IMU as its motion prior and gravity reference. It resets itself if tracking is lost.",
  },
  {
    title: "SLAM",
    text: "RTAB-Map builds a pose graph, closes loops and corrects drift. ICP on dense depth refines each new link.",
  },
  {
    title: "Terrain map",
    text: "A height map at 5 cm cells. Each cell is a Kalman filter whose noise grows with range squared, after Fankhauser et al. 2018.",
  },
  {
    title: "Change detection",
    text: "A reading more than 3σ from the stored height on two scans in a row resets the cell. Dug holes are re-mapped, not averaged.",
  },
  {
    title: "Obstacles",
    text: "Cells 8 cm above or 6 cm below the local ground seed a boulder or a crater. Each grows to its edge, and craters widen to their rim crest.",
  },
];

const fixes = [
  {
    title: "Height lock-in",
    text: "Drift compensation could lock onto a burst of bad scans and hold the whole map off. It now follows only slow drift, and sudden jumps go to change detection.",
    measure: "map error",
    result: "1.6 m → 0.3–0.8 cm median",
  },
  {
    title: "Gradual digging went uncounted",
    text: "A cell’s baseline kept following its height until the first change event. Baselines now freeze once a cell is well observed.",
    measure: "dug volume measured",
    result: "about 50% → 81% of true",
  },
  {
    title: "Tilt while driving",
    text: "SLAM’s attitude is off by about a degree in motion, which smeared fan-shaped height errors into the map. Each scan is now fitted for a height offset and a small tilt.",
    measure: "wedge errors at range",
    result: "up to ~20 cm → removed in tests",
  },
  {
    title: "Odometry lost in turns",
    text: "The simulated regolith was too smooth to track. With footage-like texture and a turn controller that does not overshoot, tracking held.",
    measure: "one full lap",
    result: "no losses, ≤ 9 cm position error",
  },
];

export default function Lunabotics() {
  return (
    <>
      <Nav variant="case" />
      <main>
        <CaseHeader
          label="Case study · 2026"
          title={
            <>
              Mapping a lunar arena with one depth <em>camera</em>
            </>
          }
          lead="Stereo visual-inertial SLAM on an Intel RealSense D455, plus a terrain map that finds boulders and craters and stays correct while the rover digs the ground out from under it."
          meta={[
            {
              term: "What I built",
              detail:
                "The SLAM stack, the terrain mapper, the obstacle segmenter and a simulated arena to test them in.",
            },
            {
              term: "For",
              detail: "A Lunabotics rover: cross an obstacle field, dig, and build a berm.",
            },
            {
              term: "Stack",
              detail: "ROS 2 Humble, RTAB-Map, Python with NumPy, SciPy and OpenCV, Isaac Sim.",
            },
            {
              term: "Code",
              detail: (
                <a href={repo} target="_blank" rel="noopener noreferrer" className="link [overflow-wrap:anywhere]">
                  github.com/AngeloLandiza/lunabotics-d455-vislam
                </a>
              ),
            },
          ]}
        />

        <section aria-label="Detected obstacles" className="wrap pt-16">
          <figure className="flex flex-col gap-4">
            <Image
              src="/work/luna-arena.jpg"
              alt="Top-down shaded relief of a simulated regolith bed. Seven boulders are outlined in tan and four craters in olive."
              width={2000}
              height={1479}
              priority
              sizes="(max-width: 1180px) 92vw, 1084px"
              className="h-auto w-full rounded-lg bg-sunken"
            />
            <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <span className="mono inline-flex items-center gap-2">
                <span aria-hidden="true" className="size-3.5 rounded-full border-2 border-walnut" />
                boulder
              </span>
              <span className="mono inline-flex items-center gap-2">
                <span aria-hidden="true" className="size-3.5 rounded-full border-2 border-olive" />
                crater, out to its rim
              </span>
              <span className="mono text-muted">
                One simulated round of the arena, 6.88 × 5.0 m, straight from
                the repo: the arena generator lays the bed and the segmenter
                draws the outlines.
              </span>
            </figcaption>
          </figure>
          <div className="mt-12">
            <StatRow
              stats={[
                { value: "30 of 31", label: "boulders found" },
                { value: "15 of 16", label: "craters found" },
                { value: "1.0 cm", label: "median centre error" },
                { value: "110 ms", label: "per map update" },
              ]}
            />
          </div>
          <p className="mono mt-5 text-muted">
            Offline test on five simulated arena rounds with 1 cm of map noise.
            No false positives.
          </p>
        </section>

        <Split
          label="The problem"
          title={
            <>
              A map of ground that keeps <em>changing</em>
            </>
          }
        >
          <div className="flex max-w-[68ch] flex-col gap-4">
            <p>
              In a Lunabotics run the rover crosses a field of boulders and
              craters, digs regolith and piles it into a berm. The berm’s volume
              is what gets scored, so the map has to measure it.
            </p>
            <p>
              Most mapping assumes the world holds still. Here the robot is the
              thing changing it. A hole it just dug must not be averaged away as
              noise, and drift in the robot’s own height estimate must not be
              mistaken for digging. It has to do this from one camera pitched at
              the ground, seeing about 0.5 to 3.5 m ahead.
            </p>
          </div>
        </Split>

        <Stack
          label="How it works"
          title={
            <>
              From two infrared images to a list of <em>obstacles</em>
            </>
          }
        >
          <Reveal>
            <Steps steps={pipeline} min={300} />
          </Reveal>
        </Stack>

        <Split
          label="One camera, two jobs"
          title={
            <>
              Splitting the stream by its <em>projector</em>
            </>
          }
        >
          <div className="flex max-w-[68ch] flex-col gap-4">
            <p>
              The D455’s infrared projector helps depth and hurts feature
              tracking. So the projector switches on every other frame, and a
              small node splits the stream by projector state. Projector-off
              pairs feed visual-inertial odometry. Projector-on depth becomes a
              dense point cloud.
            </p>
            <p>
              Where a scan is too flat to constrain every direction, a wall and
              a floor for example, ICP corrects only the axes it can see and
              keeps the visual estimate for the rest.
            </p>
            <Tags
              items={[
                "15 Hz on each half",
                "every ICP refinement accepted",
                "about 0.3 s per map update",
              ]}
            />
          </div>
        </Split>

        <Stack
          label="What broke"
          title={
            <>
              Four bugs the simulator <em>found</em>
            </>
          }
          note="I rebuilt the competition arena in Isaac Sim with a bed that deforms when dug, then checked the map against ground truth."
        >
          <Reveal className="flex flex-col">
            {fixes.map((fix) => (
              <div key={fix.title} className="rule-top flex flex-wrap gap-x-8 gap-y-2 py-6">
                <div className="flex-[2_1_320px]">
                  <h3 className="heading-3">{fix.title}</h3>
                  <p className="mt-1 text-muted">{fix.text}</p>
                </div>
                <p className="mono flex-[1_1_200px] pt-1.5 text-muted">
                  {fix.measure}
                  <br />
                  <span className="text-[15px] text-ink">{fix.result}</span>
                </p>
              </div>
            ))}
          </Reveal>
        </Stack>

        <Closing>
          <ClosingColumn
            label="A model in the driver’s seat"
            title="A vision-language model makes the decisions"
          >
            <p className="text-muted">
              On top of the SLAM stack, NVIDIA’s Cosmos 3 Edge runs a whole
              simulated competition round. Each step it sees the rover’s camera
              and a status report built from the map, then picks one action.
            </p>
            <p className="text-muted">
              On an 8 GB RTX 4060 laptop, quantizing and compiling the model and
              letting it answer directly took it from 65% good decisions at 6.4
              s each to 88% at 0.73 s. A measured three-minute run completed one
              full dig-and-dump cycle with a mean pose error of 5 cm.
            </p>
          </ClosingColumn>
          <ClosingColumn label="Not done yet" title="A known bug I have not fixed">
            <p className="text-muted">
              In some runs, right after the first dump, the terrain map grows
              phantom piles and craters around the rover. In one, the berm
              measured 705,616 cm³ against 9,958 true.
            </p>
            <p className="text-muted">
              The likely cause is the fresh pile sitting inside the mapper’s
              drift window and biasing the height correction. It is the same
              family as the lock-in bug above, and it needs a fix in the terrain
              mapper. Next for accuracy: wheel odometry as the motion guess.
            </p>
          </ClosingColumn>
        </Closing>

        <NextCase current="lunabotics" />
      </main>
      <Footer />
    </>
  );
}
