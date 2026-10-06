import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon.jsx'

const DEFAULT_ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']

function fileKey(file) {
  return `${file.name}:${file.size}:${file.lastModified}`
}

function formatMegabytes(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function ImageUpload({
  maxFiles = 5,
  maxSizeMb = 5,
  acceptedTypes = DEFAULT_ACCEPTED_TYPES,
  onFilesChange,
  className = '',
}) {
  const inputRef = useRef(null)
  const itemsRef = useRef([])
  const [items, setItems] = useState([])
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')

  const maxSizeBytes = maxSizeMb * 1024 * 1024
  const full = items.length >= maxFiles

  useEffect(() => {
    itemsRef.current = items
  }, [items])

  useEffect(() => () => {
    itemsRef.current.forEach((item) => URL.revokeObjectURL(item.preview))
  }, [])

  const notify = (nextItems) => {
    onFilesChange?.(nextItems.map((item) => item.file))
  }

  const addFiles = (fileList) => {
    const incoming = Array.from(fileList ?? [])
    if (!incoming.length) return

    const existingKeys = new Set(items.map((item) => fileKey(item.file)))
    const nextItems = [...items]
    const errors = []

    for (const file of incoming) {
      if (nextItems.length >= maxFiles) {
        errors.push(`Limite de ${maxFiles} imagens atingido.`)
        break
      }

      if (!acceptedTypes.includes(file.type)) {
        errors.push(`${file.name}: formato não suportado.`)
        continue
      }

      if (file.size > maxSizeBytes) {
        errors.push(`${file.name}: excede ${maxSizeMb} MB.`)
        continue
      }

      const key = fileKey(file)
      if (existingKeys.has(key)) {
        errors.push(`${file.name}: arquivo já selecionado.`)
        continue
      }

      existingKeys.add(key)
      nextItems.push({
        id: key,
        file,
        preview: URL.createObjectURL(file),
      })
    }

    setItems(nextItems)
    setError(errors[0] ?? '')
    notify(nextItems)

    if (inputRef.current) inputRef.current.value = ''
  }

  const removeItem = (id) => {
    const item = items.find((current) => current.id === id)
    if (item) URL.revokeObjectURL(item.preview)

    const nextItems = items.filter((current) => current.id !== id)
    setItems(nextItems)
    setError('')
    notify(nextItems)
  }

  const openPicker = () => {
    if (!full) inputRef.current?.click()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openPicker()
    }
  }

  const handleDragEnter = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (!full) setDragging(true)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    event.stopPropagation()
  }

  const handleDragLeave = (event) => {
    event.preventDefault()
    event.stopPropagation()

    if (!event.currentTarget.contains(event.relatedTarget)) {
      setDragging(false)
    }
  }

  const handleDrop = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setDragging(false)

    if (!full) addFiles(event.dataTransfer.files)
  }

  return (
    <div className={className}>
      <input
        ref={inputRef}
        type="file"
        accept={acceptedTypes.join(',')}
        multiple
        className="sr-only rounded-full"
        onChange={(event) => addFiles(event.target.files)}
        aria-label="Selecionar imagens"
      />

      <div
        role="button"
        tabIndex={full ? -1 : 0}
        aria-disabled={full}
        onClick={openPicker}
        onKeyDown={handleKeyDown}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`focus-ring flex min-h-44 w-full cursor-pointer flex-col items-center justify-center rounded-md border border-dashed px-6 py-8 text-center transition ${
          full
            ? 'cursor-not-allowed border-border bg-background/45 opacity-70'
            : dragging
              ? 'border-accent bg-accent/8'
              : 'border-border-strong bg-background/35 hover:border-accent hover:bg-accent/5'
        }`}
      >
        <span
          className={`mb-3 grid h-11 w-11 place-items-center rounded-full transition ${
            dragging ? 'bg-accent/18 text-accent dark:bg-accent/35 dark:text-accent-contrast' : 'bg-surface text-text-secondary shadow-xs'
          }`}
          aria-hidden="true"
        >
          <Icon name="imagePlus" size={22} />
        </span>

        <p className="text-sm font-semibold text-text-primary">
          {full ? 'Limite de imagens atingido' : 'Arraste suas imagens aqui ou selecione'}
        </p>
        <p className="mt-1.5 text-xs leading-5 text-text-secondary/65">
          JPEG, PNG ou WebP · até {maxFiles} imagens no total · máximo {maxSizeMb} MB cada
        </p>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 text-xs">
        <span className={error ? 'text-red-600 dark:text-red-300' : 'text-text-secondary/50'}>
          {error || (items.length ? `${items.length} de ${maxFiles} imagens selecionadas` : 'Nenhuma imagem selecionada')}
        </span>
        {items.length > 0 && (
          <span className="font-mono text-text-secondary/45">
            {items.reduce((total, item) => total + item.file.size, 0) > 0
              ? formatMegabytes(items.reduce((total, item) => total + item.file.size, 0))
              : ''}
          </span>
        )}
      </div>

      {items.length > 0 && (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {items.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-md border border-border bg-surface shadow-xs"
            >
              <img
                src={item.preview}
                alt={item.file.name}
                className="aspect-[4/3] w-full object-cover"
              />

              <div className="flex items-start justify-between gap-2 p-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-text-primary" title={item.file.name}>
                    {item.file.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-text-secondary/50">
                    {formatMegabytes(item.file.size)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    removeItem(item.id)
                  }}
                  className="focus-ring grid h-8 w-8 shrink-0 place-items-center rounded-full text-text-secondary/60 transition hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-300"
                  aria-label={`Remover ${item.file.name}`}
                >
                  <Icon name="x" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
