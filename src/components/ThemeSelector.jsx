import { useEffect, useRef, useState } from 'react'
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
  const themeColorVariable = resolved === 'dark' ? '--palette-dark-background' : '--palette-light-background'
  const themeColor = window.getComputedStyle(root).getPropertyValue(themeColorVariable).trim()
  if (themeColor) metaThemeColor?.setAttribute('content', themeColor)
}

export function ThemeSelector() {
  const [theme, setTheme] = useState(getStoredTheme)
  const [open, setOpen] = useState(false)
  const selectorRef = useRef(null)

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

  useEffect(() => {
    if (!open) return undefined

    const handlePointerDown = (event) => {
      if (!selectorRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const selected = options.find((option) => option.id === theme) ?? options[2]

  return (
    <div className="relative shrink-0" ref={selectorRef}>
      <button
        type="button"
        className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-surface px-3 text-sm font-semibold text-text-primary shadow-xs transition hover:bg-background"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tema da interface: ${selected.label.toLowerCase()}`}
        title={`Tema: ${selected.label.toLowerCase()}`}
        onClick={() => setOpen((current) => !current)}
      >
        <Icon name={selected.icon} size={17} />
        <Icon
          name="chevronDown"
          size={15}
          className={`text-text-secondary/55 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-14 rounded-md bg-surface p-1 shadow-lg"
          role="menu"
          aria-label="Selecionar tema"
        >
          {options.map((option) => {
            const active = theme === option.id

            return (
              <button
                key={option.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                aria-label={`Tema ${option.label.toLowerCase()}`}
                title={`Tema: ${option.label.toLowerCase()}`}
                className={`focus-ring grid h-10 w-full place-items-center rounded-sm transition ${
                  active
                    ? 'bg-selection text-selection-contrast shadow-xs'
                    : 'text-text-secondary/75 hover:bg-background hover:text-text-primary'
                }`}
                onClick={() => {
                  setTheme(option.id)
                  setOpen(false)
                }}
              >
                <Icon name={option.icon} size={17} />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
