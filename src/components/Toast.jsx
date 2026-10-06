import { Icon } from './Icon.jsx'
import { feedbackTones } from './semanticStyles.js'

export const TOAST_DURATION_MS = 5000

const variants = {
  success: {
    icon: 'circleCheck',
    iconClass: feedbackTones.success.icon,
    progressClass: feedbackTones.success.progress,
    title: 'Operação concluída',
    message: 'As alterações foram salvas com sucesso.',
  },
  info: {
    icon: 'info',
    iconClass: feedbackTones.info.icon,
    progressClass: feedbackTones.info.progress,
    title: 'Informação',
    message: 'Há uma atualização disponível para este workspace.',
  },
  warning: {
    icon: 'alertTriangle',
    iconClass: feedbackTones.warning.icon,
    progressClass: feedbackTones.warning.progress,
    title: 'Atenção necessária',
    message: 'Revise os dados antes de continuar com esta operação.',
  },
  error: {
    icon: 'circleX',
    iconClass: feedbackTones.danger.icon,
    progressClass: feedbackTones.danger.progress,
    title: 'Não foi possível concluir',
    message: 'Ocorreu um erro ao processar a solicitação. Tente novamente.',
  },
}

export function Toast({ toast, onClose, duration = TOAST_DURATION_MS }) {
  const show = Boolean(toast)
  const variant = variants[toast?.type] ?? variants.info
  const title = toast?.title ?? variant.title
  const message = toast?.message ?? variant.message
  const isAlert = toast?.type === 'error' || toast?.type === 'warning'

  return (
    <div
      className={`fixed right-5 top-5 z-[60] w-[min(420px,calc(100vw-40px))] transition-all duration-200 ${show ? 'translate-y-0 opacity-100' : '-translate-y-3 pointer-events-none opacity-0'}`}
      role={isAlert ? 'alert' : 'status'}
      aria-live={isAlert ? 'assertive' : 'polite'}
      aria-atomic="true"
    >
      <div className="overflow-hidden rounded-xl bg-surface shadow-md">
        <div className="flex items-start gap-3 p-4">
          <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${variant.iconClass}`}>
            <Icon name={variant.icon} size={19} />
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-sm font-semibold text-text-primary">{title}</p>
            <p className="mt-0.5 text-sm leading-5 text-text-secondary/75">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="focus-ring rounded-full p-1.5 text-text-secondary/50 transition hover:bg-background hover:text-text-primary"
            aria-label="Fechar notificação"
          >
            <Icon name="close" size={17} />
          </button>
        </div>

        <div className="h-1 bg-background" aria-hidden="true">
          {show && (
            <div
              key={toast?.id}
              className={`toast-progress h-full w-full ${variant.progressClass}`}
              style={{ animationDuration: `${duration}ms` }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
