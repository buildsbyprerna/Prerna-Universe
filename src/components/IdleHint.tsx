import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

interface Props { show: boolean; onComplete: () => void }

const DURATION = 30000

export default function IdleHint({ show, onComplete }: Props) {
  const [progress, setProgress] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(DURATION / 1000))
  const [phase, setPhase] = useState<'waiting' | 'almost' | 'done'>('waiting')
  const startRef = useRef<number>(0)

  useEffect(() => {
    if (!show) {
      setProgress(0)
      setSecondsLeft(Math.ceil(DURATION / 1000))
      setPhase('waiting')
      return
    }

    startRef.current = Date.now()

    const interval = setInterval(() => {
      const elapsed = Date.now() - startRef.current
      const p = Math.min(elapsed / DURATION, 1)
      const sLeft = Math.max(Math.ceil((DURATION - elapsed) / 1000), 0)

      setProgress(p)
      setSecondsLeft(sLeft)

      if (p >= 0.7) setPhase('almost')
      if (p >= 1) {
        clearInterval(interval)
        setPhase('done')
        onComplete()
      }
    }, 50)

    return () => clearInterval(interval)
  }, [show])

  const formatTime = (s: number) => s > 60 ? `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}` : `${s}s`

  const messages = {
    waiting: 'Be still. Something is revealing itself...',
    almost:  'Almost there. Stay with it...',
    done:    'There it is.',
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          style={{
            position:'fixed', inset:0, zIndex:15, pointerEvents:'all',
            display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1.8rem',
          }}
        >
          <div style={{ position:'absolute', inset:0, background:'rgba(2,4,6,0.35)', pointerEvents:'none' }}/>

          <motion.p
            key={phase}
            initial={{ opacity:0, y:4 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            style={{
              fontFamily:'"IM Fell English",serif', fontStyle:'italic',
              fontSize:'clamp(0.9rem,1.5vw,1.1rem)',
              color: phase === 'almost' ? 'rgba(255,220,140,0.75)' : 'rgba(255,210,130,0.6)',
              letterSpacing:'0.06em', textAlign:'center',
              position:'relative', zIndex:1,
              padding: '0 2rem',
            }}
          >
            {messages[phase]}
          </motion.p>

          <div style={{ position:'relative', zIndex:1 }}>
            <svg width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(201,168,76,0.1)" strokeWidth="1.5"/>
              <circle
                cx="32" cy="32" r="26"
                fill="none"
                stroke={phase === 'almost' ? 'rgba(255,210,100,0.85)' : 'rgba(201,168,76,0.65)'}
                strokeWidth="1.5"
                strokeDasharray={`${2 * Math.PI * 26}`}
                strokeDashoffset={`${2 * Math.PI * 26 * (1 - progress)}`}
                strokeLinecap="round"
                transform="rotate(-90 32 32)"
                style={{ transition:'stroke-dashoffset 0.05s linear, stroke 0.5s ease' }}
              />
              {/* Fixed: always animate with arrays so Framer Motion never gets undefined */}
              <motion.circle
                cx="32" cy="32"
                r={3.5}
                fill="rgba(201,168,76,0.6)"
                animate={phase === 'almost'
                  ? { r: [3.5, 5, 3.5], opacity: [0.6, 1, 0.6] }
                  : { r: [3.5, 3.5], opacity: [0.6, 0.6] }
                }
                transition={{ repeat: Infinity, duration: 1.2 }}
              />
            </svg>

            <div style={{
              position:'absolute', inset:0,
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:'"Cormorant Garamond",serif',
              fontSize: secondsLeft > 9 ? 13 : 15,
              color: phase === 'almost' ? 'rgba(255,210,100,0.7)' : 'rgba(201,168,76,0.45)',
              letterSpacing:'0.02em',
              transition:'color 0.5s',
            }}>
              {formatTime(secondsLeft)}
            </div>
          </div>

          <AnimatePresence>
            {progress > 0.33 && (
              <motion.button
                initial={{ opacity:0, y:6 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                onClick={onComplete}
                style={{
                  position:'relative', zIndex:1,
                  background:'none', border:'none', cursor:'pointer',
                  fontFamily:'"Cormorant Garamond",serif',
                  fontSize:10, letterSpacing:'0.42em', textTransform:'uppercase',
                  color:'rgba(201,168,76,0.22)',
                  padding:'6px 0',
                  transition:'color 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'rgba(201,168,76,0.5)' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(201,168,76,0.22)' }}
              >
                skip the wait
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  )
}