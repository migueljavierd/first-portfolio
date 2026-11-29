import { profile } from '../data'
import { ArrowUpIcon } from './Icons'

const currentYear = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>
          © {currentYear} {profile.name}
        </p>
        <p className="text-[11px] font-medium uppercase tracking-[0.14em]">
          {profile.role}
        </p>
        <a
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] transition-colors hover:text-ink py-2"
          href="#top"
        >
          Back to top
          <ArrowUpIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
