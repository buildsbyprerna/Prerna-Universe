import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onEnter: () => void
  audioRef: React.RefObject<HTMLAudioElement | null>
  isTouch: boolean
}

const GOLD = 'rgba(201,168,76,'
const GOLD_LIGHT = '#f0d880'
const GOLD_PALE = '#fff4d0'

export default function Intro({ onEnter, audioRef, isTouch }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [phase, setPhase] = useState<'loading' | 'flying' | 'arrived' | 'ready'>('loading')
  const rafRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    window.addEventListener('resize', onResize)

    const COLORS = ['#ffffff','#fff8e8','#ffd090','#c9a84c','#f0d880','#ffe4b0','#fff0c8','#e8cc7a']

    const stars = Array.from({ length: 1800 }, () => ({
      x: (Math.random() - 0.5) * 6000,
      y: (Math.random() - 0.5) * 6000,
      z: Math.random() * 4000 + 50,
      size: Math.random() * 2.2 + 0.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
    }))

    const fireflies = Array.from({ length: 38 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00035,
      vy: (Math.random() - 0.5) * 0.00025,
      size: Math.random() * 2.8 + 0.8,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.022 + 0.008,
      color: (() => {
        const r = Math.random()
        if (r < 0.25) return '#ffd090'
        if (r < 0.50) return '#c9a84c'
        if (r < 0.70) return '#ffe4a0'
        if (r < 0.85) return '#fff0c0'
        return '#e8cc7a'
      })(),
    }))

    let t = 0
    const TOTAL = 420
    const loadTimeout = setTimeout(() => setPhase('flying'), 300)

    const draw = () => {
      t++
      const p = Math.min(t / TOTAL, 1)

      let ease: number
      if (p < 0.15) ease = p / 0.15 * 0.08
      else if (p < 0.75) ease = 0.08 + ((p - 0.15) / 0.6) * 0.88
      else ease = 0.96 - ((p - 0.75) / 0.25) * 0.85

      const speed = 8 + ease * 3800
      const trailAlpha = p > 0.15 && p < 0.75 ? 0.18 : 0.28
      ctx.fillStyle = `rgba(2,4,6,${trailAlpha})`
      ctx.fillRect(0, 0, W, H)

      const CX = W / 2, CY = H / 2, FOV = 400

      stars.forEach(star => {
        star.z -= speed * 0.016
        if (star.z <= 1) {
          star.z = 4000
          star.x = (Math.random() - 0.5) * 6000
          star.y = (Math.random() - 0.5) * 6000
        }
        const sc = FOV / star.z
        const sx = CX + star.x * sc
        const sy = CY + star.y * sc
        if (sx < -80 || sx > W + 80 || sy < -80 || sy > H + 80) return
        const prevZ = star.z + speed * 0.016
        const prevSc = FOV / prevZ
        const psx = CX + star.x * prevSc
        const psy = CY + star.y * prevSc
        const streakLen = Math.hypot(sx - psx, sy - psy)
        const alpha = Math.min(sc * 0.55, 0.98)

        if (streakLen > 1.2) {
          const grad = ctx.createLinearGradient(psx, psy, sx, sy)
          grad.addColorStop(0, 'transparent')
          grad.addColorStop(1, star.color)
          ctx.beginPath(); ctx.moveTo(psx, psy); ctx.lineTo(sx, sy)
          ctx.strokeStyle = grad
          ctx.lineWidth = Math.min(star.size * sc * 0.65, 2.8)
          ctx.globalAlpha = alpha; ctx.stroke(); ctx.globalAlpha = 1
        } else {
          ctx.beginPath()
          ctx.arc(sx, sy, Math.max(star.size * sc * 0.5, 0.35), 0, Math.PI * 2)
          ctx.fillStyle = star.color
          ctx.globalAlpha = alpha; ctx.fill(); ctx.globalAlpha = 1
        }
      })

      if (p > 0.2 && p < 0.9) {
        const np = Math.sin((p - 0.2) / 0.7 * Math.PI)
        const nbg = ctx.createRadialGradient(CX * 0.85, CY * 0.75, 0, CX * 0.85, CY * 0.75, 380 * np)
        nbg.addColorStop(0, `rgba(40,28,4,${np * 0.12})`); nbg.addColorStop(1, 'transparent')
        ctx.fillStyle = nbg; ctx.fillRect(0, 0, W, H)
      }

      if (p > 0.4) {
        const sp = Math.min((p - 0.4) / 0.5, 1)
        const sg = ctx.createRadialGradient(CX, CY, 0, CX, CY, 55 * sp)
        sg.addColorStop(0, `rgba(255,200,80,${sp * 0.6})`)
        sg.addColorStop(0.4, `rgba(200,160,50,${sp * 0.15})`)
        sg.addColorStop(1, 'transparent')
        ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H)
        ctx.beginPath(); ctx.arc(CX, CY, sp * 3.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,240,180,${sp})`; ctx.fill()
      }

      if (p > 0.65) {
        const fp = Math.min((p - 0.65) / 0.35, 1)
        fireflies.forEach(f => {
          f.pulse += f.pulseSpeed
          f.x += f.vx; f.y += f.vy
          if (f.x < 0) f.x = 1; if (f.x > 1) f.x = 0
          if (f.y < 0) f.y = 1; if (f.y > 1) f.y = 0
          const brightness = 0.3 + 0.7 * Math.abs(Math.sin(f.pulse))
          const a = fp * brightness * 0.65
          const glow = ctx.createRadialGradient(f.x * W, f.y * H, 0, f.x * W, f.y * H, f.size * 4)
          glow.addColorStop(0, f.color); glow.addColorStop(1, 'transparent')
          ctx.fillStyle = glow; ctx.globalAlpha = a * 0.35
          ctx.beginPath(); ctx.arc(f.x * W, f.y * H, f.size * 4, 0, Math.PI * 2); ctx.fill()
          ctx.beginPath(); ctx.arc(f.x * W, f.y * H, f.size * 0.65, 0, Math.PI * 2)
          ctx.fillStyle = GOLD_PALE; ctx.globalAlpha = a; ctx.fill(); ctx.globalAlpha = 1
        })
      }

      if (p > 0.92) {
        const fp = (p - 0.92) / 0.08
        const bloom = ctx.createRadialGradient(CX, CY, 0, CX, CY, 320)
        bloom.addColorStop(0, `rgba(60,42,8,${fp * 0.75})`)
        bloom.addColorStop(0.5, `rgba(20,14,2,${fp * 0.55})`)
        bloom.addColorStop(1, 'transparent')
        ctx.fillStyle = bloom; ctx.fillRect(0, 0, W, H)
      }

      if (t < TOTAL) {
        rafRef.current = requestAnimationFrame(draw)
      } else {
        setPhase('arrived')
        setTimeout(() => setPhase('ready'), 1000)
      }
    }

    const st = setTimeout(() => { rafRef.current = requestAnimationFrame(draw) }, 300)
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(rafRef.current)
      clearTimeout(st)
      clearTimeout(loadTimeout)
    }
  }, [])

  const handleEnter = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0
      audioRef.current.play().catch(() => {})
      let vol = 0
      const fi = setInterval(() => {
        vol = Math.min(vol + 0.015, 0.35)
        if (audioRef.current) audioRef.current.volume = vol
        if (vol >= 0.35) clearInterval(fi)
      }, 100)
    }
    onEnter()
  }

  const cursorStyle = isTouch ? 'default' : 'none'

  return (
    <motion.div
      exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: 'easeInOut' }}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: '#020406', cursor: cursorStyle, overflow: 'hidden' }}
    >
      <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />

      <AnimatePresence>
        {phase === 'loading' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none' }}
          >
            <motion.div
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
              style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: 10, letterSpacing: '0.45em', color: `${GOLD}0.4)`, textTransform: 'uppercase' }}
            >
              entering
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase !== 'flying' && phase !== 'loading' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4, ease: 'easeOut' }}
            style={{
              position: 'absolute', inset: 0,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              background: 'radial-gradient(ellipse at 50% 50%, rgba(4,3,2,0.75) 0%, rgba(2,4,6,0.98) 58%)',
            }}
          >
            {/* Arrival star */}
            <motion.div
              initial={{ scale: 8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ marginBottom: '2.4rem', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {[0.1, 0.4, 0.8].map((delay, i) => (
                <motion.div key={i}
                  initial={{ scale: 1, opacity: 0.7 }} animate={{ scale: 6 + i * 2, opacity: 0 }}
                  transition={{ duration: 1.8 + i * 0.3, ease: 'easeOut', delay }}
                  style={{ position: 'absolute', width: 10, height: 10, borderRadius: '50%', border: `1px solid ${GOLD}0.45)` }}
                />
              ))}
              <motion.div
                animate={{ boxShadow: [`0 0 8px 3px ${GOLD}0.5)`, `0 0 24px 6px ${GOLD}0.85)`, `0 0 8px 3px ${GOLD}0.5)`] }}
                transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
                style={{ width: 7, height: 7, borderRadius: '50%', background: GOLD_LIGHT, position: 'relative', zIndex: 1 }}
              />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.55em', filter: 'blur(8px)' }}
              animate={{ opacity: 1, letterSpacing: '0.025em', filter: 'blur(0px)' }}
              transition={{ duration: 1.8, ease: 'easeOut', delay: 0.3 }}
              style={{
                fontFamily: '"IM Fell English",serif',
                fontSize: 'clamp(2.1rem,5.2vw,3.8rem)',
                fontStyle: 'italic',
                color: '#f5edd8',
                textAlign: 'center', lineHeight: 1.2, margin: 0,
                textShadow: '0 2px 40px rgba(0,0,0,0.95)',
                padding: '0 1.5rem',
              }}
            >
              A Universe of Words
            </motion.h1>

            {/* Byline */}
            <motion.div
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.2 }}
              style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: 16 }}
            >
              <div style={{ width: 32, height: '1px', background: `linear-gradient(to right,transparent,${GOLD}0.35))` }} />
              <span style={{ fontFamily: '"Cormorant Garamond",serif', fontSize: 10.5, letterSpacing: '0.44em', color: `${GOLD}0.42)`, textTransform: 'uppercase' }}>
                writing by Prerna Khanna
              </span>
              <div style={{ width: 32, height: '1px', background: `linear-gradient(to left,transparent,${GOLD}0.35))` }} />
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.8 }}
              style={{
                fontFamily: '"Crimson Pro",serif', fontStyle: 'italic',
                fontSize: 'clamp(0.88rem,1.35vw,1rem)',
                color: 'rgba(245,237,216,0.2)',
                textAlign: 'center', lineHeight: 2,
                marginTop: '1.4rem', maxWidth: 320, padding: '0 1.2rem',
              }}
            >
              Each star holds a piece of writing.<br />Some reveal themselves only when you look.
            </motion.p>

            {/* Enter button */}
            <AnimatePresence>
              {phase === 'ready' && (
                <motion.button
                  initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.3 }}
                  whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                  onClick={handleEnter}
                  style={{
                    marginTop: '3rem', background: 'none',
                    cursor: cursorStyle,
                    border: `1px solid ${GOLD}0.18)`,
                    color: `${GOLD}0.48)`,
                    fontFamily: '"Cormorant Garamond",serif',
                    fontSize: 11, letterSpacing: '0.45em', textTransform: 'uppercase',
                    padding: isTouch ? '14px 44px' : '12px 36px',
                    borderRadius: 2, transition: 'all 0.35s',
                    WebkitTapHighlightColor: 'transparent',
                  }}
                  onMouseEnter={e => {
                    if (isTouch) return
                    const el = e.currentTarget
                    el.style.borderColor = `${GOLD}0.7)`
                    el.style.color = GOLD_LIGHT
                    el.style.boxShadow = `0 0 28px ${GOLD}0.1)`
                  }}
                  onMouseLeave={e => {
                    if (isTouch) return
                    const el = e.currentTarget
                    el.style.borderColor = `${GOLD}0.18)`
                    el.style.color = `${GOLD}0.48)`
                    el.style.boxShadow = 'none'
                  }}
                >
                  Enter the universe
                </motion.button>
              )}
            </AnimatePresence>

            {/* Gold dust particles */}
            {phase === 'ready' && Array.from({ length: 18 }).map((_, i) => {
              const colors = ['#ffd090', '#c9a84c', '#ffe4a0', '#fff0c0', '#e8cc7a', '#f0d880']
              const color = colors[i % colors.length]
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, x: (Math.random() - 0.5) * 500, y: (Math.random() - 0.5) * 450 }}
                  animate={{
                    opacity: [0, 0.35 + Math.random() * 0.3, 0],
                    y: [(Math.random() - 0.5) * 350, (Math.random() - 0.5) * 350 - 50],
                  }}
                  transition={{ duration: 2.5 + Math.random() * 5, delay: Math.random() * 2.5, repeat: Infinity, repeatDelay: Math.random() * 4 }}
                  style={{
                    position: 'absolute',
                    width: 2 + Math.random() * 2.5,
                    height: 2 + Math.random() * 2.5,
                    borderRadius: '50%',
                    background: color,
                    pointerEvents: 'none',
                    boxShadow: `0 0 6px 2px ${color}88`,
                  }}
                />
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
