import { sections, toolGroups } from '../data'
import { Reveal } from './Reveal'
import { SectionHeading } from './SectionHeading'

export function Tools() {
  return (
    <section
      aria-labelledby="tools-heading"
      className="scroll-mt-24 border-t border-line"
      id="tools"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
        <Reveal>
          <SectionHeading {...sections.tools} headingId="tools-heading" />
        </Reveal>

        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {toolGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 45}>
              <div className="border-t border-line pt-5">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent">
                  {group.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-ink"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
