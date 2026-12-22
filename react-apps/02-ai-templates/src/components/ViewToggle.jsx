import { LayoutGrid, Menu } from 'lucide-react'

const views = [
  { id: 'grid', label: 'Grid view', icon: LayoutGrid },
  { id: 'list', label: 'List view', icon: Menu },
]

export default function ViewToggle({ value, onChange }) {
  return (
    <div className="flex h-12 gap-1 rounded-lg border border-line bg-muted p-1">
      {views.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          aria-label={label}
          aria-pressed={value === id}
          className={`grid w-10 place-items-center rounded-md ${
            value === id ? 'bg-line shadow-sm' : 'text-soft hover:text-ink'
          }`}
        >
          <Icon className="size-5" />
        </button>
      ))}
    </div>
  )
}
