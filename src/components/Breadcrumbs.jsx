import { Icon } from './Icon.jsx'

export function Breadcrumbs({ items = [] }) {
  return (
    <nav aria-label="breadcrumb">
      <ol className="flex items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={item.id ?? item.label} className="contents">
              {index > 0 && (
                <span aria-hidden="true" className="text-text-secondary/35">
                  <Icon name="chevron" size={14} />
                </span>
              )}

              {item.href ? (
                <a
                  href={item.href}
                  className="focus-ring inline-flex h-9 items-center gap-2 rounded-full bg-surface px-3 text-xs font-semibold text-text-secondary/75 shadow-xs transition hover:text-link-hover"
                >
                  {item.icon && <Icon name={item.icon} size={15} />}
                  {item.label}
                </a>
              ) : item.onClick || item.expandable ? (
                <button
                  type="button"
                  onClick={item.onClick}
                  aria-current={item.current || isLast ? 'page' : undefined}
                  className="focus-ring inline-flex h-9 items-center gap-2 rounded-full bg-selection px-3 text-xs font-semibold text-selection-contrast shadow-xs transition hover:brightness-95"
                >
                  {item.icon && <Icon name={item.icon} size={15} />}
                  {item.label}
                  {item.expandable && <Icon name="chevronDown" size={14} className="opacity-70" />}
                </button>
              ) : (
                <span
                  aria-current={item.current || isLast ? 'page' : undefined}
                  className="inline-flex h-9 items-center gap-2 rounded-full bg-surface px-3 text-xs font-semibold text-text-secondary/75 shadow-xs"
                >
                  {item.icon && <Icon name={item.icon} size={15} />}
                  {item.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
