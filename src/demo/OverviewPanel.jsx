import {
  Badge,
  Button,
  Card,
  CardHeader,
  CopyableValue,
  Icon,
} from '../components/index.js'
import { MetricCard } from './MetricCard.jsx'
import { ProjectTable } from './ProjectTable.jsx'

const metrics = [
  { label: 'Receita mensal', value: 'R$ 84,2 mil', change: '+12,4%', detail: 'vs. mês anterior' },
  { label: 'Clientes ativos', value: '1.284', change: '+8,1%', detail: '94 novos neste mês' },
  { label: 'Taxa de conversão', value: '7,8%', change: '+1,2 p.p.', detail: 'últimos 30 dias' },
]

export function OverviewPanel({ onOpenModal, onToast }) {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric, index) => <MetricCard key={metric.label} metric={metric} index={index} />)}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_0.55fr]">
        <Card>
          <CardHeader eyebrow="Operations" title="Projetos recentes" description="Visão consolidada dos workspaces em operação." action={<Button variant="ghost" size="sm">Ver todos <Icon name="chevron" size={14} /></Button>} />
          <div className="p-2 pt-3"><ProjectTable /></div>
        </Card>

        <div className="space-y-5">
          <Card>
            <div className="bg-primary p-5 text-primary-contrast">
              <div className="flex items-center justify-between">
                <Badge tone="accent">Growth</Badge>
                <Icon name="spark" className="text-brand-accent" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold">Uso da plataforma</h3>
              <p className="mt-1 text-sm leading-5 text-primary-contrast/60">Seu workspace está usando 68% da capacidade mensal.</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-primary-contrast/10">
                <div className="h-full w-[68%] rounded-full bg-accent" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-xs text-primary-contrast/45"><span>68%</span><span>100%</span></div>
            </div>
            <div className="p-5">
              <Button className="w-full" onClick={onOpenModal}><Icon name="plus" size={17} /> Novo projeto</Button>
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">API principal</div>
            <CopyableValue className="mt-3" value="nxc_live_7KW3R9PX" onCopy={onToast} />
            <p className="mt-3 text-xs leading-5 text-text-secondary/55">Valores técnicos usam Ubuntu Sans Mono e superfície neutra para reforçar semântica e copiabilidade.</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
