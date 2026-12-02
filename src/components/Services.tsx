import { sections, services } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Services() {
  return (
    <section
      aria-labelledby="services-heading"
      className="scroll-mt-24 border-t border-line"
      id="services"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <Reveal>
          <SectionHeading {...sections.services} headingId="services-heading" />
        </Reveal>

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:gap-x-16 lg:gap-y-12">
          {services.map((service, index) => (
            <Reveal
              key={service.title}
              className="reveal-swivel"
              delay={index * 45}
              repeat
            >
              <article className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
                <p className="text-[11px] font-medium tracking-[0.16em] text-accent">
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-3 font-serif text-xl leading-tight text-ink sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                  {service.summary}
                </p>
                <ul className="mt-5 max-w-md space-y-2.5">
                  {service.examples.map((example) => (
                    <li
                      key={example}
                      className="flex gap-3 text-sm leading-relaxed text-muted"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-px w-3 shrink-0 bg-accent"
                      />
                      <span>{example}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
