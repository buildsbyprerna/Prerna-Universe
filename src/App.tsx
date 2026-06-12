import { useState, useCallback, useRef, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cursor from './components/Cursor'
import ParticleCanvas from './components/ParticleCanvas'
import ShootingStars from './components/ShootingStars'
import Aurora from './components/Aurora'
import { ConstellationLines } from './components/ConstellationLines'
import StarDot from './components/StarDot'
import StarPanel from './components/StarPanel'
import Intro from './components/Intro'
import Ending from './components/Ending'
import HUD from './components/HUD'
import IdleHint from './components/IdleHint'
import OnboardingHint from './components/OnboardingHint'
import ConstellationToast from './components/ConstellationToast'
import { stars as STARS, type Star } from './data/stars'
import { useUniverseState } from './hooks/useUniverseState'
import { useIdle } from './hooks/useIdle'
import { playChime, playConstellationPulse } from './utils/sounds'

const OPEN_IDS = [
  'art-fear','painting-words','silence-earned','rain-unresolved','madness',
  'elegy','moon-conversation','streetlight','versions-die','lift',
  'nothing-breaks','who-am-i','conserving','imaginary-poet','strength-star',
  'chair','house'
]

const STAR_FREQS: Record<string, number> = {
  'art-fear':528, 'painting-words':594, 'silence-earned':440, 'rain-unresolved':480,
  'madness':396, 'elegy':528, 'moon-conversation':660, 'streetlight':594,
  'versions-die':528, 'lift':440, 'nothing-breaks':480, 'who-am-i':528,
  'conserving':594, 'imaginary-poet':660, 'strength-star':528, 'all-writing':741,
}

const isTouchDevice = () => window.matchMedia('(pointer: coarse)').matches

function canSeeWith(lock: string, foundStars: string[], visitCount: number): boolean {
  const openCount = foundStars.filter(id => OPEN_IDS.includes(id)).length
  switch (lock) {
    case 'open': return true
    case 'night': return true
    case 'patience': return true
    case 'return': return visitCount >= 2
    case 'constellation': return openCount >= 5
    case 'deep': return openCount >= 8
    default: return false
  }
}

export default function App() {
  const [entered, setEntered] = useState(false)
  const [selected, setSelected] = useState<Star | null>(null)
  const [idleShowing, setIdleShowing] = useState(false)
  const [toastData, setToastData] = useState<{show:boolean;count:number}>({show:false,count:0})
  const [constellationJustUnlocked, setConstellationJustUnlocked] = useState(false)
  const [showEnding, setShowEnding] = useState(false)
  const [isTouch, setIsTouch] = useState(false)
  const prevOpenFound = useRef(0)
  const endingShown = useRef(false)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    setIsTouch(isTouchDevice())
    const audio = new Audio('/your-song.mp3')
    audio.loop = true
    audio.volume = 0
    audio.addEventListener('error', () => {
      console.warn('[Universe] your-song.mp3 not found — check /public folder')
    })
    audioRef.current = audio
    return () => { audio.pause(); audio.src = '' }
  }, [])

  const { state, sessionFound, sessionIdleUnlocked, markFound, unlockIdle, canSee, isNightTime, openFound } = useUniverseState()
  const night = isNightTime()

  const handleIdle = useCallback(() => {
    if (!entered || selected || sessionIdleUnlocked) return
    setIdleShowing(true)
  }, [entered, selected, sessionIdleUnlocked])

  const handleIdleComplete = useCallback(() => {
    setIdleShowing(false)
    unlockIdle()
  }, [unlockIdle])

  useIdle(handleIdle, isTouch ? 25000 : 15000)

  const handleStarClick = (star: Star) => {
    playChime(STAR_FREQS[star.id] ?? 528)
    setSelected(star)

    if (!sessionFound.includes(star.id)) {
      const newFoundStars = [...state.foundStars, star.id]
      const newSessionStars = [...sessionFound, star.id]
      markFound(star.id)

      const newFound = openFound(newFoundStars)
      const prev = prevOpenFound.current

      if ((newFound >= 5 && prev < 5) || (newFound >= 8 && prev < 8)) {
        playConstellationPulse()
        setConstellationJustUnlocked(true)
        setTimeout(() => setConstellationJustUnlocked(false), 2800)
        setTimeout(() => {
          setToastData({show:true,count:newFound})
          setTimeout(() => setToastData(t => ({...t,show:false})), 4000)
        }, 700)
      }

      const visibleIds = STARS
        .filter(s => canSeeWith(s.lock, newFoundStars, state.visitCount))
        .map(s => s.id)

      const allFound = visibleIds.every(id => newSessionStars.includes(id))

      if (allFound && !endingShown.current) {
        endingShown.current = true
        playConstellationPulse()
        setTimeout(() => { setSelected(null); setShowEnding(true) }, 2200)
      }

      prevOpenFound.current = newFound
    }
  }

  const handleEndingClose = () => {
    setShowEnding(false)
    endingShown.current = false
  }

  const visibleCount = STARS.filter(s => canSee(s.lock)).length

  return (
    <div style={{ width:'100vw',height:'100vh',background:'#020406',position:'relative',overflow:'hidden' }}>
      {!isTouch && <Cursor />}
      <ParticleCanvas />
      <ShootingStars />
      <Aurora isNight={night} />
      <div style={{ position:'fixed',inset:0,zIndex:0,pointerEvents:'none',
        background:'radial-gradient(ellipse at 28% 38%, rgba(6,12,10,0.9) 0%, rgba(2,4,6,1) 60%)' }}/>

      <AnimatePresence>
        {!entered && <Intro onEnter={() => setEntered(true)} audioRef={audioRef} isTouch={isTouch} />}
      </AnimatePresence>

      {entered && (
        <>
          <ConstellationLines found={sessionFound} />

          {STARS.map(star => (
            <StarDot key={star.id} star={star}
              visible={canSee(star.lock)}
              found={sessionFound.includes(star.id)}
              isNight={night}
              idleUnlocked={sessionIdleUnlocked}
              onClick={() => handleStarClick(star)}
            />
          ))}

          <StarPanel star={selected} onClose={() => setSelected(null)} isNight={night} idleUnlocked={sessionIdleUnlocked} />

          <HUD found={sessionFound.length} total={visibleCount} isNight={night}
            visitCount={state.visitCount}
            showNightHint={sessionFound.filter(id => OPEN_IDS.includes(id)).length >= 3}
            isTouch={isTouch} />

          <OnboardingHint foundCount={sessionFound.length} isTouch={isTouch} />
          <ConstellationToast show={toastData.show} count={toastData.count} />
          <IdleHint show={idleShowing} onComplete={handleIdleComplete} />

          <AnimatePresence>
            {showEnding && <Ending onClose={handleEndingClose} />}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}