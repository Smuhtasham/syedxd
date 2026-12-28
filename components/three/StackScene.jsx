'use client'

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Edges, Environment, Float, Html, Lightformer, PerformanceMonitor, Sparkles, useCursor } from '@react-three/drei'
import * as THREE from 'three'
import { heroState, prefersReducedMotion, scrollToTarget } from '@/lib/runtime'
import SceneBoundary from './SceneBoundary'

const SLAB = { w: 3.2, h: 0.16, d: 2.2 }
const GAP = { min: 0.85, max: 1.75 }
const TOP = SLAB.h / 2 + 0.012
const SPREAD = 0.18
const LIFT = 0.3
const LABEL_PX = 215

const LAYERS = [
  { key: 'client', label: 'Client', sub: 'React · Next', color: '#a78bfa' },
  { key: 'server', label: 'Server', sub: 'Node · Nest', color: '#8b5cf6' },
  { key: 'data', label: 'Data', sub: 'Mongo · Web3', color: '#5eead4' },
]

// Vertical "wires" between layers that packets travel along.
const BEAMS = [
  [-1.05, -0.55], [-0.4, 0.5], [0.25, -0.2], [0.9, 0.55], [1.2, -0.6],
]
const PACKET_COUNT = 30
const UP_COLOR = new THREE.Color('#5eead4')
const DOWN_COLOR = new THREE.Color('#c4b5fd')

const { damp, lerp } = THREE.MathUtils

// y of layer i (0 = top) for a given gap
const layerY = (i, gap) => (1 - i) * gap

function makePackets() {
  return Array.from({ length: PACKET_COUNT }, (_, i) => ({
    gapIndex: i % 2,
    beam: BEAMS[Math.floor(Math.random() * BEAMS.length)],
    up: Math.random() > 0.5,
    speed: 0.25 + Math.random() * 0.45,
    phase: Math.random(),
  }))
}

function makeCells() {
  const out = []
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 4; c++)
      out.push({ x: -1.08 + c * 0.72, z: -0.6 + r * 0.6, speed: 1 + Math.random() * 3, phase: Math.random() * 10 })
  return out
}

