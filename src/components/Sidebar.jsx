import { Icon } from './Icon.jsx'

const items = [
  ['Visão geral', 'grid'],
  ['Clientes', 'users'],
  ['Faturamento', 'card'],
  ['Relatórios', 'chart'],
]

export function Sidebar({ mobileOpen, onClose, onLogout }) {
  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-30 bg-primary/40 lg:hidden" onClick={onClose} aria-label="Fechar menu" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-border bg-background text-text-primary transition-transform duration-200 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-18 items-center px-5">
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-contrast shadow-sm">
              <span className="font-heading text-sm font-bold">N</span>
            </div>
            <div>
              <div className="font-heading text-sm font-bold tracking-tight">NexaCloud</div>
              <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-text-secondary/55">Control Center</div>
            </div>
          </div>
        </div>

        <nav className="scrollbar-soft min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5">
          <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary/45">Workspace</div>
          <div className="space-y-1">
            {items.map(([label, icon], index) => (
              <button key={label} className={`focus-ring relative flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-sm font-medium transition ${index === 0 ? 'bg-secondary text-white shadow-xs dark:bg-accent dark:text-accent-contrast' : 'text-text-secondary/70 hover:bg-secondary/7 hover:text-text-primary dark:hover:bg-surface'}`}>
                <Icon name={icon} size={19} className={index === 0 ? 'text-brand-accent dark:text-accent-contrast' : 'text-text-secondary/50'} />
                <span className="flex-1">{label}</span>
              </button>
            ))}
          </div>

          <div className="mt-7 px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary/45">Sistema</div>
          <button className="focus-ring flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-sm font-medium text-text-secondary/70 transition hover:bg-secondary/7 hover:text-text-primary dark:hover:bg-surface">
            <Icon name="settings" size={19} className="text-text-secondary/50" />
            Configurações
          </button>
        </nav>

        <div className="p-3">
          <div className="rounded-md bg-surface p-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-accent/18 text-xs font-bold text-brand-accent">RM</div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold">Rafael Mendes</div>
                <div className="truncate text-xs text-text-secondary/55">Administrador</div>
              </div>
              <Icon name="chevron" size={16} className="text-text-secondary/45" />
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="focus-ring mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-background px-3 py-2 text-sm font-semibold text-text-secondary transition hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-300"
            >
              <Icon name="logOut" size={16} />
              Sair
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
