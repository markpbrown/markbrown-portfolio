import type { LinkItem } from '@/content'
import { ActionLink } from '../atoms'

interface ContactListProps {
  links: LinkItem[]
}

export const ContactList = ({ links }: ContactListProps) => (
  <ul className="mt-[1.2em] grid gap-[.5em]">
    {links.map(({ label, href, detail }) => (
      <li key={label}>
        <ActionLink href={href} size="row">
          <span>{label}</span>
          <span className="text-[.76em] opacity-75">{detail}</span>
        </ActionLink>
      </li>
    ))}
  </ul>
)
