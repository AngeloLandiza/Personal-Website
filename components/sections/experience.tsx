import { experience } from "@/lib/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading, Tags } from "@/components/ui";

export function Experience() {
  return (
    <section id="experience" className="wrap section flex flex-wrap gap-12">
      <Reveal className="flex flex-[4_1_280px] flex-col gap-3">
        <SectionHeading label="Experience">
          Where I have <em>worked</em>
        </SectionHeading>
        <p className="mt-2 max-w-[36ch] text-muted">
          Production AI systems at Morningstar. Before that, building and
          teaching robotics with Chicago Public Schools.
        </p>
      </Reveal>
      <div className="flex min-w-0 flex-[8_1_600px] flex-col">
        {experience.map((role) => (
          <Reveal key={`${role.company}-${role.period}`}>
            <article className="rule-top flex flex-wrap gap-x-6 gap-y-2 py-8">
              <p className="mono mt-1 flex-[0_0_150px] text-walnut">{role.period}</p>
              <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
                <div>
                  <h3 className="heading-3">{role.title}</h3>
                  <p className="mt-0.5 text-muted">
                    {role.company} · {role.location}
                    {role.note ? ` · ${role.note}` : ""}
                  </p>
                </div>
                {role.stats ? (
                  <dl
                    className="grid gap-4"
                    style={{ gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))" }}
                  >
                    {role.stats.map((stat) => (
                      <div key={stat.value} className="flex flex-col-reverse gap-1 rounded-md bg-raised p-4">
                        <dt className="body-sm text-muted">{stat.label}</dt>
                        <dd className="heading-2">{stat.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <ul className="flex list-disc flex-col gap-2 pl-5">
                  {role.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 32)}>{bullet}</li>
                  ))}
                </ul>
                {role.stack ? <Tags items={role.stack} /> : null}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
