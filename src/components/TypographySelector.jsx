import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'

export const TYPOGRAPHY_STORAGE_KEY = 'design-system-demo-typography'

export const TYPOGRAPHY_PRESETS = [
  {
    id: 'ubuntu',
    label: 'Ubuntu',
    families: {
      heading: 'Ubuntu',
      body: 'Ubuntu Sans',
      mono: 'Ubuntu Sans Mono',
    },
    previewFamily: '"Ubuntu Sans", sans-serif',
  },
  {
    id: 'montserrat',
    label: 'Montserrat',
    families: {
      heading: 'Montserrat',
      body: 'Inter',
      mono: 'JetBrains Mono',
    },
    previewFamily: 'Inter, sans-serif',
  },
]

function getStoredTypography() {
  if (typeof window === 'undefined') return TYPOGRAPHY_PRESETS[0].id

  try {
    const stored = window.localStorage.getItem(TYPOGRAPHY_STORAGE_KEY)
    return TYPOGRAPHY_PRESETS.some((preset) => preset.id === stored)
      ? stored
      : TYPOGRAPHY_PRESETS[0].id
  } catch {
    return TYPOGRAPHY_PRESETS[0].id
  }
}

function applyTypography(typography) {
  if (typeof document === 'undefined') return
  document.documentElement.dataset.typography = typography
}

export function TypographySelector() {
  const [typography, setTypography] = useState(getStoredTypography)
  const [open, setOpen] = useState(false)
  const selectorRef = useRef(null)

  useEffect(() => {
    applyTypography(typography)

    try {
      window.localStorage.setItem(TYPOGRAPHY_STORAGE_KEY, typography)
    } catch {
      // A tipografia continua funcional durante a sessão mesmo sem persistência disponível.
    }
  }, [typography])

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

  const selected = TYPOGRAPHY_PRESETS.find((preset) => preset.id === typography)
    ?? TYPOGRAPHY_PRESETS[0]

  return (
    <div className="relative shrink-0" ref={selectorRef}>
      <button
        type="button"
        className="focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full bg-surface px-3 text-sm font-semibold text-text-primary shadow-xs transition hover:bg-background"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tipografia: ${selected.label}`}
        title={`Tipografia: ${selected.label}`}
        onClick={() => setOpen((current) => !current)}
      >
        <span aria-hidden="true" className="font-heading text-sm font-bold">Aa</span>
        <Icon
          name="chevronDown"
          size={15}
          className={`text-text-secondary/55 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-48 rounded-md bg-surface p-1 shadow-lg"
          role="menu"
          aria-label="Selecionar tipografia"
        >
          {TYPOGRAPHY_PRESETS.map((preset) => {
            const active = typography === preset.id

            return (
              <button
                key={preset.id}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                className={`focus-ring flex h-11 w-full items-center gap-3 rounded-sm px-3 text-left transition ${
                  active
                    ? 'bg-selection text-selection-contrast shadow-xs'
                    : 'text-text-secondary/75 hover:bg-background hover:text-text-primary'
                }`}
                onClick={() => {
                  setTypography(preset.id)
                  setOpen(false)
                }}
              >
                <span
                  aria-hidden="true"
                  className="w-7 text-center text-sm font-bold"
                  style={{ fontFamily: preset.previewFamily }}
                >
                  Aa
                </span>
                <span className="text-sm font-semibold">{preset.label}</span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
