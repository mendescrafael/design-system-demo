import { Badge, Card, CardHeader } from '../components/index.js'

const palettes = [
  {
    label: 'Tema claro',
    colors: [
      ['Primária', '#131921'],
      ['Secundária', '#232f3e'],
      ['Acento / seleção', '#ffd814'],
      ['Texto sobre acento', '#131921'],
      ['Marca / CTA', '#ff9900'],
      ['Acento suave', '#febd69'],
      ['Background', '#f0f2f2'],
      ['Surface', '#ffffff'],
      ['Link', '#2162a1'],
      ['Link hover', '#0c3353'],
    ],
  },
  {
    label: 'Tema escuro',
    colors: [
      ['Primária', '#131921'],
      ['Secundária', '#232f3e'],
      ['Acento / seleção', '#2162a1'],
      ['Texto sobre acento', '#ffffff'],
      ['Marca / CTA', '#ff9900'],
      ['Acento suave', '#febd69'],
      ['Background', '#131921'],
      ['Surface', '#232f3e'],
      ['Texto principal', '#f0f2f2'],
      ['Texto secundário', '#e6e6e6'],
      ['Link', '#febd69'],
      ['Link hover', '#ffd814'],
    ],
  },
]

export function TokensPanel() {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Card>
        <CardHeader eyebrow="Foundation" title="Cores" description="Tokens semânticos por tema: #2162a1 atua como link no claro e como acento/seleção no escuro." />
        <div className="space-y-5 p-5">
          {palettes.map(({ label, colors }) => (
            <section key={label}>
              <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{label}</div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {colors.map(([name, hex]) => (
                  <div key={`${label}-${name}`} className="flex items-center gap-3 rounded-sm bg-background/65 p-3">
                    <div className="h-11 w-11 shrink-0 rounded-full shadow-xs" style={{ backgroundColor: hex }} />
                    <div>
                      <div className="text-sm font-semibold text-text-primary">{name}</div>
                      <code className="font-mono text-xs text-text-secondary/55">{hex}</code>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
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