function Packets({ gapRef, boostRef, reduce }) {
  const mesh = useRef(null)
  const lines = useRef(null)
  const [packets] = useState(makePackets)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const linePositions = useMemo(() => new Float32Array(2 * BEAMS.length * 2 * 3), [])
  const colors = useMemo(() => new Float32Array(PACKET_COUNT * 3), [])

  useLayoutEffect(() => {
    packets.forEach((p, i) => mesh.current.setColorAt(i, p.up ? UP_COLOR : DOWN_COLOR))
    mesh.current.instanceColor.needsUpdate = true
  }, [packets])

  const time = useRef(0)

  useFrame((_, dt) => {
    const gap = gapRef.current
    if (!reduce) time.current += dt * boostRef.current
    const t = time.current

    packets.forEach((p, i) => {
      const low = layerY(p.gapIndex + 1, gap) + SLAB.h / 2
      const high = layerY(p.gapIndex, gap) - SLAB.h / 2
      const k = (p.phase + t * p.speed) % 1
      const y = p.up ? lerp(low, high, k) : lerp(high, low, k)
      const s = Math.sin(Math.PI * k)
      dummy.position.set(p.beam[0], y, p.beam[1])
      dummy.scale.setScalar(0.4 + s * 0.6)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true

    let v = 0
    for (let g = 0; g < 2; g++) {
      const low = layerY(g + 1, gap) + SLAB.h / 2
      const high = layerY(g, gap) - SLAB.h / 2
      for (const [x, z] of BEAMS) {
        linePositions.set([x, low, z, x, high, z], v)
        v += 6
      }
    }
    lines.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <>
      <instancedMesh ref={mesh} args={[null, null, PACKET_COUNT]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial toneMapped={false} />
        <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      </instancedMesh>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#a78bfa" transparent opacity={0.18} toneMapped={false} />
      </lineSegments>
    </>
  )
}

function Tile({ position, size, color, opacity = 0.5 }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
    </mesh>
  )
}

// A wireframe page layout on the client layer.
function ClientTop({ color }) {
  const y = TOP
  return (
    <group>
      <Tile position={[0, y, -0.85]} size={[2.8, 0.02, 0.16]} color={color} opacity={0.7} />
      <Tile position={[-1.1, y, 0.18]} size={[0.5, 0.02, 1.4]} color={color} opacity={0.35} />
      {[-0.4, 0.3, 1.0].map((x) => (
        <Tile key={x} position={[x, y, -0.33]} size={[0.56, 0.02, 0.5]} color={color} opacity={0.55} />
      ))}
      <Tile position={[0.3, y, 0.48]} size={[1.96, 0.02, 0.56]} color={color} opacity={0.3} />
    </group>
  )
}

// Rack units with blinking status lights on the server layer.
function ServerTop({ color, reduce }) {
  const mesh = useRef(null)
  const [cells] = useState(makeCells)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const colors = useMemo(() => new Float32Array(cells.length * 3), [cells])
  const base = useMemo(() => new THREE.Color(color).multiplyScalar(0.35), [color])
  const bright = useMemo(() => new THREE.Color('#ede9fe'), [])
  const tmp = useMemo(() => new THREE.Color(), [])

  useLayoutEffect(() => {
    cells.forEach((cell, i) => {
      dummy.position.set(cell.x, TOP + 0.03, cell.z)
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
      mesh.current.setColorAt(i, base)
    })
    mesh.current.instanceMatrix.needsUpdate = true
    mesh.current.instanceColor.needsUpdate = true
  }, [cells, dummy, base])

  useFrame(({ clock }) => {
    if (reduce) return
    const t = clock.elapsedTime
    cells.forEach((cell, i) => {
      const on = Math.sin(t * cell.speed + cell.phase) > 0.55 ? 1 : 0
      mesh.current.setColorAt(i, tmp.copy(base).lerp(bright, on * 0.85))
    })
    mesh.current.instanceColor.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh} args={[null, null, cells.length]}>
      <boxGeometry args={[0.5, 0.05, 0.36]} />
      <meshBasicMaterial toneMapped={false} />
      <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
    </instancedMesh>
  )
}

// Database cylinders on the data layer.
function DataTop({ color }) {
  return (
    <group>
      {[-0.95, 0, 0.95].map((x) => (
        <group key={x} position={[x, TOP, 0]}>
          {[0, 1, 2].map((j) => (
            <mesh key={j} position={[0, 0.045 + j * 0.1, 0]}>
              <cylinderGeometry args={[0.28, 0.28, 0.07, 40]} />
              <meshBasicMaterial color={color} transparent opacity={0.35 + j * 0.15} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

function Slab({ layer, index, hovered, setHovered, showLabels, reduce, innerRef }) {
  const lift = useRef(null)
  const material = useRef(null)
  const active = hovered === index

  useFrame((_, dt) => {
    lift.current.position.y = damp(lift.current.position.y, active ? LIFT : 0, 8, dt)
    material.current.emissiveIntensity = damp(material.current.emissiveIntensity, active ? 0.45 : 0, 6, dt)
  })

  return (
    <group ref={innerRef}>
      {/* The only hover target, covering the layer at rest and lifted. Handlers on the moving parts make the hover flicker. */}
      <mesh
        visible={false}
        position={[0, (LIFT - SPREAD) / 2, 0]}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(index)
        }}
        onPointerOut={() => setHovered((h) => (h === index ? null : h))}
        onClick={(e) => {
          e.stopPropagation()
          scrollToTarget('#stack')
        }}
      >
        <boxGeometry args={[SLAB.w, SLAB.h + SPREAD + LIFT, SLAB.d]} />
      </mesh>
      <group ref={lift}>
        <mesh>
          <boxGeometry args={[SLAB.w, SLAB.h, SLAB.d]} />
          <meshStandardMaterial
            ref={material}
            color="#16102a"
            emissive={layer.color}
            emissiveIntensity={0}
            metalness={0.6}
            roughness={0.22}
            envMapIntensity={1.5}
          />
          <Edges color={active ? '#ffffff' : layer.color} lineWidth={active ? 2 : 1.4} threshold={15} toneMapped={false} />
        </mesh>
        {index === 0 && <ClientTop color={layer.color} />}
        {index === 1 && <ServerTop color={layer.color} reduce={reduce} />}
        {index === 2 && <DataTop color={layer.color} />}
        {showLabels && (
          <Html position={[SLAB.w / 2 + 0.12, 0, -SLAB.d / 2]} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <div
              className="flex items-center gap-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.18em] transition-all duration-300"
              style={{ transform: active ? 'translateX(6px)' : 'none', opacity: hovered === null || active ? 1 : 0.35 }}
            >
              <span className="h-px w-8" style={{ background: active ? layer.color : 'rgb(255 255 255 / 0.25)' }} />
              <span className="text-fg">{layer.label}</span>
              <span style={{ color: active ? layer.color : 'var(--color-dim)' }}>{layer.sub}</span>
            </div>
          </Html>
        )}
      </group>
    </group>
  )
}

function Stack({ reduce, onHover }) {
  const outer = useRef(null)
  const inner = useRef(null)
  const layerRefs = useRef([])
  const gap = useRef(GAP.min)
  const boost = useRef(1)
  const pointer = useRef({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(null)
  const { viewport, size } = useThree()
  const wide = size.width >= 900

  useCursor(hovered !== null)
  useEffect(() => onHover?.(hovered === null ? null : LAYERS[hovered]), [hovered, onHover])

  useEffect(() => {
    if (reduce) return
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce])

  const scale = wide ? Math.min(0.88, viewport.width / 11.4) : Math.min(0.72, viewport.width / 5.1)
  const labels = LABEL_PX / viewport.factor
  const baseX = wide ? Math.min(viewport.width * 0.19, viewport.width / 2 - 2.1 * scale - labels) : 0
  const baseY = wide ? 0.4 : viewport.height * 0.25

  useFrame(({ clock }, dt) => {
    const p = heroState.progress
    const pe = 1 - (1 - p) * (1 - p)
    const t = clock.elapsedTime
    const idle = reduce ? 0 : Math.sin(t * 0.35) * 0.12
    const spread = hovered === null ? 0 : SPREAD

    gap.current = damp(gap.current, lerp(GAP.min, GAP.max, pe) + spread, 6, dt)
    boost.current = damp(boost.current, hovered === null ? 1 : 2.6, 4, dt)
    layerRefs.current.forEach((g, i) => g && (g.position.y = layerY(i, gap.current)))

    inner.current.rotation.y = damp(inner.current.rotation.y, -0.62 + idle + pointer.current.x * 0.35 + pe * 0.5, 3, dt)
    inner.current.rotation.x = damp(inner.current.rotation.x, 0.5 - pointer.current.y * 0.14 + pe * 0.25, 3, dt)
    outer.current.position.y = damp(outer.current.position.y, baseY + pe * 0.9, 6, dt)
  })

  return (
    <group ref={outer} position={[baseX, baseY, 0]} scale={scale}>
      <Float speed={reduce ? 0 : 1.1} rotationIntensity={0.12} floatIntensity={0.35}>
        <group ref={inner} rotation={[0.5, -0.62, 0]}>
          {LAYERS.map((layer, i) => (
            <Slab
              key={layer.key}
              layer={layer}
              index={i}
              hovered={hovered}
              setHovered={setHovered}
              showLabels={wide}
              reduce={reduce}
              innerRef={(el) => (layerRefs.current[i] = el)}
            />
          ))}
          <Packets gapRef={gap} boostRef={boost} reduce={reduce} />
        </group>
      </Float>
    </group>
  )
}

// Without memo, every hover re-renders the hero and drei redraws the reflections.
const Scene = memo(function Scene({ reduce, onHover }) {
  return (
    <>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 6, 4]} intensity={1.2} color="#ede9fe" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} color="#a78bfa" position={[-5, 3, 3]} scale={[6, 3, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={2} color="#5eead4" position={[5, -2, 3]} scale={[5, 2, 1]} target={[0, 0, 0]} />
        <Lightformer form="ring" intensity={1.5} color="#ffffff" position={[0, 6, -2]} scale={3} target={[0, 0, 0]} />
      </Environment>
      <Stack reduce={reduce} onHover={onHover} />
      <Sparkles count={45} scale={[12, 6, 4]} size={2.2} speed={reduce ? 0 : 0.25} opacity={0.45} color="#c4b5fd" />
    </>
  )
})

export default function StackScene({ eventSource, onHover }) {
  const wrap = useRef(null)
  const [active, setActive] = useState(true)
  const [shown, setShown] = useState(false)
  const [dpr, setDpr] = useState(1)
  const [reduce] = useState(prefersReducedMotion)

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '120px' })
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrap}
      className="h-full w-full transition-opacity duration-1000"
      style={{ opacity: shown ? 1 : 0 }}
    >
      <SceneBoundary>
        <Canvas
          frameloop={active ? 'always' : 'never'}
          dpr={dpr}
          camera={{ position: [0, 0, 10], fov: 30 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          eventSource={eventSource}
          eventPrefix="page"
          resize={{ offsetSize: true }} // the intro scales the canvas, which would be measured too small
          style={{ pointerEvents: 'none' }}
          onCreated={() => setShown(true)}
        >
          <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(Math.min(1.5, window.devicePixelRatio))} flipflops={3} onFallback={() => setDpr(1)} />
          <Scene reduce={reduce} onHover={onHover} />
        </Canvas>
      </SceneBoundary>
    </div>
  )
}
