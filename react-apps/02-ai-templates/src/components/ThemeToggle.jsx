import { Moon, Sun } from 'lucide-react'

export default function ThemeToggle({ dark, onToggle }) {
  const Icon = dark ? Moon : Sun

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={dark ? 'Use light theme' : 'Use dark theme'}
      className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-muted"
    >
      <Icon className="size-6" />
    </button>
  )
}
