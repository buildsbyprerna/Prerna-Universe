import { useEffect, useRef } from 'react'
import { stars } from '../data/stars'

const LINE_PAIRS: [string, string][] = [
  ['art-fear', 'painting-words'],
  ['art-fear', 'who-am-i'],
  ['painting-words', 'who-am-i'],
  ['silence-earned', 'conserving'],
  ['conserving', 'versions-die'],
  ['moon-conversation', 'rain-unresolved'],
  ['moon-conversation', 'nothing-breaks'],
  ['chair', 'house'],
  ['lift', 'streetlight'],
  ['lift', 'chair'],
  ['elegy', 'madness'],
  ['elegy', 'silence-earned'],
  ['persistence-june', 'nothing-breaks'],
  ['persistence-june', 'versions-die'],
  ['strength-star', 'art-fear'],
  ['strength-star', 'streetlight'],
]

interface Props {
  found: string[]
}

export function ConstellationLines({ found }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const progressRef = useRef<Record<string, number>>({})
  const animFrameRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const getPos = (id: string) => {
      const s = stars.find(st => st.id === id)
      if (!s) return null
      return {
        x: (s.x / 100) * canvas.width,
        y: (s.y / 100) * canvas.height,
      }
    }

    const draw = () => {
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const [a, b] of LINE_PAIRS) {
        const key = `${a}--${b}`
        const bothFound = found.includes(a) && found.includes(b)

        if (!bothFound) {
          if (progressRef.current[key] !== undefined && progressRef.current[key] > 0) {
            progressRef.current[key] = Math.max(0, (progressRef.current[key] ?? 0) - 0.01)
          }
        } else {
          progressRef.current[key] = Math.min(1, (progressRef.current[key] ?? 0) + 0.008)
        }

        const progress = progressRef.current[key] ?? 0
        if (progress <= 0) continue

        const posA = getPos(a)
        const posB = getPos(b)
        if (!posA || !posB) continue

        const dx = posB.x - posA.x
        const dy = posB.y - posA.y
        const endX = posA.x + dx * progress
        const endY = posA.y + dy * progress

        ctx.save()
        ctx.setLineDash([])
        ctx.lineCap = 'round'

        // Single thin line — no glow layers, just like the reference
        ctx.globalAlpha = progress * 0.45
        ctx.strokeStyle = '#c8a84a'
        ctx.lineWidth = 0.7
        ctx.beginPath()
        ctx.moveTo(posA.x, posA.y)
        ctx.lineTo(endX, endY)
        ctx.stroke()

        ctx.restore()
      }

      animFrameRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(animFrameRef.current)
    }
  }, [found])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 5,
      }}
    />
  )
}