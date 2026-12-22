import { Folder } from 'lucide-react'
import { navItems } from '../data'
import BrandHeader from './BrandHeader'
import NavItem from './NavItem'
import NavSection from './NavSection'
import SignInLink from './SignInLink'

export default function Sidebar({ open, active, onSelect, onClose }) {
  return (
    <>
      {open && (
        <div onClick={onClose} className="fixed inset-0 z-10 bg-black/40 lg:hidden" />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-20 flex w-65 shrink-0 flex-col border-r border-line bg-surface transition-transform lg:static ${
          open ? '' : 'invisible -translate-x-full lg:hidden'
        }`}
      >
        <BrandHeader onClose={onClose} />
        <nav className="flex-1 overflow-y-auto px-3">
          <NavSection title="Workplace">
            <NavItem
              icon={Folder}
              label="My Components"
              active={active === 'mine'}
              onClick={() => onSelect('mine')}
            />
          </NavSection>
          <NavSection title="Browse">
            {navItems.map((item) => (
              <NavItem
                key={item.id}
                icon={item.icon}
                label={item.label}
                count={item.count}
                active={active === item.id}
                onClick={() => onSelect(item.id)}
              />
            ))}
          </NavSection>
        </nav>
        <SignInLink />
      </aside>
    </>
  )
}
