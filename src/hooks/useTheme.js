import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'navnit-theme'

/**
 * Dark-first theme hook. Persists the choice in localStorage and mirrors
 * it onto <html data-theme="dark|light">, which the Tailwind custom
 * variant and the CSS variables in index.css read from.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark'
    return window.localStorage.getItem(STORAGE_KEY) || 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem(STORAGE_KEY, theme)
    // Keep the browser chrome / status-bar color in sync with the theme.
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#090909' : '#f8fafc')
  }, [theme])

  const toggle = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  return { theme, toggle }
}
