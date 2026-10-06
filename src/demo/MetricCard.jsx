import { Card, Icon } from '../components/index.js'

export function MetricCard({ metric, index }) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-text-secondary/70">{metric.label}</p>
          <p className="mt-2 font-heading text-2xl font-bold tracking-tight text-text-primary">{metric.value}</p>
        </div>
        <div className={`grid h-9 w-9 place-items-center rounded-full ${index === 0 ? 'bg-accent/45 text-accent-contrast' : 'bg-background text-text-secondary'}`}>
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
