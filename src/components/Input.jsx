import { useRef, useState } from 'react'
import { Icon } from './Icon.jsx'

export function Input({ label, hint, error, icon, clearable = false, size = 'md', className = '', inputClassName = '', onChange, ...props }) {
  const inputRef = useRef(null)
  const inputSizeClass = size === 'lg' ? 'h-12 text-base' : 'h-10 text-sm'
  const labelSizeClass = size === 'lg' ? 'text-base' : 'text-sm'
  const helperSizeClass = size === 'lg' ? 'text-sm' : 'text-xs'
  const [hasValue, setHasValue] = useState(Boolean(props.value ?? props.defaultValue))
  const controlledHasValue = props.value !== undefined ? Boolean(props.value) : hasValue

  const handleChange = (event) => {
    setHasValue(Boolean(event.target.value))
    onChange?.(event)
  }

  const handleClear = () => {
    const input = inputRef.current
    if (!input) return

    const valueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set
    valueSetter?.call(input, '')
    input.dispatchEvent(new Event('input', { bubbles: true }))
    setHasValue(false)
    input.focus()
  }

  return (
    <label className={`block ${className}`}>
      {label && <span className={`mb-1.5 block ${labelSizeClass} font-medium text-text-primary`}>{label}</span>}
      <span className="relative block">
        {icon && <Icon name={icon} size={18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/55" />}
        <input
          ref={inputRef}
          className={`${inputSizeClass} w-full rounded-full border bg-surface px-3 text-text-primary shadow-xs outline-none transition placeholder:text-text-secondary/45 disabled:cursor-not-allowed disabled:bg-background disabled:opacity-55 ${icon ? 'pl-10' : ''} ${clearable ? 'pr-10' : ''} ${error ? 'border-red-500 ring-2 ring-red-500/20 focus:border-red-500 focus:ring-3 focus:ring-red-500/30' : 'border-border hover:border-border-strong focus:border-accent focus:ring-3 focus:ring-accent/30'} ${inputClassName}`}
          onChange={handleChange}
          aria-invalid={error ? 'true' : undefined}
          {...props}
        />
        {clearable && controlledHasValue && (
          <button
            type="button"
            className="focus-ring absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-text-secondary/55 transition hover:bg-background hover:text-text-primary"
            onClick={handleClear}
            aria-label="Limpar busca"
          >
            <Icon name="x" size={16} />
          </button>
        )}
      </span>
      {(hint || error) && <span className={`mt-1.5 block ${helperSizeClass} ${error ? 'text-red-600 dark:text-red-300' : 'text-text-secondary/60'}`}>{error || hint}</span>}
    </label>
  )
}
