/**
 * Site content. Short, structured copy lives here; longer prose with inline
 * links lives beside its markup in components/sections and app/work.
 */

export const site = {
  name: "Angelo Francis Landiza",
  shortName: "Angelo Landiza",
  role: "Software Engineer",
  tagline: "Mapping, autonomy and applied AI",
  location: "Chicago, IL",
  email: "angelofrancislandiza@gmail.com",
  github: "https://github.com/AngeloLandiza",
  linkedin: "https://www.linkedin.com/in/angelo-landiza/",
  resume: "/Angelo-Landiza-Resume.pdf",
  // Custom domain (used for SEO metadata, sitemap, and robots).
  url: "https://alandiza.tech",
  description:
    "Angelo Landiza builds mapping and robot-autonomy software and ships AI systems at Morningstar. Data Science student at the University of Illinois Chicago, building with Claude Code and AI agents.",
};

export const now = {
  label: "Now · Dec 2026",
  items: [
    {
      title: "Replay Room",
      text: "My entry for the PICO Space Program hackathon, due Feb 1, 2027.",
    },
    {
      title: "Morningstar",
      text: "Shipping AI platform features alongside a full course load.",
    },
    {
      title: "Lunabotics",
      text: "Mapping and obstacle detection for a lunar excavation rover.",
    },
  ],
};

export type Stat = { value: string; label: string };

export type Role = {
  company: string;
  title: string;
  period: string;
  location: string;
  note?: string;
  stats?: Stat[];
  bullets: string[];
  stack?: string[];
};

export const experience: Role[] = [
  {
    company: "Morningstar",
    title: "Software engineer intern",
    period: "Mar 2026 — now",
    location: "Chicago",
    note: "extended through the fall term",
    stats: [
      {
        value: "Under a minute",
        label: "for a data-collection cycle that took about five weeks",
      },
      {
        value: "2,000+ users",
        label: "on the platform I ship features for, in 5 offices",
      },
      {
        value: "CEO and CTO",
        label: "saw the metric prototype I co-built",
      },
    ],
    bullets: [
      "Own the v2 rewrite of the team’s AI rule builder. Analysts write a data-quality rule in plain English and a five-stage pipeline turns it into an executable config. The LLM only proposes structure; evidence grounding, type checks and a deterministic compiler do the rest.",
      "Built its evaluation harness, which grades output by semantic equivalence to hand-parsed ground truth and requires a refusal on underspecified prompts.",
      "Cut a manual JSON build-and-test cycle of about five weeks to under a minute with UI-driven pipeline configuration, across 1,000+ financial documents per workflow.",
      "Ship UI features and REST APIs for Illume 2.0, a RAG document-extraction platform serving 2,000+ non-technical users across 5 global offices.",
      "Architected auto-scaling AWS infrastructure (CDK, Fargate, ALB, DynamoDB) for a full-stack RAG chatbot, and the core of a regression suite that computes recall and F1 across pipeline variants.",
    ],
    stack: ["Python", "TypeScript", "AWS CDK", "ECS Fargate", "Kubernetes", "RAG"],
  },
  {
    company: "CPS Office of Computer Science",
    title: "Lead summer robotics programming intern",
    period: "Jun — Jul 2025",
    location: "Chicago",
    bullets: [
      "Directed a high-school robotics internship, assigning 17 students to projects that improved FRC and FTC robot performance.",
      "Developed the curriculum: robotics programming, computer vision and autonomous navigation.",
    ],
  },
  {
    company: "CPS Office of Computer Science",
    title: "Summer robotics programming intern",
    period: "Jun 2023 — Jul 2024",
    location: "Chicago",
    bullets: [
      "Built Java software with WPILib for an autonomous swerve-drive FRC robot.",
      "Implemented a random maze generator solved with A*, and a neural network from scratch in Python.",
    ],
  },
];

export type MoreWork = {
  title: string;
  description: string;
  meta: string;
  href: string;
};

