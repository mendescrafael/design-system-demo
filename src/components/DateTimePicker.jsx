import { useMemo, useState } from 'react'
import { Icon } from './Icon.jsx'

const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']

function sameDate(a, b) {
  return a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate()
}

export function DateTimePicker() {
  const today = useMemo(() => new Date(), [])
  const [selectedDate, setSelectedDate] = useState(today)
  const [monthCursor, setMonthCursor] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [time, setTime] = useState('14:30')

  const year = monthCursor.getFullYear()
  const month = monthCursor.getMonth()
  const firstWeekday = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const days = Array.from({ length: firstWeekday + daysInMonth }, (_, index) => (
    index < firstWeekday ? null : index - firstWeekday + 1
  ))

  const monthLabel = monthCursor.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })

  const selectedLabel = selectedDate.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  const moveMonth = (offset) => {
    setMonthCursor(new Date(year, month + offset, 1))
  }

  const selectDay = (day) => {
    setSelectedDate(new Date(year, month, day))
  }

  const selectToday = () => {
    setSelectedDate(today)
    setMonthCursor(new Date(today.getFullYear(), today.getMonth(), 1))
  }

  return (
    <div className="rounded-md border border-border bg-surface p-4 shadow-xs">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          className="focus-ring grid h-9 w-9 place-items-center rounded-full text-text-secondary transition hover:bg-background hover:text-text-primary"
          onClick={() => moveMonth(-1)}
          aria-label="Mês anterior"
        >
          <Icon name="chevron" size={17} className="rotate-180" />
        </button>
        <div className="text-center">
          <div className="font-heading text-sm font-semibold capitalize text-text-primary">{monthLabel}</div>
          <button type="button" className="mt-0.5 text-xs font-medium text-link hover:text-link-hover hover:underline" onClick={selectToday}>
            Hoje
          </button>
        </div>
        <button
          type="button"
          className="focus-ring grid h-9 w-9 place-items-center rounded-full text-text-secondary transition hover:bg-background hover:text-text-primary"
          onClick={() => moveMonth(1)}
          aria-label="Próximo mês"
        >
          <Icon name="chevron" size={17} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {weekdays.map((weekday, index) => (
          <div key={`${weekday}-${index}`} className="py-1 text-[11px] font-semibold uppercase text-text-secondary/45">
            {weekday}
          </div>
        ))}
        {days.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />

          const candidate = new Date(year, month, day)
          const selected = sameDate(candidate, selectedDate)
          const isToday = sameDate(candidate, today)

          return (
            <button
              key={day}
              type="button"
              onClick={() => selectDay(day)}
              aria-pressed={selected}
              className={`focus-ring grid aspect-square place-items-center rounded-full text-xs font-semibold transition ${
                selected
                  ? 'bg-accent text-primary shadow-xs'
                  : isToday
                    ? 'ring-1 ring-accent/55 text-text-primary hover:bg-background'
                    : 'text-text-secondary hover:bg-background hover:text-text-primary'
              }`}
            >
              {day}
            </button>
          )
        })}
      </div>

      <div className="mt-4 border-t border-border-soft pt-4">
        <label className="block">
          <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-text-primary">
            <Icon name="clock" size={16} className="text-text-secondary/60" />
            Horário
          </span>
          <input
            type="time"
            value={time}
            onChange={(event) => setTime(event.target.value)}
            className="focus-ring h-10 w-full rounded-sm border border-border bg-surface px-3 text-sm text-text-primary outline-none transition hover:border-border-strong focus:border-accent"
          />
        </label>
      </div>

      <div className="mt-4 rounded-sm bg-background p-3">
        <div className="flex items-start gap-2">
          <Icon name="calendar" size={17} className="mt-0.5 shrink-0 text-accent" />
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.1em] text-text-secondary/45">Selecionado</div>
            <div className="mt-1 text-sm font-semibold text-text-primary">{selectedLabel} · {time}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
