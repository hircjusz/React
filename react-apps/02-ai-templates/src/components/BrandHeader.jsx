import { ChevronsLeft, LayoutGrid } from 'lucide-react'

export default function BrandHeader({ onClose }) {
  return (
    <div className="flex h-18 shrink-0 items-center gap-3 border-b border-line px-4">
      <span className="grid size-10 place-items-center rounded-lg border border-line bg-muted">
        <LayoutGrid className="size-5" />
      </span>
      <span className="font-semibold">AI Templates</span>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close sidebar"
        className="ml-auto grid size-9 place-items-center rounded-md text-soft hover:bg-muted"
      >
        <ChevronsLeft className="size-5" />
      </button>
    </div>
  )
}
