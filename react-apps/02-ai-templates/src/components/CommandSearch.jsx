export default function CommandSearch({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-12 w-full max-w-lg min-w-0 items-center gap-3 rounded-md border border-line px-4 font-mono text-soft hover:bg-muted"
    >
      <span className="font-bold text-brand">&gt;</span>
      <span className="truncate">Search components...</span>
      <kbd className="ml-auto shrink-0 rounded border border-line bg-muted px-2 py-0.5 text-sm">
        ⌘ K
      </kbd>
    </button>
  )
}
