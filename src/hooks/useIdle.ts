import { useEffect, useRef } from 'react'

export function useIdle(onIdle: () => void, delayMs = 15000) {
  const cb = useRef(onIdle)
  useEffect(() => { cb.current = onIdle }, [onIdle])

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const reset = () => {
      clearTimeout(timer)
      timer = setTimeout(() => cb.current(), delayMs)
    }
    const events = ['mousemove','mousedown','keydown','touchstart','scroll']
    events.forEach(e => window.addEventListener(e, reset, { passive: true }))
    reset()
    return () => {
      events.forEach(e => window.removeEventListener(e, reset))
      clearTimeout(timer)
    }
  }, [delayMs])
}