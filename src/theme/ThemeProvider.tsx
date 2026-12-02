import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import {
  isMotionPreference,
  isThemePreference,
  MOTION_STORAGE_KEY,
  THEME_STORAGE_KEY,
  ThemeContext,
} from './theme'
import type {
  MotionPreference,
  ResolvedTheme,
  ThemeContextValue,
  ThemePreference,
} from './theme'

type ThemeProviderProps = {
  children: ReactNode
}

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') {
    return 'light'
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getStoredTheme(): ThemePreference {
  if (typeof window === 'undefined') {
    return 'system'
  }

  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isThemePreference(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

function getSystemReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function getStoredMotion(): MotionPreference {
  if (typeof window === 'undefined') {
    return 'system'
  }

  try {
    const stored = window.localStorage.getItem(MOTION_STORAGE_KEY)
    return isMotionPreference(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemePreference>(getStoredTheme)
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(getSystemTheme)
  const [motionPreference, setMotionPreference] =
    useState<MotionPreference>(getStoredMotion)
  const [systemReducesMotion, setSystemReducesMotion] =
    useState(getSystemReducedMotion)

  const resolvedTheme: ResolvedTheme =
    theme === 'system' ? systemTheme : theme
  const motionEnabled =
    motionPreference === 'on' ||
    (motionPreference === 'system' && !systemReducesMotion)

  const setTheme = useCallback((nextTheme: ThemePreference) => {
    setThemeState(nextTheme)

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    } catch {
      // The selected theme still applies for this session.
    }
  }, [])

  const toggleMotion = useCallback(() => {
    const nextMotion: MotionPreference = motionEnabled ? 'off' : 'on'
    setMotionPreference(nextMotion)

    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, nextMotion)
    } catch {
      // The selected motion preference still applies for this session.
    }
  }, [motionEnabled])

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setSystemReducesMotion(event.matches)
    }

    mediaQuery.addEventListener('change', handleChange)
    motionQuery.addEventListener('change', handleMotionChange)
    return () => {
      mediaQuery.removeEventListener('change', handleChange)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', resolvedTheme === 'dark')
    root.style.colorScheme = resolvedTheme

    const themeColor = document.querySelector('meta[name="theme-color"]')
    themeColor?.setAttribute(
      'content',
      resolvedTheme === 'dark' ? '#11100e' : '#f4f1e9',
    )
  }, [resolvedTheme])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('motion-enabled', motionEnabled)
    root.classList.toggle('motion-disabled', !motionEnabled)
  }, [motionEnabled])

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        setThemeState(
          isThemePreference(event.newValue) ? event.newValue : 'system',
        )
      }

      if (event.key === MOTION_STORAGE_KEY) {
        setMotionPreference(
          isMotionPreference(event.newValue) ? event.newValue : 'system',
        )
      }
    }

    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      motionPreference,
      motionEnabled,
      toggleMotion,
    }),
    [theme, resolvedTheme, setTheme, motionPreference, motionEnabled, toggleMotion],
  )

  return <ThemeContext value={value}>{children}</ThemeContext>
}
