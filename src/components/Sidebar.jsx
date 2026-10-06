import { Icon } from './Icon.jsx'

export function Sidebar({
  mobileOpen,
  onClose,
  brand,
  sections = [],
  activeItemId,
  onItemSelect,
  user,
  onLogout,
}) {
  return (
    <>
      {mobileOpen && <button className="fixed inset-0 z-30 bg-primary/40 lg:hidden" onClick={onClose} aria-label="Fechar menu" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-sidebar flex-col border-r border-border bg-background text-text-primary transition-transform duration-200 lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {brand && (
          <div className="flex h-18 items-center px-5">
            <div className="flex items-center gap-3">
              {brand.logoSrc ? (
                <img
                  src={brand.logoSrc}
                  alt={brand.logoAlt ?? brand.name ?? 'Logo'}
                  className="h-9 w-9 shrink-0 object-contain"
                />
              ) : brand.mark ? (
                <div className="grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-contrast shadow-sm">
                  <span className="font-heading text-sm font-bold">{brand.mark}</span>
                </div>
              ) : null}
              <div>
                <div className="font-heading text-sm font-bold tracking-tight">{brand.name}</div>
                {brand.subtitle && <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.12em] text-text-secondary/55">{brand.subtitle}</div>}
              </div>
            </div>
          </div>
        )}

        <nav className="scrollbar-soft min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-5">
          {sections.map((section, sectionIndex) => (
            <div key={section.id ?? section.label} className={sectionIndex > 0 ? 'mt-7' : ''}>
              {section.label && <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-text-secondary/45">{section.label}</div>}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const active = item.id === activeItemId

                  return (
                    <button
                      key={item.id ?? item.label}
                      type="button"
                      onClick={() => onItemSelect?.(item.id)}
                      className={`focus-ring relative flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left text-sm font-medium transition ${active ? 'bg-selection text-selection-contrast shadow-xs' : 'text-text-secondary/70 hover:bg-secondary/7 hover:text-text-primary dark:hover:bg-surface'}`}
                    >
                      {item.icon && <Icon name={item.icon} size={19} />}
                      <span className="flex-1">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {user && (
          <div className="p-3">
            <div className="rounded-md bg-surface p-3 shadow-xs">
              <div className="flex items-center gap-3">
                {user.initials && <div className="grid h-9 w-9 place-items-center rounded-full bg-brand-accent/18 text-xs font-bold text-brand-accent">{user.initials}</div>}
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold">{user.name}</div>
                  {user.role && <div className="truncate text-xs text-text-secondary/55">{user.role}</div>}
                </div>
                <Icon name="chevron" size={16} className="text-text-secondary/45" />
              </div>

              {onLogout && (
                <button
                  type="button"
                  onClick={onLogout}
                  className="focus-ring mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-background px-3 py-2 text-sm font-semibold text-text-secondary transition hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-300"
                >
                  <Icon name="logOut" size={16} />
                  Sair
                </button>
              )}
            </div>
          </div>
        )}
      </aside>
    </>
  )
}
