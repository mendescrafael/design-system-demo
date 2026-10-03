import { Icon } from './Icon.jsx'

export function CopyableValue({ value, onCopy, label = 'Copiar valor', className = '' }) {
  return (
    <div className={`flex items-center justify-between gap-3 rounded-sm bg-background px-3 py-2.5 ${className}`}>
      <code className="min-w-0 truncate font-mono text-xs font-medium text-text-primary">{value}</code>
      <button
        type="button"
        className="focus-ring grid h-8 w-8 shrink-0 place-items-center rounded-full text-text-secondary/55 transition hover:bg-surface hover:text-link"
        onClick={onCopy}
        aria-label={label}
      >
        <Icon name="copy" size={16} />
      </button>
    </div>
  )
}
