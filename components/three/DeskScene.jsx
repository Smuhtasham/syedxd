'use client'

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Edges, Environment, Lightformer, useCursor, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { desk } from '@/lib/data'
import { prefersReducedMotion } from '@/lib/runtime'
import SceneBoundary from './SceneBoundary'
import { buildFrames, createTerminal } from './terminal'

const LAPTOP = '/models/laptop.glb'
const LAMP = '/models/lamp.glb'

const PROPS = [
  { url: '/models/boombox.glb', position: [-0.82, 0, -0.16], rotation: [0, 0.38, 0] },
  { url: '/models/plant.glb', position: [0.8, 0, -0.02], rotation: [0, 0.6, 0], scale: 1.2 },
  { url: '/models/gamepad.glb', position: [0.62, 0, 0.24], rotation: [0, -0.7, 0] },
]

const DESK = { w: 2.5, h: 0.05, d: 0.95 }
const LAMP_AT = { position: [0.56, 0, -0.03], rotation: [0, 1.3, 0] }
const BULB = [0, 0.69, -0.176] // in the lamp's own space
const LAMP_AIM = [0.02, 0, 0.12]
const LAMP_POWER = 5
const SCREEN = 'classic_laptop_screen'

const VIEW = { yaw: -0.2, pitch: 0.3, fov: 28 }
const FRAMING = {
  wide: { target: new THREE.Vector3(-0.1, 0.25, 0), height: 1.34, width: 2.45 },
  narrow: { target: new THREE.Vector3(0.24, 0.4, 0), height: 1.2, width: 1.36 },
}
const DRAG_PX = 420
const MAX_DRAG = 0.6

const { clamp, damp, degToRad } = THREE.MathUtils

// `false` turns off Draco, whose decoder would be fetched from a Google CDN.
const useModel = (url) => useGLTF(url, false).scene
const preload = (url) => useGLTF.preload(url, false)
;[LAPTOP, LAMP, ...PROPS.map((p) => p.url)].forEach(preload)

function Model({ url, castShadow = true, ...props }) {
  const scene = useModel(url)
  useLayoutEffect(() => {
    scene.traverse((o) => {
      if (!o.isMesh) return
      o.castShadow = castShadow
      o.receiveShadow = true
    })
  }, [scene, castShadow])
  return <primitive object={scene} {...props} />
}

function Laptop({ active, reduce }) {
  const scene = useModel(LAPTOP)
  const invalidate = useThree((s) => s.invalidate)
  const [terminal] = useState(createTerminal)
  const [frames] = useState(() => buildFrames(desk.terminal))
  const index = useRef(0)

  useLayoutEffect(() => {
    const screen = new THREE.MeshBasicMaterial({ name: SCREEN, map: terminal.texture, toneMapped: false })
    scene.getObjectByName(SCREEN).rotation.x = -0.22
    scene.traverse((o) => {
      if (o.isMesh && o.material.name === SCREEN) o.material = screen
    })
  }, [scene, terminal])

  useEffect(() => {
    if (reduce) {
      terminal.draw(frames.at(-1).lines)
      invalidate()
      return
    }
    if (!active) return
    let timer
    const step = () => {
      const { lines, wait } = frames[index.current]
      terminal.draw(lines)
      invalidate()
      index.current = (index.current + 1) % frames.length
      timer = setTimeout(step, wait)
    }
    step()
    return () => clearTimeout(timer)
  }, [active, reduce, terminal, frames, invalidate])

  return <Model url={LAPTOP} position={[-0.02, 0, 0]} rotation={[0, -0.1, 0]} />
}

function Lamp({ on, onToggle }) {
  const scene = useModel(LAMP)
  const canvas = useThree((s) => s.gl.domElement)
  const invalidate = useThree((s) => s.invalidate)
  const light = useRef(null)
  const shade = useRef(null)
  const bulb = useRef(null)
  const [aim] = useState(() => new THREE.Object3D())
  const [hovered, setHovered] = useState(false)
  useCursor(hovered, 'pointer', 'inherit', canvas)
  useEffect(() => invalidate(), [on, invalidate])

  useLayoutEffect(() => {
    scene.traverse((o) => {
      if (o.isMesh && o.material.name === 'desk_lamp_arm_01_light') bulb.current = o.material
    })
  }, [scene])

  useFrame((_, dt) => {
    const power = on ? LAMP_POWER : 0
    const now = damp(light.current.intensity, power, 7, Math.min(dt, 1 / 30))
    light.current.intensity = now
    shade.current.intensity = now * 0.028
    bulb.current.emissiveIntensity = (now / LAMP_POWER) * 4
    if (Math.abs(now - power) > 0.01) invalidate()
  })

  return (
    <>
      <primitive object={aim} position={LAMP_AIM} />
      <group {...LAMP_AT}>
        <Model url={LAMP} castShadow={false} />
        <pointLight ref={shade} position={BULB} intensity={0} distance={0.4} color="#ffc98a" />
        <spotLight
          ref={light}
          castShadow
          target={aim}
          position={BULB}
          intensity={0}
          angle={0.95}
          penumbra={0.7}
          decay={1.6}
          color="#ffb877"
          shadow-mapSize={[1024, 1024]}
          shadow-camera-near={0.08}
          shadow-camera-far={2.4}
          shadow-bias={-0.0006}
          shadow-normalBias={0.004}
        />
        <mesh
          visible={false}
          position={BULB}
          onClick={(e) => e.delta < 5 && onToggle()}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <sphereGeometry args={[0.15, 12, 12]} />
        </mesh>
      </group>
    </>
  )
}

