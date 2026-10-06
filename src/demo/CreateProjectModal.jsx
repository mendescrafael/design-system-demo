import { Button, CopyableValue, Icon, Input, Modal } from '../components/index.js'

export function CreateProjectModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow="Workspace"
      title="Criar novo projeto"
      description="Configure os dados iniciais. Você poderá alterar tudo depois."
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button onClick={onClose}><Icon name="plus" size={17} /> Criar projeto</Button>
        </>
      )}
    >
      <Input label="Nome do projeto" placeholder="Ex.: Portal de clientes" />
      <Input label="Identificador" defaultValue="PRJ-8NK2M4" hint="Identificadores usam Ubuntu Sans Mono na apresentação final." />
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">Chave gerada</div>
        <CopyableValue value="sk_live_8NK2M4XQ" />
      </div>
    </Modal>
  )
}
