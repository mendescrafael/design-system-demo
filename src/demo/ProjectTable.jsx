import { Badge, Table } from '../components/index.js'
import { projectTableContent } from './demoData.js'

const columns = [
  {
    key: 'project',
    label: projectTableContent.columns.project,
    render: (row) => (
      <>
        <div className="text-sm font-semibold text-text-primary">{row.name}</div>
        <code className="mt-1 block font-mono text-xs text-text-secondary/55">{row.key}</code>
      </>
    ),
  },
  { key: 'owner', label: projectTableContent.columns.owner, className: 'text-sm text-text-secondary/75' },
  {
    key: 'status',
    label: projectTableContent.columns.status,
    render: (row) => <Badge tone={row.status.tone}>{row.status.label}</Badge>,
  },
  { key: 'plan', label: projectTableContent.columns.plan, className: 'text-sm font-medium text-text-primary' },
  {
    key: 'usage',
    label: projectTableContent.columns.usage,
    align: 'right',
    render: (row) => <span className="font-mono text-sm font-medium text-text-primary">{row.usage}</span>,
  },
]

export function ProjectTable() {
  return <Table columns={columns} rows={projectTableContent.rows} getRowKey={(row) => row.key} />
}
