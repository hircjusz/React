import { useEffect, useRef, useState } from 'react'
import CardGrid from './components/CardGrid'
import Sidebar from './components/Sidebar'
import Toolbar from './components/Toolbar'
import Topbar from './components/Topbar'
import { components } from './data'

const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(isDesktop)
  const [section, setSection] = useState('skills')
  const [dark, setDark] = useState(false)
  const [filters, setFilters] = useState({
    query: '',
    category: 'development',
    scannedOnly: false,
    sort: 'Most Popular',
    view: 'grid',
  })
  const searchRef = useRef(null)

  // Cmd+K or Ctrl+K jumps to the search field
  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  function selectSection(id) {
    setSection(id)
    if (!isDesktop()) setSidebarOpen(false)
  }

  // Not state: worked out again from state on every render
  const visible = components
    .filter((item) => item.type === section)
    .filter((item) => filters.category === 'all' || item.category === filters.category)
    .filter((item) => !filters.scannedOnly || item.scanned)
    .filter((item) => item.name.toLowerCase().includes(filters.query.trim().toLowerCase()))
    .sort((a, b) =>
      filters.sort === 'Name' ? a.name.localeCompare(b.name) : b.downloads - a.downloads,
    )

  return (
    <div className="flex h-dvh overflow-hidden bg-surface font-sans text-ink">
      <Sidebar
        open={sidebarOpen}
        active={section}
        onSelect={selectSection}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar
          sidebarOpen={sidebarOpen}
          onOpenSidebar={() => setSidebarOpen(true)}
          onSearch={() => searchRef.current.focus()}
          dark={dark}
          onToggleTheme={() => setDark(!dark)}
        />
        <Toolbar
          filters={filters}
          onChange={(change) => setFilters({ ...filters, ...change })}
          searchRef={searchRef}
        />
        <main className="flex-1 overflow-y-auto p-4 lg:p-7">
          <CardGrid items={visible} view={filters.view} />
        </main>
      </div>
    </div>
  )
}
