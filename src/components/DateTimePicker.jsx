import { useEffect, useMemo, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'

const DEFAULT_TIME_ZONE = 'America/Fortaleza'
const DEFAULT_LOCALE = 'pt-BR'
const pad = (value) => String(value).padStart(2, '0')

function getNow(timeZone) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })

  const parts = Object.fromEntries(
    formatter
      .formatToParts(new Date())
      .filter((part) => part.type !== 'literal')
      .map((part) => [part.type, part.value]),
  )

  return {
    date: `${parts.year}-${parts.month}-${parts.day}`,
    time: `${parts.hour}:${parts.minute}`,
  }
}

function splitValue(value) {
  if (!value) return { date: '', time: '' }

  const [date = '', time = ''] = value.split('T')
  return { date, time: time.slice(0, 5) }
}

function joinValue(date, time) {
  if (!date) return ''
  return time ? `${date}T${time}` : date
}

function parseDate(value) {
  if (!value) return null
  const [year, month, day] = value.split('-').map(Number)
  return { year, month: month - 1, day }
}

function formatDisplay(date, time, locale) {
  if (!date) return ''
  const [year, month, day] = date.split('-').map(Number)
  const label = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)))

  return `${label}${time ? ` ${time}` : ''}`
}

function formatMonth(year, month, locale) {
  const label = new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month, 1)))

  return label.charAt(0).toUpperCase() + label.slice(1)
}

function getWeekdays(locale) {
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    timeZone: 'UTC',
  })

  return Array.from({ length: 7 }, (_, index) => {
    const label = formatter.format(new Date(Date.UTC(2024, 0, 7 + index))).replace('.', '')
    return label.charAt(0).toUpperCase() + label.slice(1)
  })
}

function shiftMonth(year, month, offset) {
  const date = new Date(Date.UTC(year, month + offset, 1))
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() }
}

function calendarCells(year, month) {
  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay()
  const start = new Date(Date.UTC(year, month, 1 - firstWeekday))

  return Array.from({ length: 42 }, (_, index) => {
    const current = new Date(start)
    current.setUTCDate(start.getUTCDate() + index)

    const cellYear = current.getUTCFullYear()
    const cellMonth = current.getUTCMonth()
    const day = current.getUTCDate()

    return {
      date: `${cellYear}-${pad(cellMonth + 1)}-${pad(day)}`,
      day,
      currentMonth: cellMonth === month,
    }
  })
}

