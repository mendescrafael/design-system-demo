import { useEffect, useMemo, useState } from 'react'
import { Icon } from './Icon.jsx'

function buildPages(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, 'ellipsis-right', totalPages]
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      'ellipsis-left',
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ]
  }

  return [
    1,
    'ellipsis-left',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis-right',
    totalPages,
  ]
}

export function Pagination({
  totalItems,
  page,
  defaultPage = 1,
  pageSize,
  defaultPageSize = 25,
  pageSizeOptions = [10, 25, 50, 100],
  onPageChange,
  onPageSizeChange,
  className = '',
}) {
  const [internalPage, setInternalPage] = useState(defaultPage)
  const [internalPageSize, setInternalPageSize] = useState(defaultPageSize)

  const controlledPage = page !== undefined
  const controlledPageSize = pageSize !== undefined
  const currentPageSize = controlledPageSize ? pageSize : internalPageSize
  const totalPages = Math.max(1, Math.ceil(totalItems / currentPageSize))
  const requestedPage = controlledPage ? page : internalPage
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages)

  const pages = useMemo(
    () => buildPages(currentPage, totalPages),
    [currentPage, totalPages],
  )

  const rangeStart = totalItems === 0 ? 0 : (currentPage - 1) * currentPageSize + 1
  const rangeEnd = Math.min(currentPage * currentPageSize, totalItems)

  useEffect(() => {
    if (!controlledPage && internalPage > totalPages) {
      setInternalPage(totalPages)
    }
  }, [controlledPage, internalPage, totalPages])

  const changePage = (nextPage) => {
    const safePage = Math.min(Math.max(1, nextPage), totalPages)
    if (!controlledPage) setInternalPage(safePage)
    onPageChange?.(safePage)
  }

  const changePageSize = (event) => {
    const nextSize = Number(event.target.value)

    if (!controlledPageSize) setInternalPageSize(nextSize)
    if (!controlledPage) setInternalPage(1)

    onPageSizeChange?.(nextSize)
    onPageChange?.(1)
  }

  return (
    <div className={`flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between ${className}`}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <label className="flex items-center gap-2 text-sm font-medium text-text-secondary">
          <span>Exibir</span>
          <span className="relative inline-flex">
            <select
              value={currentPageSize}
              onChange={changePageSize}
              className="focus-ring h-10 appearance-none rounded-full border border-border bg-surface py-0 pl-4 pr-10 text-sm font-semibold text-text-primary shadow-xs outline-none transition hover:border-border-strong focus:border-accent"
              aria-label="Itens por página"
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            <Icon
              name="chevronDown"
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary/70"
            />
          </span>
          <span>por página</span>
        </label>

        <span className="text-sm text-text-secondary/65">
          <strong className="font-semibold text-text-primary">{rangeStart}–{rangeEnd}</strong>
          {' '}de{' '}
          <strong className="font-semibold text-text-primary">{totalItems}</strong>
          {' '}itens
        </span>
      </div>

      <nav
        className="flex flex-wrap items-center gap-1 sm:gap-2"
        aria-label="Paginação"
      >
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => changePage(currentPage - 1)}
          className="focus-ring inline-flex h-10 items-center gap-2 rounded-full px-2 text-xs font-semibold text-text-secondary transition hover:bg-background hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Página anterior"
        >
          <Icon name="moveLeft" size={18} />
          <span className="hidden sm:inline">Anterior</span>
        </button>

        <div className="flex items-center gap-1">
          {pages.map((item) => {
            if (typeof item !== 'number') {
              return (
                <span
                  key={item}
                  className="grid h-10 min-w-7 place-items-center px-1 text-sm text-text-secondary/45"
                  aria-hidden="true"
                >
                  …
                </span>
              )
            }

            const active = item === currentPage

            return (
              <button
                key={item}
                type="button"
                onClick={() => changePage(item)}
                aria-current={active ? 'page' : undefined}
                aria-label={active ? `Página ${item}, atual` : `Ir para página ${item}`}
                className={`focus-ring grid h-10 min-w-10 place-items-center rounded-full px-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-primary text-white shadow-xs dark:bg-accent dark:text-accent-contrast'
                    : 'text-text-primary hover:bg-background'
                }`}
              >
                {item}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => changePage(currentPage + 1)}
          className="focus-ring inline-flex h-10 items-center gap-2 rounded-full px-2 text-xs font-semibold text-text-primary transition hover:bg-background disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Próxima página"
        >
          <span className="hidden sm:inline">Próximo</span>
          <Icon name="moveRight" size={18} />
        </button>
      </nav>
    </div>
  )
}
