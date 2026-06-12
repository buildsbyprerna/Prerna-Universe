import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

interface Props { foundCount: number; isTouch?: boolean }

export default function OnboardingHint({ foundCount, isTouch }: Props) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (foundCount > 0) setVisible(false)
  }, [foundCount])

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 6000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity:0, y:8 }}
          animate={{ opacity:1, y:0 }}
          exit={{ opacity:0, y:-8 }}
          transition={{ delay:1.2, duration:0.8 }}
          style={{
            position:'fixed', bottom:'3.5rem', left:'50%',
            transform:'translateX(-50%)',
            zIndex:20, textAlign:'center', pointerEvents:'none',
          }}
        >
          <motion.div
            animate={{ opacity:[0.4,0.8,0.4] }}
            transition={{ repeat:Infinity, duration:2.5, ease:'easeInOut' }}
            style={{
              fontFamily:'"Crimson Pro",serif',
              fontSize:'clamp(0.85rem,1.4vw,1rem)',
              color:'rgba(201,168,76,0.6)',
              letterSpacing:'0.18em',
              display:'flex', alignItems:'center', gap:10,
              whiteSpace:'nowrap',
            }}
          >
            <span style={{ display:'inline-block', width:24, height:'1px', background:'rgba(201,168,76,0.4)' }}/>
            {/* Correct verb for device type */}
            {isTouch ? 'tap a star to begin' : 'click a star to begin'}
            <span style={{ display:'inline-block', width:24, height:'1px', background:'rgba(201,168,76,0.4)' }}/>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}