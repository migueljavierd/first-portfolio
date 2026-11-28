import { sections, toolGroups } from '../data'
import { SectionHeading } from './SectionHeading'

export function Tools() {
  return (
    <section
      aria-labelledby="tools-heading"
      className="scroll-mt-24 border-t border-line"
      id="tools"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <SectionHeading {...sections.tools} headingId="tools-heading" />

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {toolGroups.map((group) => (
            <div key={group.title} className="border-t border-line pt-5">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                {group.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
