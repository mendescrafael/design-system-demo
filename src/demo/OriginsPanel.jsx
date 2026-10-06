import { Card, CardHeader, Icon } from '../components/index.js'
import { originsContent } from './demoData.js'

export function OriginsPanel() {
  return (
    <Card>
      <CardHeader {...originsContent.header} />
      <div className="grid gap-3 p-5 sm:grid-cols-2">
        {originsContent.items.map((origin) => (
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
