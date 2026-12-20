import type { ComponentProps } from 'react'

interface ScrollHintProps extends ComponentProps<'p'> {
  visible: boolean
}

export const ScrollHint = ({ visible, ...props }: ScrollHintProps) => (
  <p
    data-visible={visible}
    className="pointer-events-none fixed inset-x-0 bottom-[calc(26px+env(safe-area-inset-bottom))] z-10 text-center font-display text-[28px] leading-none opacity-0 transition-opacity duration-400 text-shadow-[0_2px_0_#12151c] data-[visible=true]:opacity-100 short:hidden"
    {...props}
  />
)
