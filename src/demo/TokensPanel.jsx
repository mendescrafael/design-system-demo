import { useEffect, useMemo, useState } from 'react'
import { Badge, Card, CardHeader } from '../components/index.js'

const tokenDefinitions = [
  {
    token: 'primary',
    label: 'Primária',
    source: { light: '--palette-primary', dark: '--palette-primary' },
    usage: {
      light: 'Estrutura escura, overlays e hover de ações secundárias.',
      dark: 'Estrutura base; coincide cromaticamente com o background.',
    },
  },
  {
    token: 'primary-contrast',
    label: 'Foreground sobre primária',
    source: { light: '--palette-on-dark', dark: '--palette-on-dark' },
    usage: {
      light: 'Texto e ícones sobre superfícies primary.',
      dark: 'Texto e ícones sobre superfícies primary.',
    },
  },
  {
    token: 'secondary',
    label: 'Secundária',
    source: { light: '--palette-secondary', dark: '--palette-secondary' },
    usage: {
      light: 'Button.secondary, badges de versão e estrutura secundária.',
      dark: 'Button.secondary; coincide cromaticamente com a surface.',
    },
  },
  {
    token: 'secondary-contrast',
    label: 'Foreground sobre secundária',
    source: { light: '--palette-on-dark', dark: '--palette-on-dark' },
    usage: {
      light: 'Texto e ícones sobre superfícies secondary.',
      dark: 'Texto e ícones sobre superfícies secondary.',
    },
  },
  {
    token: 'selection',
    label: 'Seleção',
    source: { light: '--palette-secondary', dark: '--palette-dark-accent' },
    usage: {
      light: 'Tabs, Sidebar, ThemeSelector, Breadcrumb atual, paginação e hover social.',
      dark: 'Tabs, Sidebar, ThemeSelector, Breadcrumb atual, paginação e hover social.',
    },
  },
  {
    token: 'selection-contrast',
    label: 'Foreground sobre seleção',
    source: { light: '--palette-on-dark', dark: '--palette-dark-accent-contrast' },
    usage: {
      light: 'Texto e ícones sobre estados selecionados.',
      dark: 'Texto e ícones sobre estados selecionados.',
    },
  },
  {
    token: 'accent',
    label: 'Acento',
    source: { light: '--palette-light-accent', dark: '--palette-dark-accent' },
    usage: {
      light: 'Foco, Toggle, Slider, calendário e estados de acento.',
      dark: 'Foco, Toggle, Slider, calendário e estados de acento.',
    },
  },
  {
    token: 'accent-contrast',
    label: 'Foreground sobre acento',
    source: { light: '--palette-light-accent-contrast', dark: '--palette-dark-accent-contrast' },
    usage: {
      light: 'Texto e ícones sobre superfícies preenchidas com accent.',
      dark: 'Texto e ícones sobre superfícies preenchidas com accent.',
    },
  },
  {
    token: 'brand-accent',
    label: 'Acento de marca / CTA',
    source: { light: '--palette-brand-accent', dark: '--palette-brand-accent' },
    usage: {
      light: 'Button.primary, marca e indicadores de destaque.',
      dark: 'Button.primary, marca e indicadores de destaque.',
    },
  },
  {
    token: 'brand-accent-contrast',
    label: 'Foreground sobre CTA de marca',
    source: { light: '--palette-primary', dark: '--palette-primary' },
    usage: {
      light: 'Texto e ícones sobre Button.primary.',
      dark: 'Texto e ícones sobre Button.primary.',
    },
  },
  {
    token: 'accent-soft',
    label: 'Acento suave',
    source: { light: '--palette-accent-soft', dark: '--palette-accent-soft' },
    usage: {
      light: 'Hover do Button.primary.',
      dark: 'Hover do Button.primary; também coincide com a cor de link.',
    },
  },
  {
    token: 'background',
    label: 'Background',
    source: { light: '--palette-light-background', dark: '--palette-dark-background' },
    usage: {
      light: 'Fundo da aplicação e hovers/superfícies neutras.',
      dark: 'Fundo da aplicação e da Sidebar.',
    },
  },
  {
    token: 'surface',
    label: 'Surface',
    source: { light: '--palette-light-surface', dark: '--palette-dark-surface' },
    usage: {
      light: 'Cards, inputs, popovers e superfícies elevadas.',
      dark: 'Cards, inputs, popovers e superfícies elevadas.',
    },
  },
  {
    token: 'text-primary',
    label: 'Texto principal',
    source: { light: '--palette-light-text-primary', dark: '--palette-dark-text-primary' },
    usage: {
      light: 'Conteúdo de maior contraste e hierarquia.',
      dark: 'Conteúdo de maior contraste e hierarquia.',
    },
  },
  {
    token: 'text-secondary',
    label: 'Texto secundário',
    source: { light: '--palette-light-text-secondary', dark: '--palette-dark-text-secondary' },
    usage: {
      light: 'Conteúdo auxiliar e labels.',
      dark: 'Conteúdo auxiliar e labels.',
    },
  },
  {
    token: 'text-muted',
    label: 'Texto muted',
    source: { light: '--palette-light-text-muted', dark: '--palette-dark-text-muted' },
    usage: {
      light: 'Eyebrows, metadados e conteúdo de baixa ênfase.',
      dark: 'Eyebrows, metadados e conteúdo de baixa ênfase.',
    },
  },
  {
    token: 'link',
    label: 'Link',
    source: { light: '--palette-light-link', dark: '--palette-dark-link' },
    usage: {
      light: 'Links semânticos e ações textuais.',
      dark: 'Links semânticos e ações textuais.',
    },
  },
  {
    token: 'link-hover',
    label: 'Link hover',
    source: { light: '--palette-light-link-hover', dark: '--palette-dark-link-hover' },
    usage: {
      light: 'Hover de links semânticos.',
      dark: 'Hover de links semânticos.',
    },
  },
  {
    token: 'border',
    label: 'Borda',
    source: { light: '--palette-light-border', dark: '--palette-dark-border' },
    usage: {
      light: 'Borda padrão de inputs e divisores necessários.',
      dark: 'Borda padrão de inputs e divisores necessários.',
    },
  },
  {
    token: 'border-soft',
    label: 'Borda suave',
    source: { light: '--palette-light-border-soft', dark: '--palette-dark-border-soft' },
    usage: {
      light: 'Separação de baixa ênfase.',
      dark: 'Separação de baixa ênfase.',
    },
  },
  {
    token: 'border-strong',
    label: 'Borda forte',
    source: { light: '--palette-light-border-strong', dark: '--palette-dark-border-strong' },
    usage: {
      light: 'Hover de inputs e controles que exigem maior definição.',
      dark: 'Hover de inputs e controles que exigem maior definição.',
    },
  },
]

