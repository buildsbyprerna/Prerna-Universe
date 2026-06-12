import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  found: number; total: number
  isNight: boolean; visitCount: number
  showNightHint: boolean
  isTouch?: boolean
}

export default function HUD({ found, total, isNight, visitCount, showNightHint, isTouch }: Props) {
  const pct = total > 0 ? (found / total) * 100 : 0

  return (
    <>
      {/* Progress bar */}
      <div style={{ position:'fixed',bottom:0,left:0,right:0,zIndex:20,pointerEvents:'none' }}>
        <div style={{ height:1,background:'rgba(201,168,76,0.08)',width:'100%' }}>
          <motion.div
            animate={{ width:`${pct}%` }}
            transition={{ duration:0.8,ease:'easeOut' }}
            style={{ height:'100%',background:'linear-gradient(to right,rgba(201,168,76,0.3),rgba(201,168,76,0.7))',boxShadow:'0 0 8px rgba(201,168,76,0.4)' }}
          />
        </div>
      </div>

      {/* Counter */}
      <motion.div
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1 }}
        style={{ position:'fixed',top:'1.2rem',left:'1.4rem',zIndex:20,display:'flex',alignItems:'center',gap:9 }}
      >
        <motion.div
          animate={{ boxShadow:['0 0 4px rgba(201,168,76,0.4)','0 0 10px rgba(201,168,76,0.7)','0 0 4px rgba(201,168,76,0.4)'] }}
          transition={{ repeat:Infinity,duration:3.5 }}
          style={{ width:4,height:4,borderRadius:'50%',background:'#c9a84c' }}
        />
        <span style={{ fontFamily:'"Cormorant Garamond",serif',fontSize:10,letterSpacing:'0.38em',color:'rgba(201,168,76,0.38)',textTransform:'uppercase' }}>
          {found} / {total}
        </span>
      </motion.div>

      {/* Night badge */}
      <AnimatePresence>
        {isNight && (
          <motion.div
            initial={{ opacity:0,x:16 }} animate={{ opacity:1,x:0 }} exit={{ opacity:0,x:16 }}
            style={{ position:'fixed',top:'1.2rem',right:'1.4rem',zIndex:20,fontFamily:'"Cormorant Garamond",serif',fontSize:10,letterSpacing:'0.3em',textTransform:'uppercase',color:'rgba(160,192,255,0.5)',border:'1px solid rgba(160,192,255,0.12)',borderRadius:2,padding:'5px 12px' }}
          >✦ Night</motion.div>
        )}
      </AnimatePresence>

      {/* Night hint */}
      <AnimatePresence>
        {showNightHint && !isNight && (
          <motion.div
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            style={{ position:'fixed',bottom: isTouch ? '3rem' : '1.8rem',right:'1.5rem',zIndex:20,fontFamily:'"Crimson Pro",serif',fontStyle:'italic',fontSize:'clamp(0.78rem,1.2vw,0.88rem)',color:'rgba(160,192,255,0.28)',maxWidth:190,textAlign:'right',lineHeight:1.65,pointerEvents:'none' }}
          >
            A blue star holds its full secret until night...
          </motion.div>
        )}
      </AnimatePresence>

      {/* Return notice */}
      <AnimatePresence>
        {visitCount >= 2 && found === 0 && (
          <motion.div
            initial={{ opacity:0,y:6 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }}
            transition={{ delay:2.5 }}
            style={{ position:'fixed',bottom: isTouch ? '3rem' : '1.8rem',left:'1.4rem',zIndex:20,fontFamily:'"Cormorant Garamond",serif',fontSize:10,letterSpacing:'0.3em',textTransform:'uppercase',color:'rgba(192,232,192,0.38)' }}
          >✦ Something new appeared</motion.div>
        )}
      </AnimatePresence>
    </>
  )
}