import { useEffect, useRef } from 'react'

// Whisper words pulled from the star messages — single words or tiny phrases
const WHISPERS = [
  'feeling', 'quietly', 'the moon', 'silence',
  'art', 'writing', 'still here', 'noticed',
  'what remains', 'pages', 'unspoken', 'a sky',
  'darkness', 'the rain', 'versions', 'alive',
  'witnessing', 'the dark', 'words', 'soft',
  'real truths', 'somewhere', 'earned', 'conserved',
  'the lift', 'a streetlight', 'surviving', 'bleeding quietly',
]

export default function ParticleCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  
  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const onResize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    // ── Background star field — tiny, deep, many more than before ──
    const bgStars = Array.from({ length: 320 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 0.9 + 0.15,
      a: Math.random() * 0.45 + 0.05,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.008 + 0.002,
      // Slight color variation — white, warm white, faint blue
      color: (() => {
        const r = Math.random()
        if (r < 0.6) return '255,252,240'   // warm white
        if (r < 0.82) return '255,255,255'  // pure white
        return '180,200,255'                 // faint blue
      })(),
    }))

    // ── Gold dust particles (original, kept) ──
    const dust = Array.from({ length: 55 }, () => ({
      x: Math.random() * 1,
      y: Math.random() * 1,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: (Math.random() - 0.5) * 0.00012,
      r: Math.random() * 1.0 + 0.2,
      a: Math.random() * 0.28 + 0.04,
      p: Math.random() * Math.PI * 2,
    }))

    // ── Whisper words — drifting text fragments ──
    const whispers = Array.from({ length: 10 }, (_, i) => ({
      word: WHISPERS[Math.floor(Math.random() * WHISPERS.length)],
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.000055,
      vy: -Math.random() * 0.000045 - 0.000015, // drift slowly upward
      alpha: 0,
      targetAlpha: Math.random() * 0.055 + 0.018, // extremely faint
      fadeIn: true,
      age: Math.random() * 600, // stagger initial ages
      maxAge: 900 + Math.random() * 500,
      fontSize: Math.random() * 3.5 + 8, // 8–11.5px
      delay: i * 180, // stagger spawning
    }))

    let t = 0
    let raf: number

    const draw = () => {
      t++
      ctx.clearRect(0, 0, W, H)

      // ── 1. Milky Way band — diagonal soft glow across the sky ──
      const mw = ctx.createLinearGradient(0, H * 0.1, W, H * 0.85)
      mw.addColorStop(0,    'transparent')
      mw.addColorStop(0.25, 'rgba(40,35,20,0.0)')
      mw.addColorStop(0.38, 'rgba(55,48,28,0.055)')
      mw.addColorStop(0.48, 'rgba(70,60,35,0.08)')
      mw.addColorStop(0.55, 'rgba(55,48,28,0.055)')
      mw.addColorStop(0.68, 'rgba(40,35,20,0.0)')
      mw.addColorStop(1,    'transparent')
      ctx.fillStyle = mw
      ctx.fillRect(0, 0, W, H)

      // Secondary milky way wisp — slightly offset
      const mw2 = ctx.createLinearGradient(W * 0.1, 0, W * 0.85, H)
      mw2.addColorStop(0,    'transparent')
      mw2.addColorStop(0.3,  'rgba(30,28,40,0.0)')
      mw2.addColorStop(0.44, 'rgba(40,36,55,0.04)')
      mw2.addColorStop(0.56, 'rgba(30,28,40,0.0)')
      mw2.addColorStop(1,    'transparent')
      ctx.fillStyle = mw2
      ctx.fillRect(0, 0, W, H)

      // ── 2. Nebula atmosphere — two soft clouds of depth ──
      const t1 = t * 0.0004
      const nb1x = 0.22 + Math.sin(t1) * 0.04
      const nb1y = 0.32 + Math.cos(t1 * 0.7) * 0.03
      const nb1 = ctx.createRadialGradient(nb1x*W, nb1y*H, 0, nb1x*W, nb1y*H, W * 0.28)
      nb1.addColorStop(0, 'rgba(20,14,6,0.07)')
      nb1.addColorStop(0.5, 'rgba(14,10,4,0.03)')
      nb1.addColorStop(1, 'transparent')
      ctx.fillStyle = nb1
      ctx.fillRect(0, 0, W, H)

      const nb2x = 0.72 + Math.cos(t1 * 0.8) * 0.05
      const nb2y = 0.65 + Math.sin(t1 * 0.6) * 0.04
      const nb2 = ctx.createRadialGradient(nb2x*W, nb2y*H, 0, nb2x*W, nb2y*H, W * 0.22)
      nb2.addColorStop(0, 'rgba(8,10,22,0.06)')
      nb2.addColorStop(0.5, 'rgba(6,8,16,0.025)')
      nb2.addColorStop(1, 'transparent')
      ctx.fillStyle = nb2
      ctx.fillRect(0, 0, W, H)

      // ── 3. Background star field ──
      bgStars.forEach(s => {
        s.pulse += s.pulseSpeed
        const alpha = s.a * (0.55 + 0.45 * Math.sin(s.pulse))
        ctx.beginPath()
        ctx.arc(s.x * W, s.y * H, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.color},${alpha})`
        ctx.fill()
      })

      // ── 4. Gold dust ──
      dust.forEach(p => {
        p.p += 0.006
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = 1; if (p.x > 1) p.x = 0
        if (p.y < 0) p.y = 1; if (p.y > 1) p.y = 0
        const alpha = p.a * (0.5 + 0.5 * Math.sin(p.p))
        ctx.beginPath()
        ctx.arc(p.x * W, p.y * H, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(201,168,76,${alpha})`
        ctx.fill()
      })

      // ── 5. Whisper words ──
      ctx.save()
      whispers.forEach(w => {
        if (t < w.delay) return

        w.age++
        w.x += w.vx
        w.y += w.vy

        // Wrap around edges
        if (w.x < -0.1) w.x = 1.05
        if (w.x > 1.1)  w.x = -0.05
        if (w.y < -0.05) {
          // Reset — pick new word and position
          w.y = 1.05
          w.x = Math.random()
          w.word = WHISPERS[Math.floor(Math.random() * WHISPERS.length)]
          w.age = 0
          w.maxAge = 900 + Math.random() * 500
          w.targetAlpha = Math.random() * 0.055 + 0.018
          w.fontSize = Math.random() * 3.5 + 8
        }

        // Fade in / out
        const fadeDuration = 120
        if (w.age < fadeDuration) {
          w.alpha = w.targetAlpha * (w.age / fadeDuration)
        } else if (w.age > w.maxAge - fadeDuration) {
          w.alpha = w.targetAlpha * Math.max(0, (w.maxAge - w.age) / fadeDuration)
        } else {
          w.alpha = w.targetAlpha
        }

        if (w.alpha <= 0.001) return

        ctx.font = `${w.fontSize}px "Crimson Pro", serif`
        ctx.fillStyle = `rgba(245,237,216,${w.alpha})`
        ctx.letterSpacing = '0.18em'
        ctx.fillText(w.word, w.x * W, w.y * H)
      })
      ctx.restore()

      raf = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      style={{ position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none' }}
    />
  )
}
