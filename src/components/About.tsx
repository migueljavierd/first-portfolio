import { about, sections } from '../data'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section aria-labelledby="about-heading" className="scroll-mt-24" id="about">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <SectionHeading {...sections.about} headingId="about-heading" />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <div className="max-w-2xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <aside aria-label="Professional details">
            <dl className="border-t border-line">
              {about.details.map((detail) => (
                <div
                  key={detail.label}
                  className="border-b border-line py-4"
                >
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                    {detail.label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  )
}
