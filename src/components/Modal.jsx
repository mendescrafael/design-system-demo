import { Button } from './Button.jsx'
import { CopyableValue } from './CopyableValue.jsx'
import { Icon } from './Icon.jsx'
import { Input } from './Input.jsx'

export function Modal({ open, onClose }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 p-4 backdrop-blur-[2px]" role="presentation" onMouseDown={onClose}>
      <div className="w-full max-w-lg overflow-hidden rounded-xl bg-surface shadow-lg" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex items-start justify-between gap-4 px-6 pb-3 pt-6">
          <div>
            <div className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-text-secondary/55">Workspace</div>
            <h2 id="modal-title" className="font-heading text-xl font-bold text-text-primary">Criar novo projeto</h2>
            <p className="mt-1 text-sm text-text-secondary/75">Configure os dados iniciais. Você poderá alterar tudo depois.</p>
          </div>
          <button onClick={onClose} className="focus-ring rounded-full p-2 text-text-secondary/50 transition hover:bg-background hover:text-text-primary" aria-label="Fechar modal">
            <Icon name="close" />
          </button>
        </div>
        <div className="space-y-4 px-6 py-5">
          <Input label="Nome do projeto" placeholder="Ex.: Portal de clientes" />
          <Input label="Identificador" defaultValue="PRJ-8NK2M4" hint="Identificadores usam Ubuntu Sans Mono na apresentação final." />
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Chave gerada</div>
            <CopyableValue value="sk_live_8NK2M4XQ" />
          </div>
        </div>
        <div className="flex justify-end gap-2 bg-background/65 px-6 py-4">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button onClick={onClose}><Icon name="plus" size={17}/> Criar projeto</Button>
        </div>
      </div>
    </div>
  )
}
