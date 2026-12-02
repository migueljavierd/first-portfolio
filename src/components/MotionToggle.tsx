import { useTheme } from '../theme/theme'

export function MotionToggle() {
  const { motionEnabled, toggleMotion } = useTheme()
  const label = motionEnabled ? 'Turn animations off' : 'Turn animations on'

  return (
    <button
      aria-label={label}
      aria-pressed={motionEnabled}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line transition-colors hover:border-ink sm:h-10 sm:w-10 ${
        motionEnabled ? 'bg-ink text-bg' : 'bg-surface text-muted'
      }`}
      onClick={toggleMotion}
      title={label}
      type="button"
    >
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        focusable="false"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12a8 8 0 1 0 2.34-5.66L4 8.5M4 4v4.5h4.5"
        />
        <path strokeLinecap="round" d="M12 8v4l2.5 1.5" />
      </svg>
      <span className="sr-only">{label}</span>
    </button>
  )
}
