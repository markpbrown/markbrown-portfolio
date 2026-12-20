import { cn } from 'cn'
import type { ScenePlacement, SceneProps } from './types'

const staged =
  'invisible fixed z-10 opacity-0 transition-[opacity,visibility,translate,scale] duration-200 ease-settle data-[open=true]:visible data-[open=true]:duration-500 data-[open=true]:opacity-100 motion-reduce:transition-none'

const panel =
  'text-panel-fluid tall:inset-x-3 tall:bottom-[calc(14px+env(safe-area-inset-bottom))] tall:translate-y-8 tall:data-[open=true]:translate-y-0 wide:top-1/2 wide:-translate-y-[46%] wide:data-[open=true]:translate-x-0'

const placements: Record<ScenePlacement, string> = {
  flow: 'text-panel-fluid mx-auto w-full max-w-[36em]',
  bubble: `${staged} text-bubble-fluid scale-94 data-[open=true]:scale-100 tall:inset-x-4 tall:top-21 wide:top-1/2 wide:left-[7vw] wide:w-[min(37.6em,47vw)] wide:origin-[100%_70%] wide:-translate-y-1/2`,
  left: `${staged} ${panel} wide:left-[6vw] wide:w-[min(28em,46vw)] short:top-[53%] short:left-[4vw] short:w-[58vw] wide:-translate-x-9`,
  right: `${staged} ${panel} wide:right-[6vw] wide:w-[min(28em,46vw)] wide:translate-x-9`,
  edge: `${staged} ${panel} wide:right-[5vw] wide:w-[min(28em,39vw)] wide:translate-x-9`,
}

export const Scene = ({ placement = 'flow', open, className, ...props }: SceneProps) => (
  <section data-open={open} className={cn(placements[placement], className)} {...props} />
)
