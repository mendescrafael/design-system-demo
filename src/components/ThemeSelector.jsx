import { useEffect, useState } from 'react'
import { Icon } from './Icon.jsx'

const STORAGE_KEY = 'design-system-demo-theme'

const options = [
  { id: 'light', label: 'Claro', icon: 'sun' },
  { id: 'dark', label: 'Escuro', icon: 'moon' },
  { id: 'system', label: 'Sistema', icon: 'monitor' },
]

function getStoredTheme() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return options.some((option) => option.id === stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

function resolveTheme(preference) {
  if (preference !== 'system') return preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(preference) {
  const resolved = resolveTheme(preference)
  const root = document.documentElement

  root.dataset.theme = resolved
  root.dataset.themePreference = preference
  root.style.colorScheme = resolved

  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  metaThemeColor?.setAttribute('content', resolved === 'dark' ? '#001e2b' : '#fafafa')
}

export function ThemeSelector() {
  const [theme, setTheme] = useState(getStoredTheme)

  useEffect(() => {
    applyTheme(theme)

    try {
      window.localStorage.setItem(STORAGE_KEY, theme)
    } catch {
      // O tema continua funcionando durante a sessão mesmo sem persistência disponível.
    }

    if (theme !== 'system') return undefined

    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleSystemThemeChange = () => applyTheme('system')
    media.addEventListener('change', handleSystemThemeChange)

    return () => media.removeEventListener('change', handleSystemThemeChange)
  }, [theme])

  return (
    <div
      className="inline-flex h-12 shrink-0 items-center gap-1 rounded-full bg-surface p-1 shadow-xs"
      role="group"
      aria-label="Tema da interface"
    >
      {options.map((option) => {
        const active = theme === option.id

        return (
          <button
            key={option.id}
            type="button"
            className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold transition ${
              active
                ? 'bg-secondary text-white shadow-xs dark:bg-accent dark:text-primary'
                : 'text-text-secondary/70 hover:bg-secondary/7 hover:text-text-primary dark:hover:bg-white/8'
            }`}
            onClick={() => setTheme(option.id)}
            aria-pressed={active}
            aria-label={`Tema ${option.label.toLowerCase()}`}
            title={`Tema ${option.label.toLowerCase()}`}
          >
            <Icon name={option.icon} size={17} />
            <span className="hidden 2xl:inline">{option.label}</span>
          </button>
        )
      })}
    </div>
  )
}