export const moreWork: MoreWork[] = [
  {
    title: "Ghostmap",
    description:
      "The first, cloud version of RoomMapper: an API on Vercel with Postgres, Cloud Storage and realtime mapping parties, plus a React and three.js dashboard",
    meta: "2026",
    href: "https://github.com/AngeloLandiza/ghostmap-backend",
  },
  {
    title: "T.A.U.I — train and Uber integration",
    description:
      "Entry in Uber’s 2023 Global Hackathon: multimodal routes that pair train lines with pre-filled Uber rides for the first and last mile",
    meta: "2023",
    href: "https://github.com/AngeloLandiza/T.A.U.I-Train-And-Uber-Integration",
  },
  {
    title: "AutoPID",
    description:
      "Automated PID tuning lab comparing genetic algorithms, reinforcement learning and heuristics on simulated motors",
    meta: "Python",
    href: "https://github.com/AngeloLandiza/AutoPID",
  },
  {
    title: "FTCYOLOV8",
    description:
      "YOLOv8 training pipeline for FTC game elements, exported to TFLite and ONNX for on-robot inference",
    meta: "Python",
    href: "https://github.com/AngeloLandiza/FTCYOLOV8",
  },
  {
    title: "Retail arbitrage scraper",
    description:
      "A local tool that scrapes clearance listings with Playwright and scores each one by resale ROI",
    meta: "Node.js",
    href: "https://github.com/AngeloLandiza/Retail-Arb-Scraper",
  },
];

export const education = {
  school: "University of Illinois Chicago",
  degree:
    "B.S. in Data Science with a Computer Science concentration. Minor in Management Information Systems.",
  period: "Expected May 2028",
};

export const background = [
  {
    period: education.period,
    title: education.school,
    text: education.degree,
  },
  {
    period: "2022 — 2025",
    title: "Programming lead and mentor",
    text: "FRC Team 4787 Axiom. Mentored 12 programmers, ran code review through Git and in person, and built swerve-drive simulations.",
  },
  {
    period: "2026",
    title: "FIRST volunteer",
    text: "Lead queuer at the FIRST Tech Challenge Chicago Meet 1 (Northside), directing the queuing team.",
  },
];

export const coursework = {
  groups: [
    {
      label: "AI and machine learning",
      items: ["CS 411 · Artificial intelligence", "CS 412 · Machine learning"],
      note: "Planned for spring 2027: introduction to robotics and AI agent engineering.",
    },
    {
      label: "Math and statistics",
      items: [
        "MATH 210 · Calculus III",
        "Linear algebra",
        "CS 151 · Discrete math",
        "IE 342 · Probability and statistics",
        "STAT 382 · Statistical methods",
        "STAT 481 · Applied statistics",
        "IDS 435 · Optimization",
      ],
    },
    {
      label: "Computer science",
      items: [
        "CS 251 · Data structures",
        "CS 342 · Software design",
        "CS 211 · Programming practicum",
      ],
    },
  ],
};

export const tools: { label: string; items: string[] }[] = [
  {
    label: "Building with AI",
    items: [
      "Claude Code",
      "Agent orchestration",
      "Cursor",
      "GitHub Copilot",
      "RAG",
      "LLM evaluation",
    ],
  },
  {
    label: "Robotics and mapping",
    items: ["ROS 2", "RTAB-Map", "RealSense", "ARKit", "OpenCV", "WPILib", "PathPlanner"],
  },
  {
    label: "Machine learning",
    items: ["PyTorch", "TensorFlow", "Gymnasium", "MuJoCo", "YOLOv8", "Model quantization"],
  },
  {
    label: "Languages and infrastructure",
    items: [
      "Python",
      "TypeScript",
      "Java",
      "C/C++",
      "AWS CDK",
      "DynamoDB",
      "Kubernetes",
      "CI/CD",
    ],
  },
];

/** Case studies, in reading order. Each links to the next. */
export const caseStudies = [
  { slug: "replay-room", title: "Replay Room" },
  { slug: "lunabotics", title: "Mapping a lunar arena with one depth camera" },
  { slug: "axiom-4787", title: "A competition robot, then its autonomy" },
] as const;