function Rig({ reduce }) {
  const gl = useThree((s) => s.gl)
  const invalidate = useThree((s) => s.invalidate)
  const look = useRef({ yaw: 0, pitch: 0, drag: 0 })
  const pose = useRef({ yaw: VIEW.yaw, pitch: VIEW.pitch })

  useEffect(() => {
    const el = gl.domElement
    let from = null
    const onDown = (e) => {
      from = e.clientX - look.current.drag * DRAG_PX
      el.setPointerCapture(e.pointerId)
    }
    const onEnd = () => { from = null }
    const onMove = (e) => {
      if (from !== null) look.current.drag = clamp((e.clientX - from) / DRAG_PX, -MAX_DRAG, MAX_DRAG)
      if (e.pointerType === 'mouse' && !reduce) {
        const r = el.getBoundingClientRect()
        look.current.yaw = ((e.clientX - r.left) / r.width - 0.5) * 0.24
        look.current.pitch = ((e.clientY - r.top) / r.height - 0.5) * 0.1
      }
      invalidate()
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onEnd)
    el.addEventListener('pointercancel', onEnd)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onEnd)
      el.removeEventListener('pointercancel', onEnd)
    }
  }, [gl, invalidate, reduce])

  useFrame((state, dt) => {
    const { width, height } = state.size
    const { target, ...fit } = width >= 640 ? FRAMING.wide : FRAMING.narrow
    const yaw = VIEW.yaw + look.current.yaw - look.current.drag
    const pitch = VIEW.pitch + look.current.pitch
    const p = pose.current
    const step = Math.min(dt, 1 / 30)
    p.yaw = damp(p.yaw, yaw, 5, step)
    p.pitch = damp(p.pitch, pitch, 5, step)

    const distance = Math.max(fit.height, (fit.width * height) / width) / 2 / Math.tan(degToRad(VIEW.fov / 2))
    state.camera.position.setFromSphericalCoords(distance, Math.PI / 2 - p.pitch, p.yaw).add(target)
    state.camera.lookAt(target)
    if (Math.abs(p.yaw - yaw) + Math.abs(p.pitch - pitch) > 0.001) state.invalidate()
  })

  return null
}

// Draws one frame while the card is still off-screen, so the scroll doesn't stutter on it.
function Ready({ onReady }) {
  const get = useThree((s) => s.get)
  useEffect(() => {
    const { gl, scene, camera, advance } = get()
    let cancelled = false
    // Every check makes the page wait for the graphics card.
    gl.debug.checkShaderErrors = process.env.NODE_ENV !== 'production'
    // Only the camera moves, so one shadow render is enough.
    gl.shadowMap.autoUpdate = false
    gl.shadowMap.needsUpdate = true
    gl.compileAsync(scene, camera).then(() => {
      if (cancelled) return
      advance(0)
      onReady()
    })
    return () => { cancelled = true }
  }, [get, onReady])
  return null
}

// Kept outside the component: drei re-renders the reflections whenever these elements change.
const lighting = (
  <>
    <ambientLight intensity={0.5} color="#c4b5fd" />
    <directionalLight position={[-3, 2.5, -2]} intensity={1.8} color="#8b5cf6" />
    <pointLight position={[-0.02, 0.36, 0.1]} intensity={0.35} distance={1.5} color="#8b7cf6" />
    {/* Same resolution as the hero's, so the browser reuses its compiled shader instead of freezing for a second. */}
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={2} color="#a78bfa" position={[-4, 2, -2]} scale={[5, 3, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={1} color="#5eead4" position={[4, 1.5, -2]} scale={[3, 2, 1]} target={[0, 0, 0]} />
      <Lightformer form="rect" intensity={0.6} color="#ffffff" position={[0, 4, 2]} scale={[5, 2, 1]} target={[0, 0, 0]} />
      {/* The boombox is bare metal: it looks black unless there is something in front for it to reflect. */}
      <Lightformer form="rect" intensity={3} color="#a99bff" position={[2.6, -1.2, 3.8]} scale={[4, 2.4, 1]} target={[0, 0, 0]} />
    </Environment>
  </>
)

export default function DeskScene({ active, lamp, onToggleLamp, onReady, onError }) {
  const [reduce] = useState(prefersReducedMotion)

  return (
    <SceneBoundary onError={onError}>
      <Canvas
        frameloop={active ? 'demand' : 'never'}
        dpr={[1, 1.5]}
        shadows="percentage"
        camera={{ fov: VIEW.fov, near: 0.1, far: 20 }}
        className="cursor-grab active:cursor-grabbing"
        style={{ touchAction: 'pan-y' }}
      >
        {lighting}
        <Rig reduce={reduce} />

        <Suspense fallback={null}>
          <mesh position={[0, -DESK.h / 2, 0]} receiveShadow>
            <boxGeometry args={[DESK.w, DESK.h, DESK.d]} />
            <meshStandardMaterial color="#1a1430" metalness={0.25} roughness={0.5} />
            <Edges color="#8b5cf6" lineWidth={1.4} toneMapped={false} />
          </mesh>
          <Laptop active={active} reduce={reduce} />
          <Lamp on={lamp} onToggle={onToggleLamp} />
          {PROPS.map((p) => <Model key={p.url} {...p} />)}
          <Ready onReady={onReady} />
        </Suspense>
      </Canvas>
    </SceneBoundary>
  )
}
