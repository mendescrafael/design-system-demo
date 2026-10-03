export function Card({ children, className = '' }) {
  return <section className={`overflow-hidden rounded-md bg-surface shadow-sm ${className}`}>{children}</section>
}

export function CardHeader({ eyebrow, title, description, action }) {
  return (
    <div className="flex items-start justify-between gap-4 px-5 pb-2 pt-5">
      <div>
        {eyebrow && <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-text-muted/60">{eyebrow}</div>}
        <h3 className="font-heading text-base font-semibold text-text-primary">{title}</h3>
        {description && <p className="mt-1 text-sm leading-6 text-text-secondary/75">{description}</p>}
      </div>
      {action}
    </div>
  )
}
