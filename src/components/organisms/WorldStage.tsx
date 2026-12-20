import type { PropsWithChildren } from 'react'

interface WorldStageProps extends PropsWithChildren {
  ready: boolean
}

export const WorldStage = ({ ready, children }: WorldStageProps) => (
  <div data-world="stage" className="fixed inset-x-0 top-0 h-lvh overflow-hidden">
    <div
      data-world="safe-area"
      aria-hidden="true"
      className="invisible absolute top-0 h-svh w-px"
    />
    <canvas
      data-world="canvas"
      data-ready={ready}
      aria-hidden="true"
      className="absolute top-0 left-0 block max-w-none opacity-0 transition-opacity duration-700 [image-rendering:pixelated] data-[ready=true]:opacity-100"
    />
    <div
      data-world="perspective"
      className="group/screens pointer-events-none invisible absolute top-0 left-0"
    >
      <div data-world="camera" className="transform-3d">
        {children}
      </div>
    </div>
  </div>
)
