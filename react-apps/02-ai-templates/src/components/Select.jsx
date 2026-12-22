import { ChevronDown } from 'lucide-react'

export default function Select({ label, value, options, onChange, className = '' }) {
  return (
    <div className={`relative ${className}`}>
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full appearance-none rounded-lg border border-line bg-muted pr-10 pl-4 font-mono outline-none focus:border-brand focus:ring-3 focus:ring-brand/25"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-soft" />
    </div>
  )
}
