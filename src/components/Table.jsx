export function Table({
  columns = [],
  rows = [],
  getRowKey = (row, index) => row.id ?? index,
  className = '',
}) {
  return (
    <div className={`overflow-x-auto scrollbar-soft ${className}`}>
      <table className="w-full min-w-[720px] border-collapse text-left">
        <thead>
          <tr className="bg-background/80 text-xs font-semibold uppercase tracking-[0.08em] text-text-secondary/55">
            {columns.map((column) => (
              <th
                key={column.key}
                className={`px-5 py-3 ${column.align === 'right' ? 'text-right' : ''} ${column.headerClassName ?? ''}`}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={getRowKey(row, index)}
              className={`transition hover:bg-accent/10 ${index % 2 ? 'bg-background/35' : 'bg-surface'}`}
            >
              {columns.map((column) => (
                <td
                  key={column.key}
                  className={`px-5 py-4 ${column.align === 'right' ? 'text-right' : ''} ${column.className ?? ''}`}
                >
                  {column.render ? column.render(row, index) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
