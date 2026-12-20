import type { LinkItem } from '@/content'
import { ActionLink } from '../atoms'

interface LinkRowProps {
  links: LinkItem[]
}

export const LinkRow = ({ links }: LinkRowProps) => (
  <ul className="flex flex-wrap gap-[.55em]">
    {links.map(({ label, href }) => (
      <li key={label}>
        <ActionLink href={href}>{label}</ActionLink>
      </li>
    ))}
  </ul>
)
