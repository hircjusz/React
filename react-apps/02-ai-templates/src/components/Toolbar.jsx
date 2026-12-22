import { useState } from 'react'
import { categories, sortOptions } from '../data'
import FiltersButton from './FiltersButton'
import SearchInput from './SearchInput'
import Select from './Select'
import ViewToggle from './ViewToggle'

// `filters` holds every value; `onChange` receives only the part that changed.
export default function Toolbar({ filters, onChange, searchRef }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="shrink-0 border-b border-line px-4 py-4 lg:px-7">
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          inputRef={searchRef}
          value={filters.query}
          onChange={(query) => onChange({ query })}
        />
        <Select
          label="Category"
          className="w-48 max-sm:flex-1 max-sm:basis-40"
          value={filters.category}
          options={categories}
          onChange={(category) => onChange({ category })}
        />
        <FiltersButton
          open={open}
          hasFilters={filters.scannedOnly}
          onClick={() => setOpen(!open)}
        />
        <ViewToggle value={filters.view} onChange={(view) => onChange({ view })} />
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-soft sm:inline">Sort by</span>
          <Select
            label="Sort by"
            className="w-44"
            value={filters.sort}
            options={sortOptions}
            onChange={(sort) => onChange({ sort })}
          />
        </div>
      </div>
      {open && (
        <label className="mt-4 flex items-center gap-3">
          <input
            type="checkbox"
            checked={filters.scannedOnly}
            onChange={(event) => onChange({ scannedOnly: event.target.checked })}
            className="size-5 accent-brand"
          />
          Only show scanned components
        </label>
      )}
    </div>
  )
}
