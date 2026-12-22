import { SlidersVertical } from 'lucide-react'

export default function FiltersButton({ open, hasFilters, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className="flex h-12 items-center gap-2 rounded-md bg-brand px-4 font-mono font-semibold text-white transition hover:brightness-95 active:scale-95"
    >
      <SlidersVertical className="size-4" />
      Filters
      {hasFilters && <span className="size-2 rounded-full bg-white/80" />}
    </button>
  )
}
