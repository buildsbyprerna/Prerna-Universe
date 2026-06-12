import { motion, AnimatePresence } from 'framer-motion'
import { type Star } from '../data/stars'
import { useState, useEffect } from 'react'

interface Props {
  star: Star | null; onClose: () => void
  isNight: boolean; idleUnlocked: boolean
}


const DAY_CONTENT = {
  title: 'This Star Speaks at Night',
  content: [
    'You found it. Good.',
    'But this one keeps its real message for the dark hours.',
    'Come back after 10pm — when the world is quiet. It will have something to say to you.',
    'Some feelings are too honest for daylight.',
  ],
  quote: 'Not yet. But soon.',
}

const PATIENCE_LOCKED = {
  title: 'Something Is Here...',
  content: [
    'You can almost see it.',
    'Stay still. Stop clicking. Just be here for a moment.',
    'Some things only reveal themselves to those who wait quietly.',
  ],
  quote: 'Stillness is its own kind of searching.',
}

export default function StarPanel({ star, onClose, isNight, idleUnlocked }: Props) {
  const [lines, setLines] = useState(0)
  const [scrolled, setScrolled] = useState(false)

  const display = (() => {
    if (!star) return null
    if (star.lock === 'night' && !isNight) return DAY_CONTENT
    if (star.lock === 'patience' && !idleUnlocked) return PATIENCE_LOCKED
    return {
      title: star.title,
      content: star.content.split('\n\n').map(p => p.trim()).filter(Boolean),
      quote: star.quote,
    }
  })()

  useEffect(() => {
    if (!display) { setLines(0); return }
    setLines(0); setScrolled(false)
    const total = 1 + display.content.length + (display.quote ? 1 : 0)
    Array.from({ length: total }).forEach((_, i) => {
      setTimeout(() => setLines(v => Math.max(v, i+1)), i*280+140)
    })
  }, [star])

  const color = (star?.lock === 'night' && !isNight) ? '#6090c0' : (star?.color ?? '#c9a84c')

  return (
    <AnimatePresence>
      {star && display && (
        <>
          {/* Backdrop */}
          <motion.div key="bd"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={onClose}
            style={{ position:'fixed',inset:0,zIndex:50,background:'rgba(3,2,6,0.85)',backdropFilter:'blur(10px)' }}
          />

          {/* Centered wrapper */}
          <div key="pw" style={{ position:'fixed',inset:0,zIndex:51,display:'flex',alignItems:'center',justifyContent:'center',padding:'clamp(1rem,3vw,2rem)',pointerEvents:'none' }}>
            <motion.div
              initial={{ opacity:0, scale:0.86, y:24 }}
              animate={{ opacity:1, scale:1, y:0 }}
              exit={{ opacity:0, scale:0.88, y:20 }}
              transition={{ type:'spring', stiffness:280, damping:28 }}
              onClick={e => e.stopPropagation()}
              onScroll={e => setScrolled((e.target as HTMLElement).scrollTop > 20)}
              style={{
                pointerEvents:'all',
                width:'min(600px,92vw)',
                maxHeight:'82vh',
                overflowY:'auto',
                background:'linear-gradient(160deg,#0d0a06 0%,#0a0806 100%)',
                border:`1px solid ${color}20`,
                borderRadius:4,
                padding:'clamp(1.6rem,4vw,3rem)',
                boxShadow:`0 0 100px ${color}0a, 0 60px 120px rgba(0,0,0,0.95), inset 0 1px 0 ${color}12`,
                scrollbarWidth:'none',
              }}
            >
              {/* Scroll hint */}
              <AnimatePresence>
                {!scrolled && lines >= display.content.length && (
                  <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}
                    style={{ position:'sticky',top:0,left:0,right:0,height:0,zIndex:2,pointerEvents:'none' }}>
                    <div style={{ position:'absolute',top:0,left:0,right:0,height:32,background:`linear-gradient(to bottom,${color}08,transparent)` }}/>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Top ornament */}
              <div style={{ display:'flex',alignItems:'center',gap:14,marginBottom:'1.8rem' }}>
                <div style={{ flex:1,height:'1px',background:`linear-gradient(to right,transparent,${color}40)` }}/>
                <motion.div
                  animate={{ boxShadow:[`0 0 5px ${color}55`,`0 0 14px ${color}bb`,`0 0 5px ${color}55`] }}
                  transition={{ repeat:Infinity,duration:2.8 }}
                  style={{ width:5,height:5,borderRadius:'50%',background:color }}
                />
                <div style={{ flex:1,height:'1px',background:`linear-gradient(to left,transparent,${color}40)` }}/>
              </div>

              {/* Title */}
              <AnimatePresence>
                {lines >= 1 && (
                  <motion.h2
                    initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.5 }}
                    style={{ fontFamily:'"IM Fell English",serif',fontSize:'clamp(1.2rem,2.4vw,1.75rem)',fontStyle:'italic',color:'#f5edd8',lineHeight:1.28,marginBottom:'1.4rem',textAlign:'center' }}
                  >{display.title}</motion.h2>
                )}
              </AnimatePresence>

              <div style={{ width:28,height:1,background:color,margin:'0 auto 1.6rem',opacity:0.4 }}/>

              {/* Paragraphs */}
              {display.content.map((para,i) => (
                <AnimatePresence key={i}>
                  {lines >= i+2 && (
                    <motion.p
                      initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.5 }}
                      style={{ fontFamily:'"Crimson Pro",serif',fontSize:'clamp(1rem,1.5vw,1.1rem)',color:'rgba(245,237,216,0.78)',lineHeight:1.95,fontWeight:300,marginBottom:'1rem',whiteSpace:'pre-line' }}
                    >{para}</motion.p>
                  )}
                </AnimatePresence>
              ))}

              {/* Quote */}
              {display.quote && (
                <AnimatePresence>
                  {lines >= display.content.length+2 && (
                    <motion.blockquote
                      initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }} transition={{ duration:0.6 }}
                      style={{ borderLeft:`2px solid ${color}45`,paddingLeft:'1.2rem',marginTop:'1.6rem',fontFamily:'"IM Fell English",serif',fontStyle:'italic',fontSize:'clamp(0.95rem,1.4vw,1.08rem)',color:color,lineHeight:1.75 }}
                    >{display.quote}</motion.blockquote>
                  )}
                </AnimatePresence>
              )}

              {/* Night hint */}
              {star.lock === 'night' && !isNight && (
                <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:2.5 }}
                  style={{ marginTop:'1.8rem',textAlign:'center',fontFamily:'"Cormorant Garamond",serif',fontSize:10,letterSpacing:'0.38em',textTransform:'uppercase',color:'rgba(160,192,255,0.28)' }}
                >Returns after 10 pm</motion.p>
              )}

              {/* Found badge */}
              {star && (
                <AnimatePresence>
                  {lines >= display.content.length+1 && (
                    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}
                      style={{ textAlign:'center',marginTop:'1.6rem' }}>
                      <div style={{ display:'inline-flex',alignItems:'center',gap:8,padding:'5px 14px',border:`1px solid ${color}18`,borderRadius:20 }}>
                        <div style={{ width:4,height:4,borderRadius:'50%',background:color,boxShadow:`0 0 6px ${color}` }}/>
                        <span style={{ fontFamily:'"Cormorant Garamond",serif',fontSize:9.5,letterSpacing:'0.35em',textTransform:'uppercase',color:`${color}55` }}>
                          Discovered
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              )}

              {/* Close */}
              <motion.button
                onClick={onClose} whileHover={{ scale:1.04 }}
                style={{ display:'block',margin:'2rem auto 0',background:'none',border:`1px solid ${color}20`,color:`${color}55`,fontFamily:'"Cormorant Garamond",serif',fontSize:11,letterSpacing:'0.4em',textTransform:'uppercase',padding:'9px 26px',borderRadius:2,cursor:'inherit',transition:'all 0.3s' }}
                onMouseEnter={e => { const el=e.currentTarget; el.style.borderColor=color; el.style.color=color }}
                onMouseLeave={e => { const el=e.currentTarget; el.style.borderColor=`${color}20`; el.style.color=`${color}55` }}
              >Return to the sky</motion.button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}