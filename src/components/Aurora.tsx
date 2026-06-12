import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface Props {
  isNight: boolean
}

export default function Aurora({ isNight }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rafRef = useRef<number>(0)

  useEffect(() => {
    if (!isNight) return

    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const onResize = () => {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    let t = 0

    // Aurora bands — each is a slow sine wave across the top portion of sky
    // Gold/amber palette — warm, matches the universe
    const bands = [
      { offset: 0.0,  freq: 0.0006, amp: 0.045, phase: 0,           color: '201,168,76',  alpha: 0.04,  width: 0.18 },
      { offset: 0.04, freq: 0.0009, amp: 0.035, phase: Math.PI*0.7,  color: '224,196,100', alpha: 0.03,  width: 0.14 },
      { offset: 0.08, freq: 0.0007, amp: 0.055, phase: Math.PI*1.3,  color: '180,140,55',  alpha: 0.025, width: 0.22 },
      { offset: 0.02, freq: 0.0005, amp: 0.03,  phase: Math.PI*0.4,  color: '240,215,130', alpha: 0.02,  width: 0.10 },
      { offset: 0.11, freq: 0.0011, amp: 0.04,  phase: Math.PI*1.8,  color: '201,168,76',  alpha: 0.015, width: 0.16 },
    ]

    const draw = () => {
      t++
      ctx.clearRect(0, 0, W, H)

      // Draw each aurora band as a gradient ribbon
      bands.forEach(band => {
        const centerY = (band.offset + 0.06 + Math.sin(t * band.freq + band.phase) * band.amp) * H
        const bandH = band.width * H

        // Horizontal shimmer — vary opacity along x axis
        const shimmer = 0.6 + 0.4 * Math.sin(t * 0.0008 + band.phase * 2)

        const grad = ctx.createLinearGradient(0, centerY - bandH, 0, centerY + bandH)
        grad.addColorStop(0,   'transparent')
        grad.addColorStop(0.2, `rgba(${band.color},${band.alpha * shimmer * 0.3})`)
        grad.addColorStop(0.5, `rgba(${band.color},${band.alpha * shimmer})`)
        grad.addColorStop(0.8, `rgba(${band.color},${band.alpha * shimmer * 0.3})`)
        grad.addColorStop(1,   'transparent')

        // Horizontal fade — aurora doesn't go full width
        const hGrad = ctx.createLinearGradient(0, 0, W, 0)
        hGrad.addColorStop(0,    'transparent')
        hGrad.addColorStop(0.08, 'rgba(255,255,255,1)')
        hGrad.addColorStop(0.35, 'rgba(255,255,255,1)')
        hGrad.addColorStop(0.65, 'rgba(255,255,255,1)')
        hGrad.addColorStop(0.92, 'rgba(255,255,255,1)')
        hGrad.addColorStop(1,    'transparent')

        ctx.save()
        ctx.fillStyle = grad
        ctx.fillRect(0, centerY - bandH, W, bandH * 2)

        // Multiply with horizontal fade using globalCompositeOperation
        ctx.globalCompositeOperation = 'destination-in'
        ctx.fillStyle = hGrad
        ctx.fillRect(0, centerY - bandH, W, bandH * 2)
        ctx.restore()

        // Re-draw with destination-over so bands layer correctly
        ctx.save()
        ctx.globalCompositeOperation = 'source-over'
        ctx.fillStyle = grad
        ctx.globalAlpha = 0.85

        // Slight wave distortion along x
        ctx.beginPath()
        ctx.moveTo(0, centerY - bandH)
        const steps = 80
        for (let i = 0; i <= steps; i++) {
          const x = (i / steps) * W
          const wave = Math.sin(i * 0.18 + t * 0.003 + band.phase) * 8
          const hFade = Math.sin((i / steps) * Math.PI) // fade at edges
          const y = centerY - bandH + wave * hFade
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
        for (let i = steps; i >= 0; i--) {
          const x = (i / steps) * W
          const wave = Math.sin(i * 0.18 + t * 0.003 + band.phase + 0.5) * 8
          const hFade = Math.sin((i / steps) * Math.PI)
          const y = centerY + bandH + wave * hFade
          ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.fillStyle = grad
        ctx.fill()
        ctx.restore()
      })

      // Subtle vertical ray streaks — like real aurora pillars
      if (Math.sin(t * 0.001) > 0.3) {
        const rayCount = 5
        for (let i = 0; i < rayCount; i++) {
          const x = (0.1 + i * 0.18 + Math.sin(t * 0.0004 + i) * 0.06) * W
          const rayH = (0.08 + Math.sin(t * 0.0007 + i * 1.2) * 0.04) * H
          const alpha = 0.012 * Math.max(0, Math.sin(t * 0.001 + i * 0.8))
          const rg = ctx.createLinearGradient(x, 0, x, rayH)
          rg.addColorStop(0, `rgba(201,168,76,${alpha})`)
          rg.addColorStop(0.6, `rgba(224,196,100,${alpha * 0.5})`)
          rg.addColorStop(1, 'transparent')
          ctx.fillStyle = rg
          ctx.fillRect(x - 12, 0, 24, rayH)
        }
      }

      rafRef.current = requestAnimationFrame(draw)
    }

    // Small delay before starting — feels like the aurora slowly appears
    const timeout = setTimeout(() => {
      rafRef.current = requestAnimationFrame(draw)
    }, 800)

    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(rafRef.current)
      clearTimeout(timeout)
    }
  }, [isNight])

  if (!isNight) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 4, ease: 'easeInOut' }} // very slow fade in
      style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none' }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      />
    </motion.div>
  )
}
