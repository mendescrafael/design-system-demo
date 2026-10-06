import { useEffect, useMemo, useState } from 'react'
import { Badge, Card, CardHeader, TYPOGRAPHY_PRESETS } from '../components/index.js'
import { tokensContent } from './demoData.js'

const { tokenDefinitions, themes, colorsHeader, typography } = tokensContent

function useTypographyPreset() {
  const getCurrent = () => {
    if (typeof document === 'undefined') return TYPOGRAPHY_PRESETS[0]
    const id = document.documentElement.dataset.typography
    return TYPOGRAPHY_PRESETS.find((preset) => preset.id === id) ?? TYPOGRAPHY_PRESETS[0]
  }

  const [preset, setPreset] = useState(getCurrent)

  useEffect(() => {
    const observer = new MutationObserver(() => setPreset(getCurrent()))
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-typography'],
    })
    return () => observer.disconnect()
  }, [])

  return preset
}

function usePaletteValues() {
  const variables = useMemo(
    () => [...new Set(tokenDefinitions.flatMap(({ source }) => Object.values(source)))],
    [],
  )
  const [values, setValues] = useState({})

  useEffect(() => {
    const styles = window.getComputedStyle(document.documentElement)
    setValues(Object.fromEntries(
      variables.map((variable) => [variable, styles.getPropertyValue(variable).trim()]),
    ))
  }, [variables])

  return values
}

function TokenTheme({ theme, values }) {
  return (
    <section>
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{theme.label}</div>
      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {tokenDefinitions.map(({ token, label, source, usage }) => {
          const variable = source[theme.id]
          const value = values[variable] || variable

          return (
            <div key={token} className="flex items-start gap-3 rounded-sm bg-background/65 p-3">
              <div
                className="mt-0.5 h-11 w-11 shrink-0 rounded-full border border-border-soft shadow-xs"
                style={{ backgroundColor: `var(${variable})` }}
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-text-primary">{label}</div>
                <code className="font-mono text-xs text-text-secondary/55">{token} · {value}</code>
                <p className="mt-1 text-xs leading-5 text-text-secondary/65">{usage[theme.id]}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function TokensPanel() {
  const values = usePaletteValues()
  const typographyPreset = useTypographyPreset()

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader {...colorsHeader} />
        <div className="space-y-7 p-5">
          {themes.map((theme) => <TokenTheme key={theme.id} theme={theme} values={values} />)}
        </div>
      </Card>

      <Card>
        <CardHeader {...typography.header} action={<Badge tone="accent">{typographyPreset.label}</Badge>} />
        <div className="space-y-5 p-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{typographyPreset.families.heading} · {typography.heading.role}</div>
            <div className="mt-1 font-heading text-2xl font-bold text-text-primary">{typography.heading.sample}</div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{typographyPreset.families.body} · {typography.body.role}</div>
            <p className="mt-1 max-w-xl text-sm leading-6 text-text-secondary/75">{typography.body.sample}</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{typographyPreset.families.mono} · {typography.mono.role}</div>
            <code className="mt-1 block font-mono text-sm font-medium text-text-primary">{typography.mono.sample}</code>
          </div>
          <div className="rounded-sm bg-background p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{typography.geometry.label}</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="accent">{typography.geometry.pill}</Badge>
              <span className="rounded-full bg-surface px-3 py-2 text-xs font-medium shadow-xs">{typography.geometry.input}</span>
              <span className="rounded-md bg-surface px-3 py-2 text-xs font-medium shadow-xs">{typography.geometry.card}</span>
              <span className="rounded-xl bg-surface px-3 py-2 text-xs font-medium shadow-xs">{typography.geometry.modal}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
