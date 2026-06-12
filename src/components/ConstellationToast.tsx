import { motion, AnimatePresence } from 'framer-motion'

interface Props { show: boolean; count: number }

const MESSAGES: Record<number,string> = {
  5:  'The words are connecting...',
  8:  'The center is drawing near...',
  12: 'The constellation is complete...',
}

export default function ConstellationToast({ show, count }: Props) {
  const msg = MESSAGES[count]
  return (
    <AnimatePresence>
      {show && msg && (
        <motion.div
          initial={{ opacity:0, y:-16, scale:0.95 }}
          animate={{ opacity:1, y:0, scale:1 }}
          exit={{ opacity:0, y:-16 }}
          transition={{ type:'spring', stiffness:300, damping:28 }}
          style={{
            position:'fixed', top:'2rem', left:'50%',
            transform:'translateX(-50%)',
            zIndex:60, pointerEvents:'none',
            background:'rgba(10,8,4,0.92)',
            border:'1px solid rgba(201,168,76,0.25)',
            borderRadius:3, padding:'10px 24px',
            backdropFilter:'blur(8px)',
          }}
        >
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <motion.div
              animate={{ scale:[1,1.4,1], opacity:[0.6,1,0.6] }}
              transition={{ repeat:3, duration:0.6 }}
              style={{ width:5, height:5, borderRadius:'50%', background:'#ffd700', boxShadow:'0 0 8px #ffd700' }}
            />
            <span style={{
              fontFamily:'"Crimson Pro",serif', fontStyle:'italic',
              fontSize:'clamp(0.85rem,1.4vw,1rem)', color:'rgba(240,228,192,0.8)',
              letterSpacing:'0.08em',
            }}>
              {msg}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
