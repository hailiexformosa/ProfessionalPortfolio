import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import './CreativeCanvas.css'

interface CreativeCanvasProps {
  src: string
  alt: string
}

interface CodeParticle {
  id: number
  text: string
  x: number
  y: number
}

const codeSnippets = [
  'const creativity = Infinity;',
  '<Imagination />',
  'design.create();',
  'while (curious) { learn(); }',
  'return somethingBeautiful;',
  'ideas.map(create);',
  '// Think differently.',
  'import { imagination }',
  'createWithoutLimits();',
  'function dream() {}',
  '<Future />',
  'let ideas = [];',
  'console.log("CREATE");',
  'imagination.render();',
  'const limits = null;',
  'if (idea) { build(); }',
  '// Make it extraordinary.',
  'creativity.push(newIdea);',
  '<Create mode="fearless" />',
  'export default imagination;',
  '// Where art meets code.',
  'while (alive) { create(); }',
]

const MAX_PARTICLES = 14
const SPAWN_INTERVAL = 120

function CreativeCanvas({ src, alt }: CreativeCanvasProps) {
  const [particles, setParticles] = useState<CodeParticle[]>([])
  const nextId = useRef(0)
  const lastSpawn = useRef(-Infinity)

  function createParticle(event: PointerEvent<HTMLDivElement>) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const canvas = event.currentTarget
    const bounds = canvas.getBoundingClientRect()

    if (bounds.width === 0 || bounds.height === 0) {
      return
    }

    const x = event.clientX - bounds.left
    const y = event.clientY - bounds.top

    canvas.style.setProperty('--cursor-x', `${x}px`)
    canvas.style.setProperty('--cursor-y', `${y}px`)

    const now = performance.now()

    if (now - lastSpawn.current < SPAWN_INTERVAL) {
      return
    }

    lastSpawn.current = now

    const snippet = codeSnippets[Math.floor(Math.random() * codeSnippets.length)]

    const particle: CodeParticle = {
      id: nextId.current++,
      text: snippet,
      x: Math.max(12, Math.min(x, bounds.width - 12)),
      y: Math.max(55, Math.min(y, bounds.height - 35)),
    }

    setParticles((previous) => [...previous.slice(-(MAX_PARTICLES - 1)), particle])
  }

  function removeParticle(id: number) {
    setParticles((previous) => previous.filter((particle) => particle.id !== id))
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
      createParticle(event)
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') {
      createParticle(event)
    }
  }

  return (
    <div
      className="creative-canvas"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerDown}
    >
      <img
        className="hero-image"
        src={src}
        alt={alt}
        width="1914"
        height="822"
        fetchPriority="high"
        decoding="async"
      />

      <div className="canvas-glow" aria-hidden="true" />

      <div className="canvas-particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            className="code-particle"
            style={{
              left: particle.x,
              top: particle.y,
            }}
            onAnimationEnd={() => removeParticle(particle.id)}
          >
            {particle.text}
          </span>
        ))}
      </div>

      <div className="canvas-label" aria-hidden="true">
        <span className="canvas-status-dot" />
        The Art of Being Extra
      </div>

      <div className="canvas-hint" aria-hidden="true">
        <span className="canvas-desktop-hint">Move your cursor to create</span>
        <span className="canvas-mobile-hint">Tap to create</span>
      </div>
    </div>
  )
}

export default CreativeCanvas
