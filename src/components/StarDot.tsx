import { motion, AnimatePresence } from 'framer-motion'
import { type Star } from '../data/stars'

interface Props {
  star: Star
  visible: boolean
  found: boolean
  isNight: boolean
  idleUnlocked: boolean
  onClick: () => void
}

// Map new string-based sizes to the pixel sizes the old visuals were tuned for
const SIZE_MAP: Record<Star['size'], number> = {
  small: 4,
  medium: 5.5,
  large: 7,
  deep: 9,
}

const BASE_BRIGHTNESS = 0.85

export default function StarDot({ star, visible, found, isNight, idleUnlocked, onClick }: Props) {
  if (!visible) return null

  const size = SIZE_MAP[star.size]
  const brightness = BASE_BRIGHTNESS

  const isNightStar = star.lock === 'night'
  const isPatienceStar = star.lock === 'patience'
  const justUnlocked = isPatienceStar && idleUnlocked && !found

  const baseOpacity = isPatienceStar
    ? (idleUnlocked ? 1 : 0.12)   // raised from 0.07 — visible on all monitors
    : isNightStar && !isNight ? 0.32
    : found ? 1
    : brightness * 0.6

  const color = isNightStar && isNight ? '#a0c0ff'
    : isNightStar ? '#5080b0'
    : star.color

  const foundGlow = `0 0 ${size*5}px ${color}cc, 0 0 ${size*10}px ${color}44`
  const idleGlow  = `0 0 ${size*2}px ${color}55`

  const tapSize = Math.max(size + 32, 44)

  return (
    <motion.div
      initial={{ opacity:0, scale:0 }}
      animate={{ opacity:1, scale:1 }}
      transition={{ duration:0.4 }}
      style={{
        position:'fixed',
        left:`${star.x}%`, top:`${star.y}%`,
        width:tapSize, height:tapSize,
        borderRadius:'50%',
        display:'flex', alignItems:'center', justifyContent:'center',
        transform:'translate(-50%,-50%)',
        cursor:'none', zIndex:10,
      }}
      onClick={onClick}
    >
      {/* Patience star unlock pulse */}
      <AnimatePresence>
        {justUnlocked && (
          <>
            {[0,1,2].map(i => (
              <motion.div key={i}
                initial={{ scale:1, opacity:0.8 }}
                animate={{ scale:5+i*2, opacity:0 }}
                transition={{ duration:1.5+i*0.4, ease:'easeOut', delay:i*0.3 }}
                style={{ position:'absolute', width:size+4, height:size+4, borderRadius:'50%', border:`1px solid ${star.color}`, pointerEvents:'none' }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Found ring */}
      {found && (
        <motion.div
          animate={{ scale:[1,1.4,1], opacity:[0.3,0.6,0.3] }}
          transition={{ repeat:Infinity, duration:3, ease:'easeInOut' }}
          style={{ position:'absolute', width:size*3.5, height:size*3.5, borderRadius:'50%', border:`0.5px solid ${color}40`, pointerEvents:'none' }}
        />
      )}

      {/* Night star — MORE distinctive during day: animated dashed ring + "?" shimmer */}
      {isNightStar && !isNight && (
        <>
          <motion.div
            animate={{ rotate:360 }}
            transition={{ repeat:Infinity, duration:12, ease:'linear' }}
            style={{
              position:'absolute', width:size*5, height:size*5,
              borderRadius:'50%',
              border:'1px dashed rgba(160,192,255,0.35)',
              pointerEvents:'none',
            }}
          />
          <motion.div
            animate={{ opacity:[0,0.7,0], scale:[0.8,1,0.8] }}
            transition={{ repeat:Infinity, duration:3.5, ease:'easeInOut' }}
            style={{
              position:'absolute', top:-14, left:'50%', transform:'translateX(-50%)',
              fontFamily:'"Cormorant Garamond",serif',
              fontSize:9, color:'rgba(160,192,255,0.6)',
              letterSpacing:'0.1em', pointerEvents:'none', whiteSpace:'nowrap',
            }}
          >after 10pm</motion.div>
        </>
      )}

      {/* Night star active — extra glow ring */}
      {isNightStar && isNight && (
        <motion.div
          animate={{ scale:[1,1.6,1], opacity:[0.4,0.7,0.4] }}
          transition={{ repeat:Infinity, duration:2.5 }}
          style={{ position:'absolute', width:size*4, height:size*4, borderRadius:'50%', border:`1px solid rgba(160,192,255,0.4)`, pointerEvents:'none' }}
        />
      )}

      {/* Core star dot */}
      <motion.div
        animate={{
          opacity: baseOpacity,
          boxShadow: found ? foundGlow : idleGlow,
          scale: justUnlocked ? [1,1.8,1.4,1] : 1,
        }}
        whileHover={{ opacity:1, scale:2.8, boxShadow:`0 0 ${size*7}px ${color}, 0 0 ${size*16}px ${color}55` }}
        whileTap={{ scale:3.2, opacity:1 }}
        transition={{ duration:0.3, scale: justUnlocked ? { duration:1, times:[0,0.3,0.7,1] } : undefined }}
        style={{
          width:size, height:size,
          borderRadius:'50%',
          background: found
            ? `radial-gradient(circle at 35% 35%, white, ${color})`
            : color,
          flexShrink:0,
          animation:`twinkle ${star.pulseSpeed}s ease-in-out infinite`,
        }}
      />
    </motion.div>
  )
}