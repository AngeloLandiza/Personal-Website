/**
 * The 2024 robot's three-piece autonomous routine, drawn from its PathPlanner
 * files (axiom4787/2024-Axiom, src/main/deploy/pathplanner). Units are
 * centimetres on the field, with the alliance wall at x = 0.
 */

const paths = [
  "M134 270 C144 270 260 268 290 268 C322 268 222 270 130 270",
  "M134 270 C144 270 172 145 264 126 C352 109 272 235 134 270",
  "M134 270 C119 358 268 511 261 409 C251 261 173 322 134 270",
];

const pieces = [121, 266, 411];

export function FieldDiagram({ labelled = false }: { labelled?: boolean }) {
  return (
    <svg
      role="img"
      aria-label="Field diagram: the robot starts at the speaker and runs three out-and-back paths to three game pieces"
      viewBox={labelled ? "0 20 620 460" : "0 80 620 380"}
      preserveAspectRatio={labelled ? undefined : "xMidYMid slice"}
      className="block h-full w-full"
    >
      <line x1="3" y1="0" x2="3" y2="821" stroke="#7d7261" strokeWidth="6" />
      <path d="M3 215 L92 245 L92 295 L3 325 Z" fill="#26221c" stroke="#7d7261" strokeWidth="2" />
      {pieces.map((y) => (
        <circle key={y} cx="290" cy={y} r="18" fill="none" stroke="#c9a074" strokeWidth="5" />
      ))}
      {paths.map((d) => (
        <path key={d} d={d} fill="none" stroke="#b4bf8a" strokeWidth="4" strokeLinecap="round" />
      ))}
      <rect x="99" y="235" width="70" height="70" rx="8" fill="#1c1915" stroke="#f0e8d9" strokeWidth="3" />
      {labelled ? (
        <g fontFamily="DM Mono, monospace" fontSize="15" fill="#b3a78f">
          <text x="14" y="352">speaker</text>
          <text x="100" y="224">start</text>
          <text x="322" y="126">game piece</text>
          <text x="462" y="430">1 m</text>
          <line x1="440" y1="440" x2="540" y2="440" stroke="#f0e8d9" strokeWidth="2" />
        </g>
      ) : null}
    </svg>
  );
}
