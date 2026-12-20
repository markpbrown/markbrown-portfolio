import { cn } from 'cn'
import type { ComponentProps } from 'react'

interface NavLinkProps extends ComponentProps<'a'> {
  active?: boolean
}

export const NavLink = ({ active = false, className, children, ...props }: NavLinkProps) => (
  <a
    aria-current={active || undefined}
    className={cn('group pointer-events-auto py-2 no-underline', className)}
    {...props}
  >
    <span className="block border-b-3 border-transparent py-1 group-aria-[current=true]:border-lamp pointer-fine:group-hover:border-lamp">
      {children}
    </span>
  </a>
)
