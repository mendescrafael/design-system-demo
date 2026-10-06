import { Badge, Table } from '../components/index.js'

const rows = [
  { name: 'Aurora Commerce', key: 'PRJ-AU48K1', owner: 'Marina Costa', status: { label: 'Ativo', tone: 'success' }, plan: 'Growth', usage: '82%' },
  { name: 'Northstar Cloud', key: 'PRJ-NS19D7', owner: 'Lucas Alves', status: { label: 'Revisão', tone: 'warning' }, plan: 'Scale', usage: '64%' },
  { name: 'Studio Delta', key: 'PRJ-SD73P2', owner: 'Beatriz Lima', status: { label: 'Ativo', tone: 'success' }, plan: 'Growth', usage: '48%' },
  { name: 'Atlas Data', key: 'PRJ-AT91L6', owner: 'João Martins', status: { label: 'Pausado', tone: 'neutral' }, plan: 'Starter', usage: '21%' },
]

const columns = [
  {
    key: 'project',
    label: 'Projeto',
    render: (row) => (
      <>
        <div className="text-sm font-semibold text-text-primary">{row.name}</div>
        <code className="mt-1 block font-mono text-xs text-text-secondary/55">{row.key}</code>
      </>
    ),
  },
  { key: 'owner', label: 'Responsável', className: 'text-sm text-text-secondary/75' },
  {
    key: 'status',
    label: 'Status',
    render: (row) => <Badge tone={row.status.tone}>{row.status.label}</Badge>,
  },
  { key: 'plan', label: 'Plano', className: 'text-sm font-medium text-text-primary' },
  {
    key: 'usage',
    label: 'Uso',
    align: 'right',
    render: (row) => <span className="font-mono text-sm font-medium text-text-primary">{row.usage}</span>,
  },
]

export function ProjectTable() {
  return <Table columns={columns} rows={rows} getRowKey={(row) => row.key} />
}
