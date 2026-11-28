import { useEffect, useState } from 'react'

export function useActiveSection(ids: readonly string[]): string {
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const updateActiveSection = () => {
      const documentHeight = document.documentElement.scrollHeight
      const viewportBottom = window.scrollY + window.innerHeight

      // The final section is short enough that the page cannot always scroll
      // far enough for its top to cross the usual threshold.
      if (documentHeight - viewportBottom < 100) {
        setActiveSection(ids[ids.length - 1] ?? '')
        return
      }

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
