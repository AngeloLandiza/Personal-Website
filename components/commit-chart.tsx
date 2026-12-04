/**
 * Commits per week to axiom4787/2024-Axiom, counted from its git history:
 * [mine, the rest of the team], weeks starting Jan 1, 2024.
 */
const weeks: [number, number][] = [
  [8, 0],
  [1, 0],
  [7, 1],
  [2, 9],
  [2, 5],
  [2, 14],
  [3, 9],
  [2, 6],
  [8, 3],
  [4, 9],
  [6, 4],
  [0, 0],
  [4, 1],
];

const PX_PER_COMMIT = 6;

export function CommitChart() {
  const mine = weeks.reduce((sum, [m]) => sum + m, 0);
  const team = weeks.reduce((sum, [, t]) => sum + t, 0);

  return (
    <div className="flex h-full flex-col justify-end gap-3 rounded-lg bg-sunken p-8">
      <div
        role="img"
        aria-label="Commits per week to the 2024 robot code, January to March. Mine are highest in early January, late February and the competition weeks."
        className="grid grid-cols-[repeat(13,minmax(0,1fr))] items-end gap-2"
      >
        {weeks.map(([m, t], i) => (
          <div key={i} className="flex h-[110px] flex-col justify-end gap-0.5">
            {t > 0 ? (
              <div className="rounded-[2px] bg-line-strong" style={{ height: t * PX_PER_COMMIT }} />
            ) : null}
            {m > 0 ? (
              <div className="rounded-[2px] bg-olive" style={{ height: m * PX_PER_COMMIT }} />
            ) : null}
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="rule-top mono grid grid-cols-[repeat(13,minmax(0,1fr))] gap-2 pt-2 text-muted"
      >
        <p className="col-span-4">Jan</p>
        <p className="col-span-4">Feb</p>
        <p className="col-span-5">Mar</p>
      </div>
      <div className="mono flex flex-wrap gap-x-5 gap-y-2">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-[2px] bg-olive" />
          my commits, {mine}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded-[2px] bg-line-strong" />
          the rest of the team, {team}
        </span>
      </div>
    </div>
  );
}
