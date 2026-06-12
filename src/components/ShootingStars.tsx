import { useEffect, useState } from 'react'

interface Shoot { id: number; x: number; y: number }

export default function ShootingStars() {
  const [shoots, setShoots] = useState<Shoot[]>([])

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>

    
    const scheduleNext = () => {
      // Each shoot gets its own random delay — truly variable 8–22s
      const delay = 8000 + Math.random() * 14000
      timer = setTimeout(() => {
        const id = Date.now()
        setShoots(s => [...s, { id, x: Math.random() * 55 + 5, y: Math.random() * 35 + 5 }])
        setTimeout(() => setShoots(s => s.filter(x => x.id !== id)), 1800)
        scheduleNext() // schedule the next one after this fires
      }, delay)
    }

    // First one at 6s
    timer = setTimeout(() => {
      const id = Date.now()
      setShoots(s => [...s, { id, x: Math.random() * 55 + 5, y: Math.random() * 35 + 5 }])
      setTimeout(() => setShoots(s => s.filter(x => x.id !== id)), 1800)
      scheduleNext()
    }, 6000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 2, pointerEvents: 'none', overflow: 'hidden' }}>
      {shoots.map(s => (
        <div key={s.id} style={{
          position: 'absolute', left: `${s.x}%`, top: `${s.y}%`,
          width: 100, height: 1,
          background: 'linear-gradient(to right,transparent,rgba(240,228,192,0.7),transparent)',
          animation: 'shooting 1.6s cubic-bezier(0.25,0.46,0.45,0.94) forwards',
          transformOrigin: 'left center',
        }} />
      ))}
    </div>
  )
}
