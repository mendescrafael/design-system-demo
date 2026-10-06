export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="inline-flex rounded-full bg-surface p-1 shadow-xs" role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={active === tab.id}
          onClick={() => onChange(tab.id)}
          className={`focus-ring rounded-full px-3.5 py-1.5 text-sm font-medium transition ${active === tab.id ? 'bg-secondary text-white shadow-xs dark:bg-accent dark:text-accent-contrast' : 'text-text-secondary/75 hover:bg-background hover:text-text-primary'}`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
