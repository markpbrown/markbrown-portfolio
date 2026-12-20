import { navigation } from '@/content'
import { NavLink } from '../atoms'

interface NavMenuProps {
  chapter: number
  onNavigate: (chapter: number) => void
}

export const NavMenu = ({ chapter, onNavigate }: NavMenuProps) => (
  <nav aria-label="Main" className="flex gap-8.5 tall:gap-[4.4vw]">
    {navigation.map((item) => (
      <NavLink
        key={item.label}
        href={item.href}
        active={item.activeOn.has(chapter)}
        onClick={(event) => {
          event.preventDefault()
          onNavigate(item.chapter)
        }}
      >
        {item.label}
      </NavLink>
    ))}
  </nav>
)
