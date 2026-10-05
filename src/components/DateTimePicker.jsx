import { useState } from 'react'
import { Icon } from './Icon.jsx'

function toLocalDateTimeValue(date) {
  const pad = (value) => String(value).padStart(2, '0')

  return [
    date.getFullYear(),
    '-',
    pad(date.getMonth() + 1),
    '-',
    pad(date.getDate()),
    'T',
    pad(date.getHours()),
    ':',
    pad(date.getMinutes()),
  ].join('')
}

export function DateTimePicker({
  label = 'Data e hora',
  value,
  defaultValue,
  onChange,
  min,
  max,
  className = '',
}) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? toLocalDateTimeValue(new Date()),
  )
  const controlled = value !== undefined
  const currentValue = controlled ? value : internalValue

  const handleChange = (event) => {
    if (!controlled) setInternalValue(event.target.value)
    onChange?.(event)
  }

  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-text-primary">{label}</span>
      <span className="relative block">
        <Icon
          name="calendar"
          size={18}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-secondary/55"
        />
        <input
          type="datetime-local"
          value={currentValue}
          min={min}
          max={max}
          onChange={handleChange}
          className="focus-ring h-10 w-full rounded-sm border border-border bg-surface pl-10 pr-3 text-sm text-text-primary shadow-xs outline-none transition hover:border-border-strong focus:border-accent"
        />
      </span>
      <span className="mt-1.5 block text-xs text-text-secondary/60">
        Selecione a data e o horário no controle do navegador.
      </span>
    </label>
  )
}