export function DateTimePicker({
  label = 'Data e hora',
  value,
  defaultValue,
  onChange,
  min,
  max,
  locale = DEFAULT_LOCALE,
  timeZone = DEFAULT_TIME_ZONE,
  placeholder = 'dd/mm/aaaa hh:mm',
  className = '',
}) {
  const now = useMemo(() => getNow(timeZone), [timeZone])
  const weekdays = useMemo(() => getWeekdays(locale), [locale])
  const initial = splitValue(defaultValue ?? joinValue(now.date, now.time))
  const [internalDate, setInternalDate] = useState(initial.date)
  const [internalTime, setInternalTime] = useState(initial.time)
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)

  const controlled = value !== undefined
  const controlledParts = splitValue(value)
  const date = controlled ? controlledParts.date : internalDate
  const time = controlled ? controlledParts.time : internalTime

  const initialCursor = parseDate(date || now.date)
  const [cursor, setCursor] = useState({
    year: initialCursor.year,
    month: initialCursor.month,
  })

  const cells = useMemo(
    () => calendarCells(cursor.year, cursor.month),
    [cursor.year, cursor.month],
  )

  useEffect(() => {
    if (!open) return undefined

    const selected = parseDate(date)
    if (selected) setCursor({ year: selected.year, month: selected.month })

    const handlePointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false)
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown, true)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown, true)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, date])

  const emitChange = (nextDate, nextTime) => {
    onChange?.(joinValue(nextDate, nextTime))
  }

  const updateValue = (nextDate, nextTime) => {
    if (!controlled) {
      setInternalDate(nextDate)
      setInternalTime(nextTime)
    }
    emitChange(nextDate, nextTime)
  }

  const selectDate = (nextDate) => {
    updateValue(nextDate, time || now.time)
  }

  const selectTime = (event) => {
    updateValue(date || now.date, event.target.value)
  }

  const selectNow = () => {
    const current = getNow(timeZone)
    updateValue(current.date, current.time)
    const today = parseDate(current.date)
    setCursor({ year: today.year, month: today.month })
  }

  const clear = () => {
    updateValue('', '')
  }

  const minDate = min?.split('T')[0]
  const maxDate = max?.split('T')[0]
  const displayValue = formatDisplay(date, time, locale)

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-text-primary">{label}</span>

      <div className="relative">
        <input
          type="text"
          readOnly
          value={displayValue}
          placeholder={placeholder}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="focus-ring h-10 w-full cursor-pointer rounded-full border border-border bg-surface px-3 pr-11 text-sm text-text-primary shadow-xs outline-none transition placeholder:text-text-secondary/45 hover:border-border-strong focus:border-accent"
        />
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="focus-ring absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-text-secondary/60 transition hover:bg-accent/20 hover:text-accent-contrast dark:hover:bg-accent/35"
          aria-label="Abrir calendário"
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          <Icon name="calendar" size={17} />
        </button>
      </div>

      {open && (
        <div
          role="dialog"
          aria-label="Selecionar data e hora"
          className="mt-2 w-full max-w-[23rem] rounded-lg border border-border bg-surface p-4 shadow-lg"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setCursor((current) => shiftMonth(current.year, current.month, -1))}
              className="focus-ring grid h-9 w-9 place-items-center rounded-full text-text-secondary transition hover:bg-background hover:text-text-primary"
              aria-label="Mês anterior"
            >
              <Icon name="chevron" size={17} className="rotate-180" />
            </button>

            <div className="text-center">
              <div className="font-heading text-sm font-semibold text-text-primary">
                {formatMonth(cursor.year, cursor.month, locale)}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCursor((current) => shiftMonth(current.year, current.month, 1))}
              className="focus-ring grid h-9 w-9 place-items-center rounded-full text-text-secondary transition hover:bg-background hover:text-text-primary"
              aria-label="Próximo mês"
            >
              <Icon name="chevron" size={17} />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {weekdays.map((weekday) => (
              <div
                key={weekday}
                className="py-1 text-[11px] font-semibold text-text-secondary/55"
              >
                {weekday}
              </div>
            ))}

            {cells.map((cell) => {
              const selected = cell.date === date
              const today = cell.date === now.date
              const disabled = (minDate && cell.date < minDate) || (maxDate && cell.date > maxDate)

              return (
                <button
                  key={cell.date}
                  type="button"
                  disabled={disabled}
                  onClick={() => selectDate(cell.date)}
                  aria-pressed={selected}
                  className={`focus-ring grid aspect-square min-h-9 place-items-center rounded-full text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-25 ${
                    selected
                      ? 'bg-accent text-accent-contrast shadow-xs'
                      : today
                        ? 'ring-1 ring-accent/60 text-text-primary hover:bg-accent/10'
                        : cell.currentMonth
                          ? 'text-text-primary hover:bg-background'
                          : 'text-text-secondary/35 hover:bg-background hover:text-text-secondary'
                  }`}
                >
                  {cell.day}
                </button>
              )
            })}
          </div>

          <div className="mt-4 border-t border-border-soft pt-4">
            <label className="flex items-center gap-3 rounded-md bg-background/70 px-3 py-2.5">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent/20 text-accent-contrast dark:bg-accent/35">
                <Icon name="clock" size={16} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-text-secondary/45">
                  Horário
                </span>
                <input
                  type="time"
                  value={time}
                  onChange={selectTime}
                  className="datetime-time-input mt-0.5 w-full rounded-full bg-transparent text-sm font-semibold text-text-primary outline-none"
                />
              </span>
            </label>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={selectNow}
              className="focus-ring rounded-md bg-accent px-4 py-2.5 text-sm font-semibold text-accent-contrast shadow-xs transition hover:bg-accent-soft dark:hover:bg-accent/85"
            >
              Agora
            </button>
            <button
              type="button"
              onClick={clear}
              className="focus-ring rounded-md border border-border bg-background px-4 py-2.5 text-sm font-semibold text-text-secondary transition hover:border-border-strong hover:text-text-primary"
            >
              Limpar
            </button>
          </div>
        </div>
      )}

    </div>
  )
}
