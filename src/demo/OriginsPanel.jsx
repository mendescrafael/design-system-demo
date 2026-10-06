import { Card, CardHeader, Icon } from '../components/index.js'

const origins = [
  {
    type: 'Ícones',
    name: 'Ícones: Lucide',
    url: 'https://lucide.dev/icons/',
    description: 'Catálogo de ícones utilizado pela interface.',
  },
  {
    type: 'Ícones de marca',
    name: 'Ícones sociais: MingCute',
    url: 'https://www.mingcute.com/',
    description: 'Fonte dos ícones sociais utilizados no footer.',
  },
  {
    type: 'Paleta',
    name: 'Paleta: Amazon',
    url: 'https://www.amazon.com.br/',
    description: 'Referência de origem da paleta desta variante.',
  },
  {
    type: 'Tipografia',
    name: 'Fontes: Google Fonts',
    url: 'https://fonts.google.com/',
    description: 'Origem das famílias Ubuntu, Ubuntu Sans e Ubuntu Sans Mono usadas por esta variante.',
  },
]

export function OriginsPanel() {
  return (
    <Card>
      <CardHeader eyebrow="Resources" title="Origens" description="Referências externas utilizadas por esta variante do Design System." />
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {origins.map((origin) => (
          <a
            key={origin.url}
            className="focus-ring group rounded-md bg-background/65 p-4 no-underline shadow-xs transition hover:bg-background hover:text-link-hover"
            href={origin.url}
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{origin.type}</div>
                <div className="mt-1 text-sm font-semibold text-link transition group-hover:text-link-hover">{origin.name}</div>
                <p className="mt-2 text-xs leading-5 text-text-secondary/65">{origin.description}</p>
              </div>
              <Icon name="chevron" size={16} className="mt-1 shrink-0 text-text-secondary/45" />
            </div>
          </a>
        ))}
      </div>
    </Card>
  )
}
