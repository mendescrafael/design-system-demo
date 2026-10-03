import { Badge } from './Badge.jsx'

const rows = [
  { name: 'Aurora Commerce', key: 'PRJ-AU48K1', owner: 'Marina Costa', status: ['Ativo', 'success'], plan: 'Growth', usage: '82%' },
  { name: 'Northstar Cloud', key: 'PRJ-NS19D7', owner: 'Lucas Alves', status: ['Revisão', 'warning'], plan: 'Scale', usage: '64%' },
  { name: 'Studio Delta', key: 'PRJ-SD73P2', owner: 'Beatriz Lima', status: ['Ativo', 'success'], plan: 'Growth', usage: '48%' },
  { name: 'Atlas Data', key: 'PRJ-AT91L6', owner: 'João Martins', status: ['Pausado', 'neutral'], plan: 'Starter', usage: '21%' },
]

export function Table() {
  return (
    <div className="overflow-x-auto scrollbar-soft">
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="bg-background/80 text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary/55">
            <th className="px-5 py-3">Projeto</th>
            <th className="px-5 py-3">Responsável</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Plano</th>
            <th className="px-5 py-3 text-right">Uso</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={row.key} className={`transition hover:bg-accent/10 ${index % 2 ? 'bg-background/35' : 'bg-surface'}`}>
              <td className="px-5 py-4">
                <div className="text-sm font-semibold text-text-primary">{row.name}</div>
                <code className="mt-1 block font-mono text-xs text-text-secondary/55">{row.key}</code>
              </td>
              <td className="px-5 py-4 text-sm text-text-secondary/75">{row.owner}</td>
              <td className="px-5 py-4"><Badge tone={row.status[1]}>{row.status[0]}</Badge></td>
              <td className="px-5 py-4 text-sm font-medium text-text-primary">{row.plan}</td>
              <td className="px-5 py-4 text-right">
                <span className="font-mono text-sm font-medium text-text-primary">{row.usage}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
