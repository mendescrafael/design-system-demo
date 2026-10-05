import { useEffect, useState } from 'react'
import { Badge } from './components/Badge.jsx'
import { Breadcrumbs } from './components/Breadcrumbs.jsx'
import { Button } from './components/Button.jsx'
import { Card, CardHeader } from './components/Card.jsx'
import { CopyableValue } from './components/CopyableValue.jsx'
import { DateTimePicker } from './components/DateTimePicker.jsx'
import { Icon } from './components/Icon.jsx'
import { ImageUpload } from './components/ImageUpload.jsx'
import { Input } from './components/Input.jsx'
import { LoginScreen } from './components/LoginScreen.jsx'
import { Modal } from './components/Modal.jsx'
import { Pagination } from './components/Pagination.jsx'
import { Sidebar } from './components/Sidebar.jsx'
import { Table } from './components/Table.jsx'
import { ThemeSelector } from './components/ThemeSelector.jsx'
import { Toggle } from './components/Toggle.jsx'
import { Tabs } from './components/Tabs.jsx'
import { Toast } from './components/Toast.jsx'
import { Slider } from './components/Slider.jsx'

const tabs = [
  { id: 'overview', label: 'Visão geral' },
  { id: 'components', label: 'Componentes' },
  { id: 'tokens', label: 'Tokens' },
  { id: 'origins', label: 'Origens' },
]

const origins = [
  {
    type: 'Ícones',
    name: 'Ícones: Lucide',
    url: 'https://lucide.dev/icons/',
    description: 'Catálogo de ícones utilizado pela interface.',
  },
  {
    type: 'Paleta',
    name: 'Paleta: MongoDB',
    url: 'https://www.mongodb.com/',
    description: 'Referência de origem da paleta desta variante.',
  },
]

const metrics = [
  { label: 'Receita mensal', value: 'R$ 84,2 mil', change: '+12,4%', detail: 'vs. mês anterior' },
  { label: 'Clientes ativos', value: '1.284', change: '+8,1%', detail: '94 novos neste mês' },
  { label: 'Taxa de conversão', value: '7,8%', change: '+1,2 p.p.', detail: 'últimos 30 dias' },
]

function MetricCard({ metric, index }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-text-secondary/70">{metric.label}</p>
          <p className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary">{metric.value}</p>
        </div>
        <div className={`grid h-9 w-9 place-items-center rounded-full ${index === 0 ? 'bg-accent/45 text-primary' : 'bg-background text-secondary'}`}>
          <Icon name={index === 0 ? 'chart' : index === 1 ? 'users' : 'arrowUp'} size={18} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="font-semibold text-emerald-700 dark:text-emerald-300">{metric.change}</span>
        <span className="text-text-secondary/55">{metric.detail}</span>
      </div>
    </Card>
  )
}

