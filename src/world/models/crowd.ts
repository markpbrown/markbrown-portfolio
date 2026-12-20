import { Group, InstancedMesh, MeshBasicMaterial, Object3D } from 'three'
import { mergeBlocks, mix } from '../core'
import type { Block, Random } from '../core'
import { STAGE_X } from './anchors'

const FAN_COUNT = 34

const fan: Block[] = [
  { size: [0.3, 0.34, 0.3], color: 0xffffff, at: [0, 0.86, 0] },
  { size: [0.5, 0.8, 0.3], color: 0xffffff, at: [0, 0.35, 0] },
]

const raisedArm: Block[] = [
  { size: [0.1, 0.62, 0.1], color: 0xffffff, at: [0.24, 1, 0], turn: [0, 0, -0.2] },
  { size: [0.13, 0.14, 0.1], color: 0xffffff, at: [0.3, 1.36, 0] },
]

export const createCrowd = (random: Random) => {
  const root = new Group()
  root.position.x = STAGE_X + 1
  const fans = Array.from({ length: FAN_COUNT }, (_, index) => ({
    x: random(-5, 5.2),
    z: random(0.7, 2.1),
    phase: random(0, 6.28),
    height: random(-0.42, -0.22),
    cheering: index % 4 === 0,
  }))
  const material = new MeshBasicMaterial({ color: 0x0a0c14 })
  const groups = [false, true].map((cheering) => {
    const members = fans.filter((member) => member.cheering === cheering)
    const geometry = mergeBlocks(cheering ? [...fan, ...raisedArm] : fan)
    const mesh = new InstancedMesh(geometry, material, members.length)
    mesh.frustumCulled = false
    root.add(mesh)
    return { mesh, members }
  })
  const placement = new Object3D()

  const update = (presence: number, time: number, live: number) => {
    root.visible = presence > 0.01
    if (!root.visible) return
    for (const { mesh, members } of groups) {
      members.forEach((member, index) => {
        const bounce = live * Math.abs(Math.sin(time * 4.4 + member.phase * 0.25)) * 0.07
        placement.position.set(member.x, mix(-1.7, member.height, presence) + bounce, member.z)
        placement.updateMatrix()
        mesh.setMatrixAt(index, placement.matrix)
      })
      mesh.instanceMatrix.needsUpdate = true
    }
  }
  return { root, update }
}
