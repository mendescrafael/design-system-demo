import {
  Badge,
  Button,
  Card,
  CardHeader,
  CopyableValue,
  Icon,
} from '../components/index.js'
import { overviewContent } from './demoData.js'
import { MetricCard } from './MetricCard.jsx'
import { ProjectTable } from './ProjectTable.jsx'

export function OverviewPanel({ onOpenModal, onToast }) {
  const { metrics, recentProjects, usage, api } = overviewContent

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric, index) => <MetricCard key={metric.label} metric={metric} index={index} />)}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_0.55fr]">
        <Card>
          <CardHeader
            eyebrow={recentProjects.eyebrow}
            title={recentProjects.title}
            description={recentProjects.description}
            action={<Button variant="ghost" size="sm">{recentProjects.actionLabel} <Icon name="chevron" size={14} /></Button>}
          />
          <div className="p-2 pt-3"><ProjectTable /></div>
        </Card>

        <div className="space-y-5">
          <Card>
            <div className="bg-primary p-5 text-primary-contrast">
              <div className="flex items-center justify-between">
                <Badge tone="accent">{usage.badge}</Badge>
                <Icon name="spark" className="text-brand-accent" />
              </div>
              <h3 className="mt-5 font-heading text-lg font-bold">{usage.title}</h3>
              <p className="mt-1 text-sm leading-5 text-primary-contrast/60">{usage.description}</p>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-primary-contrast/10">
                <div className="h-full rounded-full bg-accent" style={{ width: `${usage.value}%` }} />
              </div>
              <div className="mt-2 flex justify-between font-mono text-xs text-primary-contrast/45">
                <span>{usage.minLabel}</span><span>{usage.maxLabel}</span>
              </div>
            </div>
            <div className="p-5">
              <Button className="w-full" onClick={onOpenModal}><Icon name="plus" size={17} /> {usage.actionLabel}</Button>
            </div>
          </Card>

          <Card className="p-5">
            <div className="text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{api.eyebrow}</div>
            <CopyableValue className="mt-3" value={api.value} onCopy={onToast} />
            <p className="mt-3 text-xs leading-5 text-text-secondary/55">{api.description}</p>
          </Card>
        </div>
      </div>
    </div>
  )
}
