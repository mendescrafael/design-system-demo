import { Icon } from './Icon.jsx'

export function Breadcrumbs() {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex items-center gap-1.5">
        <li>
          <a
            href="#"
            className="focus-ring inline-flex h-9 items-center gap-2 rounded-full bg-surface px-3 text-xs font-semibold text-text-secondary/75 shadow-xs transition hover:text-text-primary"
          >
            <Icon name="home" size={15} />
            Workspace
          </a>
        </li>
        <li aria-hidden="true" className="text-text-secondary/35">
          <Icon name="chevron" size={14} />
        </li>
        <li aria-current="page">
          <button
            type="button"
            className="focus-ring inline-flex h-9 items-center gap-2 rounded-full bg-secondary px-3 text-xs font-semibold text-white shadow-xs transition hover:bg-primary"
          >
            Visão geral
            <Icon name="chevronDown" size={14} className="text-white/70" />
          </button>
        </li>
      </ol>
    </nav>
  )
}
