import { profile } from '@/content'
import { chapters } from '@/story'
import { NavLink } from '../atoms'
import { NavMenu } from '../molecules'

interface SiteHeaderProps {
  chapter: number
  onNavigate: (chapter: number) => void
}

export const SiteHeader = ({ chapter, onNavigate }: SiteHeaderProps) => (
  <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-center justify-between bg-linear-to-b from-[rgb(11_14_21/.78)] to-transparent px-8 pt-[calc(14px+env(safe-area-inset-top))] pb-9 font-display text-[30px] leading-none text-shadow-[0_2px_0_#12151c] tall:px-4.5 tall:pt-[calc(8px+env(safe-area-inset-top))] tall:pb-6 tall:text-[clamp(18px,6.2vw,32px)] short:pt-1 short:text-[24px]">
    <NavLink
      href="#hello"
      onClick={(event) => {
        event.preventDefault()
        onNavigate(chapters.hello)
      }}
    >
      {profile.name}
    </NavLink>
    <NavMenu chapter={chapter} onNavigate={onNavigate} />
  </header>
)
