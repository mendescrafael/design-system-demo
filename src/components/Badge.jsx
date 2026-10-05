export function Badge({ tone = 'neutral', children }) {
  const tones = {
    success: 'bg-emerald-50 text-emerald-700 before:bg-emerald-500 dark:bg-emerald-500/15 dark:text-emerald-300',
    warning: 'bg-amber-50 text-amber-800 before:bg-amber-500 dark:bg-amber-500/15 dark:text-amber-200',
    danger: 'bg-red-50 text-red-700 before:bg-red-500 dark:bg-red-500/15 dark:text-red-300',
    info: 'bg-sky-50 text-sky-700 before:bg-sky-500 dark:bg-sky-500/15 dark:text-sky-300',
    neutral: 'bg-background text-text-secondary/75 before:bg-secondary/45',
    accent: 'bg-primary text-white before:bg-brand-accent dark:bg-white dark:text-black',
  }

  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold before:h-1.5 before:w-1.5 before:rounded-full ${tones[tone]}`}>{children}</span>
}
