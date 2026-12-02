import { assets, contact, profile, sections } from '../data'
import { ArrowDownIcon, ArrowRightIcon } from './Icons'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Contact() {
  return (
    <section
      aria-labelledby="contact-heading"
      className="scroll-mt-24 border-t border-line bg-surface"
      id="contact"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-20">
          <Reveal>
            <div>
              <SectionHeading {...sections.contact} headingId="contact-heading" />

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                {contact.body}
              </p>

              <a
                className="group mt-8 inline-flex max-w-full items-center gap-3 break-all py-2 font-serif text-[clamp(1.15rem,3.6vw,2.35rem)] leading-tight text-ink underline decoration-accent decoration-1 underline-offset-[6px] transition-colors hover:text-accent"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
                <ArrowRightIcon className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="lg:pt-14">
              <dl className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="border-b border-border py-4 first:pt-0">
                <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                  {contact.emailLabel}
                </dt>
                <dd className="mt-1.5 text-sm">
                  <a
                    className="break-all text-ink underline decoration-border underline-offset-4 transition-colors hover:text-primary py-1 inline-block"
                    href={`mailto:${profile.email}`}
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>

              <div className="border-b border-border py-4">
                <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                  {contact.locationLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-ink">{profile.location}</dd>
              </div>

              <div className="py-4 last:pb-0">
                <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                  {contact.resumeLabel}
                </dt>
                <dd className="mt-1.5 text-sm">
                  <a
                    className="inline-flex items-center gap-2 text-ink underline decoration-border underline-offset-4 transition-colors hover:text-primary py-2"
                    download={assets.resumeFileName}
                    href={assets.resume}
                  >
                    {contact.resumeNote}
                    <ArrowDownIcon className="h-4 w-4" />
                  </a>
                </dd>
              </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
