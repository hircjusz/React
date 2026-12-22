export default function NavItem({ icon: Icon, label, count, active, onClick }) {
  const look = active
    ? 'border-brand/50 bg-muted font-semibold before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r before:bg-brand'
    : 'border-transparent hover:bg-muted'

  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-current={active ? 'page' : undefined}
        className={`relative flex h-12 w-full items-center gap-3 rounded-md border px-3 font-mono ${look}`}
      >
        <Icon className={`size-5 shrink-0 ${active ? 'text-brand' : 'text-soft'}`} />
        <span className="truncate">{label}</span>
        {count !== undefined && (
          <span className="ml-auto rounded border border-line bg-muted px-2 py-0.5 text-sm font-semibold text-soft">
            {count}
          </span>
        )}
      </button>
    </li>
  )
}
