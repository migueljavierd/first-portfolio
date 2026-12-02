import { createContext, useContext } from 'react'

export type ThemePreference = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'
export type MotionPreference = 'system' | 'on' | 'off'

export type ThemeContextValue = {
  theme: ThemePreference
  resolvedTheme: ResolvedTheme
  setTheme: (theme: ThemePreference) => void
  motionPreference: MotionPreference
  motionEnabled: boolean
  toggleMotion: () => void
}

export const THEME_STORAGE_KEY = 'theme'
export const MOTION_STORAGE_KEY = 'motion'

export const ThemeContext = createContext<ThemeContextValue | null>(null)

export function isThemePreference(value: string | null): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system'
}

export function isMotionPreference(value: string | null): value is MotionPreference {
  return value === 'system' || value === 'on' || value === 'off'
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}
