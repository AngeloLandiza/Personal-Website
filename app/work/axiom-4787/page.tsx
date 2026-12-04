import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { CommitChart } from "@/components/commit-chart";
import { FieldDiagram } from "@/components/field-diagram";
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
  title: "A competition robot, then its autonomy",
  description:
    "Three seasons programming FRC Team 4787 Axiom’s swerve-drive robot, and a side project to make it drive itself: a simulator, a LIDAR obstacle pipeline, a replanning path planner and an RL agent.",
};

const autonomy = [
  {
    title: "Sense",
    text: "A simulated 2D LIDAR, ray-cast through a Box2D model of the field.",
  },
  {
    title: "Detect",
    text: "Scan points are clustered with DBSCAN, then each cluster is fitted with an L-shape to recover a rectangle.",
  },
  {
    title: "Plan",
    text: "Obstacles are inflated by the robot’s radius into an occupancy grid. D* Lite replans as the grid changes.",
  },
  {
    title: "Follow",
    text: "A Ramsete controller tracks the trajectory, alongside a Python implementation of PathPlanner-style paths.",
  },
  {
    title: "Learn",
    text: "A PPO agent in a custom Gymnasium environment learns the last few metres: picking up a game piece in under two seconds on average.",
  },
];

export default function Axiom() {
  return (
    <>
      <Nav variant="case" />
      <main>
        <CaseHeader
          label="Case study · 2022 — 2025"
          title={
            <>
              A competition robot, then its <em>autonomy</em>
            </>
          }
          lead="Three seasons programming the swerve-drive robot of FRC Team 4787 Axiom, and a long side project to make it drive itself: a simulator, a LIDAR obstacle pipeline, a replanning path planner and a reinforcement-learning agent."
          meta={[
            {
              term: "My role",
              detail: "Programming lead and mentor. I wrote the drivetrain and autonomous code.",
            },
            { term: "Team", detail: "FRC Team 4787 Axiom, Chicago. Competing since 2013." },
            {
              term: "Stack",
              detail:
                "Java, WPILib, YAGSL and PathPlanner on the robot. Python, PyTorch and Gymnasium off it.",
            },
            {
              term: "Code",
              detail: (
                <>
                  <a
                    href="https://github.com/axiom4787/2024-Axiom"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    axiom4787/2024-Axiom
                  </a>
                  <br />
                  <a
                    href="https://github.com/AngeloLandiza/LIDARswerveRL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link"
                  >
                    AngeloLandiza/LIDARswerveRL
                  </a>
                </>
              ),
            },
          ]}
        />

        <section aria-label="Autonomous paths and commit history" className="wrap pt-16">
          <div
            className="grid gap-6"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))" }}
          >
            <figure className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-lg bg-sunken">
                <FieldDiagram labelled />
              </div>
              <figcaption className="mono text-muted">
                The three-piece autonomous routine from the 2024 robot, drawn
                from its PathPlanner files on a simplified field.
              </figcaption>
            </figure>
            <figure className="flex flex-col gap-3">
              <div className="flex-1">
                <CommitChart />
              </div>
              <figcaption className="mono text-muted">
                Commits per week to the 2024 robot code. The last two bars on my
                side are the weeks of the Wisconsin and Midwest regionals.
              </figcaption>
            </figure>
          </div>
        </section>

        <Split
          label="The 2024 season"
          title={
            <>
              From <span className="whitespace-nowrap">1–9</span> to{" "}
              <span className="whitespace-nowrap">6–4</span> in ten <em>days</em>
            </>
          }
        >
          <div className="flex max-w-[68ch] flex-col gap-4">
            <p>
              I set up and tuned the swerve drive that season on YAGSL: module
              offsets, heading control, field-relative teleop, and PID gains
              that could be changed live from the dashboard. Every commit to the
              swerve subsystem is mine, and so are the autonomous routines,
              seven of them, built in PathPlanner and checked in simulation
              first.
            </p>
            <p>
              At the Wisconsin Regional we went 1–9 and ranked 53rd of 54.
              Between events the robot moved to a new mechanism iteration, and I
              rewrote the code for it in two days. At the Midwest Regional, ten
              days after Wisconsin, we went 6–4 and finished qualification 15th
              of 50.
            </p>
            <p className="text-muted">
              The mechanism was the team’s work. The code turnaround was mine.
            </p>
          </div>
        </Split>

        <section aria-label="Season in numbers" className="wrap pt-16">
          <Reveal>
            <StatRow
              stats={[
                { value: "49 of 110", label: "commits to the 2024 robot, the most on the team" },
                { value: "12 of 12", label: "commits to the swerve subsystem" },
                { value: "7", label: "autonomous routines, up to three pieces" },
                { value: "15th of 50", label: "at the Midwest Regional, after 53rd of 54" },
              ]}
            />
          </Reveal>
        </section>

        <Stack
          label="Off the robot"
          title={
            <>
              Trying to make it drive <em>itself</em>
            </>
          }
          note="I taught myself reinforcement learning to build this. The stack below runs in simulation."
        >
          <Reveal>
            <Steps steps={autonomy} />
          </Reveal>
          <Tags
            items={[
              "PyTorch",
              "Gymnasium",
              "Box2D",
              "MuJoCo",
              "PPO",
              "Stable-Baselines3",
              "TensorRT export",
            ]}
          />
        </Stack>

        <Closing>
          <ClosingColumn label="Teaching it" title="Twelve programmers, then seventeen interns">
            <p className="text-muted">
              As programming lead I mentored 12 students and ran code review
              through Git and in person. In summer 2025 I led a robotics
              internship for Chicago Public Schools: 17 high-school students,
              with a curriculum I wrote on robot programming, computer vision
              and autonomous navigation.
            </p>
          </ClosingColumn>
          <ClosingColumn label="Not done yet" title="What I would do next">
            <ul className="flex list-disc flex-col gap-2 pl-5 text-muted">
              <li>
                Run the whole stack on the real robot, with a real LIDAR and
                real wheel slip. That is the honest test.
              </li>
              <li>
                Carry the same questions to a larger scale, which is what I am
                doing in{" "}
                <Link href="/work/lunabotics" className="link">
                  Lunabotics
                </Link>
                .
              </li>
            </ul>
          </ClosingColumn>
        </Closing>

        <NextCase current="axiom-4787" />
      </main>
      <Footer />
    </>
  );
}
