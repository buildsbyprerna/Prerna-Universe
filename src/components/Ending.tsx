import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props { onClose: () => void }

const LINES = [
  { text:'You found them all.', delay:0.6, size:'lg', gold:false },
  { text:'Every star. Every fear. Every quiet observation I hid in the sky.', delay:1.6, size:'md', gold:false },
  { text:'I write because some things are too heavy to carry alone.', delay:3.0, size:'md', gold:false },
  { text:'And too fragile to say out loud.', delay:4.2, size:'md', gold:false },
  { text:'Thank you for looking up.', delay:5.6, size:'md', gold:false },
  { text:'', delay:6.8, size:'sm', gold:false },
  { text:'For staying until the center appeared.', delay:7.4, size:'lg', gold:true },
  { text:'with love, from words that needed a sky', delay:8.4, size:'md', gold:false },
  { text:'— Prerna', delay:9.6, size:'sm', gold:false },
]

export default function Ending({ onClose }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [showClose, setShowClose] = useState(false)
  const [replayKey, setReplayKey] = useState(0)

  useEffect(() => {
    setShowClose(false)
    const t = setTimeout(() => setShowClose(true), 11000)
    return () => clearTimeout(t)
  }, [replayKey])

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    let W = canvas.width = window.innerWidth
    let H = canvas.height = window.innerHeight
    const onResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight }
    window.addEventListener('resize', onResize)

    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      size: Math.random() * 2.8 + 0.4,
      speed: Math.random() * 0.25 + 0.04,
      color: Math.random() > 0.45 ? '#c9a84c' : Math.random() > 0.5 ? '#ffffff' : '#d0e8ff',
      opacity: Math.random() * 0.5 + 0.15,
      pulse: Math.random() * Math.PI * 2,
    }))

    let t = 0, raf: number
    const draw = () => {
      t += 0.006
      ctx.fillStyle = 'rgba(4,3,7,0.055)'
      ctx.fillRect(0, 0, W, H)
      const CX = W/2, CY = H/2
      const progress = Math.min(t / 10, 1)

      stars.forEach(s => {
        s.pulse += 0.01
        const dx = CX - s.x, dy = CY - s.y
        s.x += dx * s.speed * 0.0008
        s.y += dy * s.speed * 0.0008
        const a = s.opacity * (0.45 + 0.55*Math.abs(Math.sin(s.pulse)))
        ctx.beginPath(); ctx.arc(s.x, s.y, s.size, 0, Math.PI*2)
        ctx.fillStyle = s.color; ctx.globalAlpha = a; ctx.fill(); ctx.globalAlpha = 1
      })

      const glow = ctx.createRadialGradient(CX, CY, 0, CX, CY, 180*progress)
      glow.addColorStop(0, `rgba(201,168,76,${progress*0.14})`)
      glow.addColorStop(0.5, `rgba(201,168,76,${progress*0.04})`)
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow; ctx.fillRect(0,0,W,H)
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [replayKey])

  return (
    <motion.div
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
      transition={{ duration:2.2 }}
      style={{ position:'fixed',inset:0,zIndex:200,overflow:'hidden' }}
    >
      <canvas ref={canvasRef} style={{ position:'absolute',inset:0,width:'100%',height:'100%' }}/>
      <div style={{ position:'absolute',inset:0,background:'radial-gradient(ellipse at 50% 50%, rgba(4,3,7,0.25) 0%, rgba(4,3,7,0.94) 68%)',pointerEvents:'none' }}/>

      <AnimatePresence mode="wait">
        <motion.div key={replayKey}
          initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          transition={{ duration:0.8 }}
          style={{ position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'clamp(1.5rem,4vw,3rem)' }}
        >
          {LINES.map((line, i) => (
            line.text === '' ? <div key={i} style={{ height:'1rem' }}/> : (
              <motion.p key={i}
                initial={{ opacity:0, y:14 }}
                animate={{ opacity:1, y:0 }}
                transition={{ duration:1.4, delay:line.delay, ease:'easeOut' }}
                style={{
                  fontFamily: line.size === 'sm' ? '"Cormorant Garamond",serif' : '"IM Fell English",serif',
                  fontSize: line.size === 'lg' ? 'clamp(1.3rem,2.8vw,2rem)' : line.size === 'sm' ? '0.92rem' : 'clamp(0.98rem,1.8vw,1.35rem)',
                  fontStyle: line.size === 'sm' ? 'normal' : 'italic',
                  color: line.gold ? '#e8cc7a' : line.size === 'sm' ? 'rgba(201,168,76,0.42)' : 'rgba(245,237,216,0.8)',
                  textAlign:'center', lineHeight:1.75, marginBottom:'0.4rem',
                  letterSpacing: line.size === 'sm' ? '0.32em' : '0.01em',
                  textTransform: line.size === 'sm' ? 'uppercase' : 'none',
                  maxWidth:580,
                }}
              >{line.text}</motion.p>
            )
          ))}

          <motion.div
            initial={{ scaleX:0, opacity:0 }} animate={{ scaleX:1, opacity:1 }}
            transition={{ duration:1.4, delay:10 }}
            style={{ display:'flex',alignItems:'center',gap:16,marginTop:'2.5rem' }}
          >
            <div style={{ width:55,height:'1px',background:'linear-gradient(to right,transparent,rgba(201,168,76,0.38))' }}/>
            <motion.div
              animate={{ boxShadow:['0 0 6px rgba(201,168,76,0.5)','0 0 18px rgba(201,168,76,0.9)','0 0 6px rgba(201,168,76,0.5)'] }}
              transition={{ repeat:Infinity,duration:2.8 }}
              style={{ width:6,height:6,borderRadius:'50%',background:'#c9a84c' }}
            />
            <div style={{ width:55,height:'1px',background:'linear-gradient(to left,transparent,rgba(201,168,76,0.38))' }}/>
          </motion.div>

          <AnimatePresence>
            {showClose && (
              <motion.div
                initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }}
                transition={{ duration:1 }}
                style={{ display:'flex', gap:16, marginTop:'3rem', flexWrap:'wrap', justifyContent:'center' }}
              >
                <motion.button
                  whileHover={{ scale:1.05 }}
                  onClick={() => setReplayKey(k => k+1)}
                  style={{ background:'none',cursor:'inherit',border:'1px solid rgba(201,168,76,0.15)',color:'rgba(201,168,76,0.35)',fontFamily:'"Cormorant Garamond",serif',fontSize:10.5,letterSpacing:'0.42em',textTransform:'uppercase',padding:'10px 24px',borderRadius:2,transition:'all 0.3s' }}
                  onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor='rgba(201,168,76,0.5)'; el.style.color='rgba(201,168,76,0.6)' }}
                  onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor='rgba(201,168,76,0.15)'; el.style.color='rgba(201,168,76,0.35)' }}
                >Read again</motion.button>

                <motion.button
                  whileHover={{ scale:1.05 }}
                  onClick={onClose}
                  style={{ background:'none',cursor:'inherit',border:'1px solid rgba(201,168,76,0.25)',color:'rgba(201,168,76,0.5)',fontFamily:'"Cormorant Garamond",serif',fontSize:10.5,letterSpacing:'0.42em',textTransform:'uppercase',padding:'10px 30px',borderRadius:2,transition:'all 0.3s' }}
                  onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor='#c9a84c'; el.style.color='#c9a84c' }}
                  onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor='rgba(201,168,76,0.25)'; el.style.color='rgba(201,168,76,0.5)' }}
                >Return to the sky</motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </motion.div>
  )
}
