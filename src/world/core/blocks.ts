import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  Euler,
  Group,
  Material,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Quaternion,
  Vector3,
} from 'three'
import type { Block } from './types'

const cube = new BoxGeometry(1, 1, 1)
const cubePositions = cube.getAttribute('position')
const cubeNormals = cube.getAttribute('normal')
const cubeIndex = cube.getIndex()!

const litMaterial = new MeshLambertMaterial({ vertexColors: true })
const glowMaterial = new MeshBasicMaterial({ vertexColors: true })

export const mergeBlocks = (blocks: Block[]) => {
  const vertices = cubePositions.count
  const positions = new Float32Array(blocks.length * vertices * 3)
  const normals = new Float32Array(blocks.length * vertices * 3)
  const colors = new Float32Array(blocks.length * vertices * 3)
  const indices = new Uint16Array(blocks.length * cubeIndex.count)
  const matrix = new Matrix4()
  const rotation = new Quaternion()
  const euler = new Euler()
  const color = new Color()
  const point = new Vector3()

  blocks.forEach((block, blockIndex) => {
    rotation.setFromEuler(euler.set(...(block.turn ?? [0, 0, 0])))
    matrix.compose(new Vector3(...block.at), rotation, new Vector3(...block.size))
    color.setHex(block.color)
    const offset = blockIndex * vertices

    for (let vertex = 0; vertex < vertices; vertex++) {
      const target = (offset + vertex) * 3
      point
        .fromBufferAttribute(cubePositions, vertex)
        .applyMatrix4(matrix)
        .toArray(positions, target)
      point
        .fromBufferAttribute(cubeNormals, vertex)
        .applyQuaternion(rotation)
        .toArray(normals, target)
      color.toArray(colors, target)
    }
    for (let index = 0; index < cubeIndex.count; index++) {
      indices[blockIndex * cubeIndex.count + index] = cubeIndex.getX(index) + offset
    }
  })

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new BufferAttribute(normals, 3))
  geometry.setAttribute('color', new BufferAttribute(colors, 3))
  geometry.setIndex(new BufferAttribute(indices, 1))
  return geometry
}

export const createBlockMesh = (blocks: Block[], material: Material, shadows = false) => {
  const mesh = new Mesh(mergeBlocks(blocks), material)
  mesh.castShadow = shadows
  mesh.receiveShadow = shadows
  return mesh
}

export const createBlocks = (blocks: Block[]) => {
  const group = new Group()
  const lit = blocks.filter((block) => !block.glow)
  const glowing = blocks.filter((block) => block.glow)
  if (lit.length) group.add(createBlockMesh(lit, litMaterial, true))
  if (glowing.length) group.add(createBlockMesh(glowing, glowMaterial))
  return group
}
