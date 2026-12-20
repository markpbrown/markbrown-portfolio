import {
  BasicShadowMap,
  DepthTexture,
  HalfFloatType,
  Mesh,
  NearestFilter,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three'
import type { PerspectiveCamera } from 'three'

const ROWS = 320
const MIN_COLUMNS = 260
const WHOLE_PIXEL = 2

const choosePixel = (width: number, height: number) => {
  const wanted = Math.min(height / ROWS, width / MIN_COLUMNS)
  if (wanted >= WHOLE_PIXEL) return Math.round(wanted)
  const density = window.devicePixelRatio
  return Math.max(1, Math.round(wanted * density)) / density
}

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`

const fragmentShader = `
varying vec2 vUv;
uniform sampler2D uColor, uDepth;
uniform vec2 uResolution;
uniform float uNear, uFar, uTime;

float linearDepth(vec2 point) {
  float depth = texture2D(uDepth, point).x * 2.0 - 1.0;
  return 2.0 * uNear * uFar / (uFar + uNear - depth * (uFar - uNear));
}
float bayer2(vec2 cell) {
  cell = mod(floor(cell), 2.0);
  return 2.0 * cell.x + 3.0 * cell.y - 4.0 * cell.x * cell.y;
}
float bayer4(vec2 cell) {
  return (4.0 * bayer2(cell) + bayer2(cell * 0.5)) / 16.0;
}
float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(12.98, 78.23))) * 43758.5);
}
void main() {
  vec2 cell = floor(vUv * uResolution);
  vec2 point = (cell + 0.5) / uResolution;
  vec2 texel = 1.0 / uResolution;
  vec3 color = texture2D(uColor, point).rgb;

  float middle = linearDepth(point);
  float left = linearDepth(point - vec2(texel.x, 0.0));
  float right = linearDepth(point + vec2(texel.x, 0.0));
  float above = linearDepth(point + vec2(0.0, texel.y));
  float below = linearDepth(point - vec2(0.0, texel.y));
  float edge = max(abs(left + right - 2.0 * middle), abs(above + below - 2.0 * middle)) / middle;

  color = pow(max(color, 0.0), vec3(1.0 / 2.2));
  color *= 1.0 - 0.7 * step(0.028, edge);

  float luminance = dot(color, vec3(0.3, 0.59, 0.11));
  float grain = (hash(cell + floor(uTime * 12.0)) - 0.5) * 0.18;
  float stepped = floor(luminance * 10.0 + bayer4(cell) * 0.8 + grain) / 10.0;
  color *= clamp(stepped / max(luminance, 0.001), 0.0, 2.0);

  vec2 offset = (vUv - 0.5) * vec2(min(uResolution.x / uResolution.y, 1.6), 1.0);
  color *= 1.0 - 0.42 * dot(offset, offset);
  gl_FragColor = vec4(color, 1.0);
}`

export const createPixelPipeline = (canvas: HTMLCanvasElement, camera: PerspectiveCamera) => {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: false,
    stencil: false,
    depth: false,
    powerPreference: 'high-performance',
  })
  renderer.setPixelRatio(1)
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = BasicShadowMap
  renderer.shadowMap.autoUpdate = false

  const target = new WebGLRenderTarget(1, 1, {
    minFilter: NearestFilter,
    magFilter: NearestFilter,
    type: HalfFloatType,
    depthTexture: new DepthTexture(1, 1),
  })
  const uniforms = {
    uColor: { value: target.texture },
    uDepth: { value: target.depthTexture },
    uResolution: { value: new Vector2() },
    uNear: { value: camera.near },
    uFar: { value: camera.far },
    uTime: { value: 0 },
  }
  const screen = new Scene()
  const screenCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
  const quad = new Mesh(
    new PlaneGeometry(2, 2),
    new ShaderMaterial({ uniforms, vertexShader, fragmentShader, depthTest: false }),
  )
  quad.frustumCulled = false
  screen.add(quad)

  const resize = (width: number, height: number) => {
    const pixel = choosePixel(width, height)
    const columns = Math.ceil(width / pixel)
    const rows = Math.ceil(height / pixel)
    renderer.setSize(columns, rows, false)
    target.setSize(columns, rows)
    uniforms.uResolution.value.set(columns, rows)
    canvas.style.width = `${columns * pixel}px`
    canvas.style.height = `${rows * pixel}px`
    return { width: columns * pixel, height: rows * pixel }
  }

  const render = (scene: Scene, time: number, refreshShadows: boolean) => {
    uniforms.uTime.value = time
    renderer.shadowMap.needsUpdate = refreshShadows
    renderer.setRenderTarget(target)
    renderer.render(scene, camera)
    renderer.setRenderTarget(null)
    renderer.render(screen, screenCamera)
  }

  const compile = async (scene: Scene) => {
    renderer.setRenderTarget(target)
    const compiled = renderer.compileAsync(scene, camera)
    renderer.setRenderTarget(null)
    await Promise.all([compiled, renderer.compileAsync(screen, screenCamera)])
  }

  const dispose = () => {
    target.depthTexture?.dispose()
    target.dispose()
    renderer.dispose()
  }

  return { resize, render, compile, dispose }
}