function TokensPanel() {
  const colors = [
    ['Primária', '#001e2b'],
    ['Secundária', '#023430'],
    ['CTA', '#00ed64'],
    ['CTA hover', '#00d95b'],
    ['Background', '#fafafa'],
    ['Surface', '#ffffff'],
    ['Texto secundário', '#4c5c59'],
    ['Texto muted', '#72807d'],
    ['Borda', '#d9dfd5'],
  ]

  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <Card>
        <CardHeader eyebrow="Foundation" title="Cores" description="Estrutura escura, superfícies neutras e acentos verdes para ação e marca." />
        <div className="grid gap-3 p-5 sm:grid-cols-2">
          {colors.map(([name, hex]) => (
            <div key={name} className="flex items-center gap-3 rounded-sm bg-background/65 p-3">
              <div className="h-11 w-11 shrink-0 rounded-full shadow-xs" style={{ backgroundColor: hex }} />
              <div>
                <div className="text-sm font-semibold text-text-primary">{name}</div>
                <code className="font-mono text-xs text-text-secondary/55">{hex}</code>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card>
        <CardHeader eyebrow="Typography" title="Famílias tipográficas" description="A tipografia original do sistema foi preservada integralmente." />
        <div className="space-y-5 p-5">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Montserrat · Heading</div>
            <div className="mt-1 font-heading text-2xl font-bold text-text-primary">Interfaces com clareza e presença.</div>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Inter · UI & Body</div>
            <p className="mt-1 max-w-xl text-sm leading-6 text-text-secondary/75">Interface limpa, alta legibilidade e densidade apropriada para fluxos operacionais.</p>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">JetBrains Mono · Technical</div>
            <code className="mt-1 block font-mono text-sm font-medium text-text-primary">API_KEY=NXC_01J8Q4F7M2</code>
          </div>
          <div className="rounded-sm bg-background p-4">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Geometria</div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="accent">pill</Badge>
              <span className="rounded-sm bg-surface px-3 py-2 text-xs font-medium shadow-xs">12px input</span>
              <span className="rounded-md bg-surface px-3 py-2 text-xs font-medium shadow-xs">16px card</span>
              <span className="rounded-xl bg-surface px-3 py-2 text-xs font-medium shadow-xs">24px modal</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}


function OriginsPanel() {
  return (
    <Card>
      <CardHeader eyebrow="Resources" title="Origens" description="Referências externas utilizadas por esta variante do Design System." />
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {origins.map((origin) => (
          <a
            key={origin.url}
            className="focus-ring group rounded-md bg-background/65 p-4 shadow-xs transition hover:bg-background"
            href={origin.url}
            target="_blank"
            rel="noreferrer"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{origin.type}</div>
                <div className="mt-1 text-sm font-semibold text-link transition group-hover:text-link-hover group-hover:underline">{origin.name}</div>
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

function ComponentsPanel({ onOpenModal, onToast }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 xl:grid-cols-2">
        <Card>
          <CardHeader eyebrow="Actions" title="Buttons & Badges" description="Ações em formato pill; bordas aparecem somente na variante outline." />
          <div className="space-y-5 p-5">
            <div className="flex flex-wrap gap-2">
              <Button onClick={onOpenModal}>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="success">Ativo</Badge>
              <Badge tone="warning">Pendente</Badge>
              <Badge tone="danger">Falhou</Badge>
              <Badge tone="info">Processando</Badge>
              <Badge tone="accent">Novo</Badge>
              <Badge>Rascunho</Badge>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <Button variant="outline" onClick={() => onToast('success')}><Icon name="circleCheck" size={17} /> Sucesso</Button>
              <Button variant="outline" onClick={() => onToast('info')}><Icon name="info" size={17} /> Informação</Button>
              <Button variant="outline" onClick={() => onToast('warning')}><Icon name="alertTriangle" size={17} /> Aviso</Button>
              <Button variant="outline" onClick={() => onToast('error')}><Icon name="circleX" size={17} /> Erro</Button>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader eyebrow="Forms" title="Inputs" description="Campos com borda neutra por padrão, superfície clara e ring de foco em verde." />
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <Input label="Pesquisar" icon="search" clearable pill placeholder="Buscar cliente..." />
            <Input label="E-mail" placeholder="nome@empresa.com" hint="Usado para notificações da conta." />
            <Input className="sm:col-span-2" label="Identificador técnico" defaultValue="acc_01J8N7M2Q4" />
          </div>
        </Card>
      </div>

      <div className="grid gap-5 xl:grid-cols-[0.82fr_1.18fr]">
        <Card>
          <CardHeader eyebrow="Controls" title="Toggle & Slider" description="Controles compactos, acessíveis e orientados a estado." />
          <div className="space-y-6 p-5">
            <div className="space-y-2">
              <Toggle label="Notificações automáticas" description="Receber alertas sobre mudanças importantes." defaultChecked />
              <Toggle label="Modo compacto" description="Reduz a densidade vertical das listagens." />
              <Toggle label="Acesso externo" description="Indisponível neste ambiente de demonstração." disabled />
            </div>
            <div className="border-t border-border-soft pt-5">
              <div className="space-y-5">
                <Slider label="Limite de uso" defaultValue={68} suffix="%" />
                <Slider label="Retenção" min={7} max={90} defaultValue={30} suffix=" dias" />
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader eyebrow="Date & Time" title="Data e hora" description="Input compacto com calendário moderno, horário e formato regional brasileiro." />
          <div className="p-5">
            <DateTimePicker />
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader eyebrow="Data display" title="Tabela" description="Separação por superfície e zebra striping, sem divisórias automáticas." />
        <div className="p-2 pt-3"><Table /></div>
      </Card>

      <Card>
        <CardHeader eyebrow="Files" title="Upload de imagens" description="Seleção múltipla por clique ou arraste, com validação e preview local." />
        <div className="p-5">
          <ImageUpload />
        </div>
      </Card>

      <Card>
        <CardHeader eyebrow="Navigation" title="Paginação" description="Navegação por páginas com total de itens e controle de quantidade exibida." />
        <div className="p-5">
          <Pagination totalItems={248} defaultPage={1} defaultPageSize={25} />
        </div>
      </Card>
    </div>
  )
}

function OverviewPanel({ onOpenModal, onToast }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric, index) => <MetricCard key={metric.label} metric={metric} index={index} />)}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_0.55fr]">
        <Card>
          <CardHeader eyebrow="Operations" title="Projetos recentes" description="Visão consolidada dos workspaces em operação." action={<Button variant="ghost" size="sm">Ver todos <Icon name="chevron" size={14} /></Button>} />
          <div className="p-2 pt-3"><Table /></div>
        </Card>

        <div className="space-y-5">
          <Card>
            <div className="bg-primary p-5 text-white">
              <div className="flex items-center justify-between">
                <Badge tone="accent">Growth</Badge>
                <Icon name="spark" className="text-brand-accent" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold">Uso da plataforma</h3>
              <p className="mt-1 text-sm leading-5 text-white/60">Seu workspace está usando 68% da capacidade mensal.</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[68%] rounded-full bg-accent" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-xs text-white/45"><span>68%</span><span>100%</span></div>
            </div>
            <div className="p-5">
              <Button className="w-full" onClick={onOpenModal}><Icon name="plus" size={17} /> Novo projeto</Button>
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">API principal</div>
            <CopyableValue className="mt-3" value="nxc_live_7KW3R9PX" onCopy={onToast} />
            <p className="mt-3 text-xs leading-5 text-text-secondary/55">Valores técnicos usam JetBrains Mono e superfície neutra para reforçar semântica e copiabilidade.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false)
  const [activeTab, setActiveTab] = useState('overview')
  const [modalOpen, setModalOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [mobileMenu, setMobileMenu] = useState(false)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = (type = 'success', overrides = {}) => {
    setToast({ type, ...overrides, id: Date.now() })
  }

  if (!authenticated) {
    return <LoginScreen onAuthenticated={() => setAuthenticated(true)} />
  }

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <Sidebar mobileOpen={mobileMenu} onClose={() => setMobileMenu(false)} />
      <Toast toast={toast} onClose={() => setToast(null)} />
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} />

      <div className="lg:pl-[260px]">
        <header className="sticky top-0 z-20 flex h-18 items-center bg-background/90 px-3 shadow-xs backdrop-blur md:px-4">
          <button className="focus-ring mr-3 rounded-full p-2 text-text-primary transition hover:bg-surface lg:hidden" onClick={() => setMobileMenu(true)} aria-label="Abrir menu"><Icon name="menu" /></button>
          <div className="hidden min-w-0 flex-1 md:block">
            <Breadcrumbs />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden w-[28rem] max-w-[36vw] md:block"><Input icon="search" clearable pill inputClassName="h-12 text-[15px]" aria-label="Busca global" placeholder="Busca global..." /></div>
            <ThemeSelector />
            <button className="focus-ring relative grid h-10 w-10 place-items-center rounded-full bg-surface text-text-secondary/70 shadow-xs transition hover:text-link" aria-label="Notificações">
              <Icon name="bell" size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-brand-accent" />
            </button>
            <Button onClick={() => setModalOpen(true)}><Icon name="plus" size={17} /> <span className="hidden sm:inline">Novo projeto</span></Button>
          </div>
        </header>

        <main className="w-full px-3 py-6 md:px-4 md:py-8">
          <div className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary/55">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-accent" /> Design System Demo
              </div>
              <h1 className="font-heading text-3xl font-bold tracking-tight text-text-primary md:text-[2.15rem]">Painel operacional</h1>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-text-secondary/75 md:text-base">Exemplo funcional de um Design System aplicado a uma interface moderna com componentes, tokens e estados reutilizáveis.</p>
            </div>
            <Tabs tabs={tabs} active={activeTab} onChange={setActiveTab} />
          </div>

          {activeTab === 'overview' && <OverviewPanel onOpenModal={() => setModalOpen(true)} onToast={showToast} />}
          {activeTab === 'components' && <ComponentsPanel onOpenModal={() => setModalOpen(true)} onToast={showToast} />}
          {activeTab === 'tokens' && <TokensPanel />}
          {activeTab === 'origins' && <OriginsPanel />}

          <footer className="mt-9 flex flex-col gap-3 py-6 text-xs text-text-secondary/55 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span>Design System Demo · React + Tailwind CSS · Lucide</span>
              <span className="inline-flex items-center rounded-full bg-secondary px-3 py-1 font-mono text-xs font-semibold text-white shadow-xs">v0.0.20</span>
            </div>
            <code className="font-mono">#001e2b · #023430 · #00ed64 · #00d95b · #fafafa</code>
          </footer>
        </main>
      </div>
    </div>
  )
}
