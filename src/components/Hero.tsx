import { assets, hero, heroStats, profile } from '../data'
import { ArrowDownIcon, ArrowRightIcon } from './Icons'
import { Reveal } from './Reveal'

export function Hero() {
  return (
    <section className="border-b border-line" id="top">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-12 sm:px-8 sm:pt-20 lg:px-10 lg:pt-24 lg:pb-16">
        <div className="hero-enter grid gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center lg:gap-16">
          <div>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              <span className="text-ink">{profile.name}</span>
              <span aria-hidden="true" className="hidden text-line sm:inline">
                /
              </span>
              <span className="basis-full sm:basis-auto">{profile.role}</span>
            </p>

            <h1 className="mt-5 max-w-4xl font-serif text-[clamp(2.65rem,7vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.015em] text-ink">
              {hero.titleBefore}
              <em className="italic text-accent">{hero.titleAccent}</em>
              {hero.titleAfter}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              {hero.intro}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-medium text-bg shadow-sm transition-all hover:bg-accent hover:shadow-md"
                href={`mailto:${profile.email}`}
              >
                {hero.primaryCta}
                <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none" />
              </a>
              <a
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-ink shadow-sm transition-all hover:border-ink hover:bg-surface"
                download={assets.resumeFileName}
                href={assets.resume}
              >
                {hero.secondaryCta}
                <ArrowDownIcon className="h-4 w-4 transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none" />
              </a>
            </div>
          </div>

          <Reveal className="portrait-reveal mx-auto w-44 sm:w-52 lg:mx-0 lg:w-full lg:max-w-[260px]" delay={100}>
            <img
              alt={`Portrait of ${profile.name}`}
              className="aspect-square w-full rounded-full border border-border bg-card object-cover shadow-sm"
              decoding="async"
              height="828"
              src={assets.portrait}
              width="828"
            />
            <p className="mt-4 text-center text-[10px] font-medium uppercase tracking-[0.16em] text-muted lg:text-left">
              {profile.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <dl className="mt-12 grid gap-6 border-t border-line pt-7 sm:grid-cols-3 sm:gap-8 lg:mt-16">
            {heroStats.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 80}>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-2">
                    <span className="block font-serif text-2xl leading-tight text-ink">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-muted">
                      {stat.detail}
                    </span>
                  </dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
