import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[]): string {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = window.scrollY + 100
      let current = ''

      for (const id of ids) {
        const element = document.getElementById(id)

        if (element && element.getBoundingClientRect().top + window.scrollY <= offset) {
          current = id
        }
      }

      setActiveSection(current)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [ids])

  return activeSection
}
