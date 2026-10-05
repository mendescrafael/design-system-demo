import { useState } from 'react'
import { Icon } from './Icon.jsx'

const pad = (value) => String(value).padStart(2, '0')

function toParts(date) {
  return {
    date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  }
}

function splitValue(value) {
  if (!value) return toParts(new Date())

  const [date = '', time = ''] = value.split('T')
  return {
    date,
    time: time.slice(0, 5),
  }
}

function joinValue(date, time) {
  if (!date || !time) return ''
  return `${date}T${time}`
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
  const initial = splitValue(defaultValue)
  const [internalDate, setInternalDate] = useState(initial.date)
  const [internalTime, setInternalTime] = useState(initial.time)
  const controlled = value !== undefined
  const controlledParts = splitValue(value)

  const date = controlled ? controlledParts.date : internalDate
  const time = controlled ? controlledParts.time : internalTime

  const emitChange = (nextDate, nextTime) => {
    onChange?.(joinValue(nextDate, nextTime))
  }

  const handleDateChange = (event) => {
    const nextDate = event.target.value
    if (!controlled) setInternalDate(nextDate)
    emitChange(nextDate, time)
  }

  const handleTimeChange = (event) => {
    const nextTime = event.target.value
    if (!controlled) setInternalTime(nextTime)
    emitChange(date, nextTime)
  }

  const setNow = () => {
    const now = toParts(new Date())
    if (!controlled) {
      setInternalDate(now.date)
      setInternalTime(now.time)
    }
    emitChange(now.date, now.time)
  }

  const minDate = min?.split('T')[0]
  const maxDate = max?.split('T')[0]

  return (
    <div className={className}>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-text-primary">{label}</span>
        <span className="text-xs text-text-secondary/50">Horário local</span>
      </div>

      <div className="overflow-hidden rounded-md border border-border bg-surface shadow-xs transition hover:border-border-strong focus-within:border-accent focus-within:ring-3 focus-within:ring-accent/20">
        <div className="grid sm:grid-cols-[minmax(0,1.1fr)_1px_minmax(0,0.8fr)_auto] sm:items-stretch">
          <label className="flex min-w-0 items-center gap-3 px-4 py-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/12 text-accent">
              <Icon name="calendar" size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary/45">Data</span>
              <input
                type="date"
                value={date}
                min={minDate}
                max={maxDate}
                onChange={handleDateChange}
                className="mt-0.5 w-full min-w-0 bg-transparent text-sm font-semibold text-text-primary outline-none"
              />
            </span>
          </label>

          <span aria-hidden="true" className="hidden bg-border-soft sm:block" />

          <label className="flex min-w-0 items-center gap-3 border-t border-border-soft px-4 py-3 sm:border-t-0">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary/8 text-secondary dark:bg-white/8 dark:text-text-secondary">
              <Icon name="clock" size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary/45">Horário</span>
              <input
                type="time"
                value={time}
                onChange={handleTimeChange}
                className="mt-0.5 w-full min-w-0 bg-transparent text-sm font-semibold text-text-primary outline-none"
              />
            </span>
          </label>

          <div className="flex items-center border-t border-border-soft p-2 sm:border-t-0 sm:pl-0 sm:pr-3">
            <button
              type="button"
              onClick={setNow}
              className="focus-ring w-full rounded-full bg-background px-3 py-2 text-xs font-semibold text-text-secondary transition hover:bg-accent/14 hover:text-primary sm:w-auto"
            >
              Agora
            </button>
          </div>
        </div>
      </div>

      <p className="mt-1.5 text-xs leading-5 text-text-secondary/55">
        Escolha data e horário no mesmo controle ou use “Agora”.
      </p>
    </div>
  )
}
