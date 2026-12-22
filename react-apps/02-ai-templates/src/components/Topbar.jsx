import { Menu } from 'lucide-react'
import CommandSearch from './CommandSearch'
import GithubButton from './GithubButton'
import ThemeToggle from './ThemeToggle'

export default function Topbar({ sidebarOpen, onOpenSidebar, onSearch, dark, onToggleTheme }) {
  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-line px-4 lg:px-7">
      {!sidebarOpen && (
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open sidebar"
          className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-muted"
        >
          <Menu className="size-6" />
        </button>
      )}
      <CommandSearch onClick={onSearch} />
      <div className="ml-auto flex items-center gap-2">
        <GithubButton stars="35.2k" />
        <ThemeToggle dark={dark} onToggle={onToggleTheme} />
      </div>
    </header>
  )
}
