import { useState } from 'react'

export function Toggle({
  label,
  description,
  checked,
  defaultChecked = false,
  onChange,
  disabled = false,
  size = 'md',
  fullWidth = true,
  className = '',
}) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked)
  const controlled = checked !== undefined
  const active = controlled ? checked : internalChecked
  const labelSizeClass = size === 'lg' ? 'text-base' : 'text-sm'
  const descriptionSizeClass = size === 'lg' ? 'text-sm' : 'text-xs'

  const handleToggle = () => {
    if (disabled) return
    const next = !active
    if (!controlled) setInternalChecked(next)
    onChange?.(next)
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      disabled={disabled}
      onClick={handleToggle}
      className={`focus-ring flex items-center gap-3 rounded-sm px-2 py-2 text-left transition disabled:cursor-not-allowed disabled:opacity-45 ${fullWidth ? 'w-full' : 'w-auto shrink-0'} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`relative inline-flex h-7 w-12 shrink-0 rounded-full border transition-colors ${
          active
            ? 'border-accent bg-accent'
            : 'border-border-strong bg-border-soft dark:bg-primary-contrast/10'
        }`}
      >
        <span
          className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full shadow-xs transition-transform ${
            active
              ? 'translate-x-6 bg-accent-contrast'
              : 'translate-x-1 border border-border-strong bg-surface shadow-sm dark:border-primary-contrast/30'
          }`}
        />
      </span>
      <span className="min-w-0">
        <span className={`block ${labelSizeClass} font-semibold text-text-primary`}>{label}</span>
        {description && <span className={`mt-0.5 block ${descriptionSizeClass} leading-5 text-text-secondary/60`}>{description}</span>}
      </span>
    </button>
  )
}
