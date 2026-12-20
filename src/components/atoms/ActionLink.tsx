import type { ComponentProps } from 'react'
import { Button } from '../ui'

type ActionLinkProps = ComponentProps<'a'> & Pick<ComponentProps<typeof Button>, 'tone' | 'size'>

export const ActionLink = ({ tone, size, href, children, ...props }: ActionLinkProps) => {
  const newTab = href?.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener' }
  return (
    <Button asChild tone={tone} size={size}>
      <a href={href} {...newTab} {...props}>
        {children}
      </a>
    </Button>
  )
}
