import { Icon } from './Icon.jsx'

export function Modal({
  open,
  onClose,
  eyebrow,
  title,
  description,
  children,
  footer,
  closeLabel = 'Fechar modal',
}) {
  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 p-4 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl bg-surface shadow-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pb-3 pt-6">
          <div>
            {eyebrow && <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary/55">{eyebrow}</div>}
            <h2 id="modal-title" className="font-heading text-xl font-bold text-text-primary">{title}</h2>
            {description && <p className="mt-1 text-sm text-text-secondary/75">{description}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full p-2 text-text-secondary/50 transition hover:bg-background hover:text-text-primary"
            aria-label={closeLabel}
          >
            <Icon name="close" />
          </button>
        </div>

        {children && <div className="space-y-4 px-6 py-5">{children}</div>}

        {footer && (
          <div className="flex justify-end gap-2 bg-background/65 px-6 py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  )
}
