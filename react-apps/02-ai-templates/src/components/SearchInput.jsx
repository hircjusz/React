import { Search } from 'lucide-react'

export default function SearchInput({ value, onChange, inputRef }) {
  return (
    <label className="relative block min-w-full flex-1 sm:min-w-60">
      <span className="sr-only">Search components</span>
      <Search className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-soft" />
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search components..."
        className="h-12 w-full rounded-lg border border-line bg-muted pr-4 pl-12 outline-none placeholder:text-soft focus:border-brand focus:ring-3 focus:ring-brand/25"
      />
    </label>
  )
}
