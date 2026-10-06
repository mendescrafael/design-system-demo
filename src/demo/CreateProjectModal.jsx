import { Button, CopyableValue, Icon, Input, Modal } from '../components/index.js'
import { createProjectModalContent } from './demoData.js'

export function CreateProjectModal({ open, onClose }) {
  const { eyebrow, title, description, cancelLabel, submitLabel, fields, generatedKey } = createProjectModalContent

  return (
    <Modal
      open={open}
      onClose={onClose}
      eyebrow={eyebrow}
      title={title}
      description={description}
      footer={(
        <>
          <Button variant="ghost" onClick={onClose}>{cancelLabel}</Button>
          <Button onClick={onClose}><Icon name="plus" size={17} /> {submitLabel}</Button>
        </>
      )}
    >
      <Input label={fields.name.label} placeholder={fields.name.placeholder} />
      <Input
        label={fields.identifier.label}
        defaultValue={fields.identifier.defaultValue}
        hint={fields.identifier.hint}
      />
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-text-secondary/55">{generatedKey.label}</div>
        <CopyableValue value={generatedKey.value} />
      </div>
    </Modal>
  )
}