const themes = [
  { id: 'light', label: 'Tema claro' },
  { id: 'dark', label: 'Tema escuro' },
]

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

  return (
    <div className="space-y-5">
      <Card>
        <CardHeader
          eyebrow="Foundation"
          title="Cores"
          description="Valores lidos diretamente dos CSS custom properties. O nome de cada token reflete seu papel semântico real em cada tema."
        />
        <div className="space-y-7 p-5">
          {themes.map((theme) => <TokenTheme key={theme.id} theme={theme} values={values} />)}
        </div>
      </Card>

      <Card>
        <CardHeader eyebrow="Typography" title="Famílias tipográficas" description="A variante utiliza a família Ubuntu em toda a hierarquia tipográfica." />
        <div className="space-y-5 p-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Ubuntu · Heading</div>
            <div className="mt-1 font-heading text-2xl font-bold text-text-primary">Interfaces com clareza e presença.</div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Ubuntu Sans · UI & Body</div>
            <p className="mt-1 max-w-xl text-sm leading-6 text-text-secondary/75">Interface limpa, alta legibilidade e densidade apropriada para fluxos operacionais.</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Ubuntu Sans Mono · Technical</div>
            <code className="mt-1 block font-mono text-sm font-medium text-text-primary">API_KEY=NXC_01J8Q4F7M2</code>
          </div>
          <div className="rounded-sm bg-background p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Geometria</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="accent">pill</Badge>
              <span className="rounded-full bg-surface px-3 py-2 text-xs font-medium shadow-xs">pill input</span>
              <span className="rounded-md bg-surface px-3 py-2 text-xs font-medium shadow-xs">16px card</span>
              <span className="rounded-xl bg-surface px-3 py-2 text-xs font-medium shadow-xs">24px modal</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
