import { feedbackTones } from './semanticStyles.js'

export function Badge({ tone = 'neutral', children }) {
  const tones = {
    success: feedbackTones.success.badge,
    warning: feedbackTones.warning.badge,
    danger: feedbackTones.danger.badge,
    info: feedbackTones.info.badge,
    neutral: 'bg-background text-text-secondary/75 before:bg-secondary/45',
    accent: 'bg-accent/35 text-accent-contrast before:bg-brand-accent',
  }

  return <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold before:h-1.5 before:w-1.5 before:rounded-full ${tones[tone]}`}>{children}</span>
}
