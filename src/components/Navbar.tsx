import { useEffect, useRef, useState } from 'react'

import { navItems, profile } from '../data'
import { useActiveSection } from '../hooks/useActiveSection'
import { CloseIcon, MenuIcon } from './Icons'
import { ThemeToggle } from './ThemeToggle'

const SECTION_IDS = navItems.map((item) => item.id)

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)')

    const handleViewportChange = () => {
      if (desktopQuery.matches) {
        setIsMenuOpen(false)
      }
    }

    desktopQuery.addEventListener('change', handleViewportChange)
    return () => desktopQuery.removeEventListener('change', handleViewportChange)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20 lg:px-10">
        <a
          className="flex flex-col leading-none py-1.5"
          href="#top"
        >
          <span className="font-serif text-lg tracking-tight text-ink sm:text-xl">
            {profile.name}
          </span>
          <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-muted sm:block">
            Executive Assistant
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id

            return (
              <a
                key={item.id}
                aria-current={isActive ? 'location' : undefined}
                className={`border-b pb-0.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'border-accent text-ink'
                    : 'border-transparent text-muted hover:border-line hover:text-ink'
                }`}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            ref={menuButtonRef}
            aria-controls="mobile-navigation"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            type="button"
          >
            {isMenuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div
          className="border-t border-line bg-bg md:hidden"
          id="mobile-navigation"
        >
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-6xl px-5 py-2 sm:px-8"
          >
            <ul className="divide-y divide-line">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    aria-current={
                      activeSection === item.id ? 'location' : undefined
                    }
                    className="flex items-center justify-between py-4 font-serif text-2xl text-ink"
                    href={`#${item.id}`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className="text-base text-accent"
                    >
                      →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              className="my-4 inline-block text-sm text-accent underline decoration-1 underline-offset-4"
              href={`mailto:${profile.email}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {profile.email}
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
