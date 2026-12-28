import * as THREE from 'three'

const WIDTH = 768
const HEIGHT = 628
const PAD = 40
const LINE = 42
const PROMPT = 'C:\\>'

export function buildFrames(script) {
  const frames = []
  const done = []
  for (const line of script) {
    if (!line.startsWith('>')) {
      done.push({ text: line })
      frames.push({ lines: [...done], wait: line ? 170 : 60 })
      continue
    }
    const command = line.slice(1).trim()
    for (let i = 0; i <= command.length; i++) {
      const wait = i === 0 ? 700 : i === command.length ? 350 : 75
      frames.push({ lines: [...done, { command: true, text: command.slice(0, i) }], wait })
    }
    done.push({ command: true, text: command })
  }
  frames.push({ lines: [...done, { command: true, text: '' }], wait: 6000 })
  return frames
}

export function createTerminal() {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  const font = getComputedStyle(document.documentElement).getPropertyValue('--ff-mono') || 'monospace'

  const texture = new THREE.CanvasTexture(canvas)
  texture.flipY = false // glTF texture coordinates start at the top
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 4

  function draw(lines) {
    ctx.fillStyle = '#0d0820'
    ctx.fillRect(0, 0, WIDTH, HEIGHT)
    ctx.font = `500 27px ${font}`
    ctx.textBaseline = 'top'
    lines.forEach(({ command, text }, i) => {
      const y = PAD + i * LINE
      let x = PAD
      if (command) {
        ctx.fillStyle = '#a78bfa'
        ctx.fillText(PROMPT, x, y)
        x += ctx.measureText(`${PROMPT} `).width
      }
      ctx.fillStyle = command ? '#f1effa' : '#5eead4'
      ctx.fillText(text, x, y)
      if (command && i === lines.length - 1) {
        ctx.fillStyle = '#f1effa'
        ctx.fillRect(x + ctx.measureText(text).width + 3, y - 2, 15, 29)
      }
    })
    texture.needsUpdate = true
  }

  return { texture, draw }
}
