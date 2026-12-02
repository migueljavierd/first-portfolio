import { experience, sections } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="scroll-mt-24 border-t border-line"
      id="experience"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <Reveal>
          <SectionHeading
            {...sections.experience}
            headingId="experience-heading"
          />
        </Reveal>

        <Reveal delay={70}>
          <ol className="mt-12 border-t border-line lg:mt-16">
            {experience.map((job) => (
              <li
                key={`${job.company}-${job.period}`}
                className="grid gap-4 border-b border-line py-9 md:grid-cols-[170px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[190px_minmax(0,1fr)] lg:py-10"
              >
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted md:pt-1">
                  {job.period}
                </p>

                <div>
                  <h3 className="font-serif text-2xl leading-tight text-ink">
                    {job.role}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                    {job.company}
                  </p>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                    {job.summary}
                  </p>
                  <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-4 text-sm leading-relaxed text-muted marker:text-accent">
                    {job.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
