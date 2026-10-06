import { useState } from 'react'

export function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 50,
  suffix = '',
  onChange,
  className = '',
}) {
  const [internalValue, setInternalValue] = useState(defaultValue)
  const controlled = value !== undefined
  const currentValue = controlled ? value : internalValue
  const range = max - min
  const progress = range > 0
    ? Math.min(100, Math.max(0, ((currentValue - min) / range) * 100))
    : 0

  const handleChange = (event) => {
    const next = Number(event.target.value)
    if (!controlled) setInternalValue(next)
    onChange?.(next)
  }

  return (
    <label className={`block ${className}`}>
      <span className="mb-2 flex items-center justify-between gap-4">
        <span className="text-sm font-semibold text-text-primary">{label}</span>
        <span className="rounded-full bg-background px-2.5 py-1 font-mono text-xs font-semibold text-text-secondary">
          {currentValue}{suffix}
        </span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={currentValue}
        onChange={handleChange}
        className="slider-control focus-ring w-full cursor-pointer"
        style={{ '--slider-progress': `${progress}%` }}
      />
      <span className="mt-2 flex justify-between font-mono text-[11px] text-text-secondary/50">
        <span>{min}{suffix}</span>
        <span>{max}{suffix}</span>
      </span>
    </label>
  )
}
