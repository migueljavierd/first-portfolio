import type { SectionContent } from '../data'

type SectionHeadingProps = SectionContent & {
  headingId: string
}

export function SectionHeading({
  index,
  label,
  title,
  intro,
  headingId,
}: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-7 bg-line" />
        <span>{label}</span>
      </p>
      <h2
        className="mt-4 font-serif text-[clamp(2rem,4.4vw,3rem)] leading-[1.08] tracking-[-0.01em] text-ink"
        id={headingId}
      >
        {title}
      </h2>
      {intro ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {intro}
        </p>
      ) : null}
    </header>
  )
}
