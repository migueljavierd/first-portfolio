import type { ComponentType } from 'react'

import type { ThemePreference } from '../theme/theme'
import { useTheme } from '../theme/theme'

function SunIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="12" cy="12" r="4" />
      <path
        strokeLinecap="round"
        d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4m12 12 1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4l1.4-1.4m12-12 1.4-1.4"
      />
    </svg>
  )
}

function SystemIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <rect x="3" y="4" width="18" height="12" rx="1.5" />
      <path strokeLinecap="round" d="M9 20h6M12 16v4" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-3.5 w-3.5"
      fill="none"
      focusable="false"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"
      />
    </svg>
  )
}

const themeOptions: {
  value: ThemePreference
  label: string
  Icon: ComponentType
}[] = [
  { value: 'light', label: 'Light theme', Icon: SunIcon },
  { value: 'system', label: 'System theme', Icon: SystemIcon },
  { value: 'dark', label: 'Dark theme', Icon: MoonIcon },
]

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <div
      aria-label="Color theme"
      className="inline-flex items-center gap-0.5 rounded-full border border-line bg-surface p-1"
      role="group"
    >
      {themeOptions.map((option) => {
        const { value, label, Icon } = option
        const isActive = theme === value

        return (
          <button
            key={value}
            aria-pressed={isActive}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-10 sm:w-10 ${
              isActive
                ? 'bg-ink text-bg'
                : 'text-muted hover:text-ink'
            }`}
            onClick={() => setTheme(value)}
            title={label}
            type="button"
          >
            <Icon />
            <span className="sr-only">{label}</span>
          </button>
        )
      })}
    </div>
  )
}
