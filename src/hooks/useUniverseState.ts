import { useState, useEffect, useCallback, useRef } from 'react'

const KEY = 'universe_v2'

interface PersistedState {
  foundStars: string[]   // all-time found — used for lock unlocking only
  visitCount: number
  idleUnlocked: boolean
}

// All non-deep star IDs — used for counting toward constellation/deep locks
const OPEN_IDS = [
  'art-fear',
  'painting-words',
  'silence-earned',
  'conserving',
  'rain-unresolved',
  'madness',
  'elegy',
  'moon-conversation',
  'streetlight',
  'versions-die',
  'lift',
  'nothing-breaks',
  'who-am-i',
  'strength-star',
  'persistence-june',
  'chair',
  'house',
]

function safeRead(key: string): string | null {
  try { return localStorage.getItem(key) }
  catch {
    try { return sessionStorage.getItem(key) }
    catch { return null }
  }
}

function safeWrite(key: string, value: string): void {
  try { localStorage.setItem(key, value); return }
  catch {
    try { sessionStorage.setItem(key, value) }
    catch {}
  }
}

export function useUniverseState() {
  const [state, setState] = useState<PersistedState>(() => {
    try {
      const s = safeRead(KEY)
      if (s) {
        const p = JSON.parse(s)
        return { ...p, visitCount: (p.visitCount ?? 0) + 1 }
      }
    } catch {}
    return { foundStars: [], visitCount: 1, idleUnlocked: false }
  })

  // sessionFound = stars found THIS visit only — resets every page load
  // This controls the visual "found" glow state
  const sessionFoundRef = useRef<string[]>([])
  const [sessionFound, setSessionFound] = useState<string[]>([])

  // idleUnlocked also resets each session — patience star should feel fresh
  const [sessionIdleUnlocked, setSessionIdleUnlocked] = useState(false)

  useEffect(() => {
    try { safeWrite(KEY, JSON.stringify(state)) } catch {}
  }, [state])

  const markFound = useCallback((id: string) => {
    // Persist to all-time (for lock unlocking)
    setState(s => ({
      ...s,
      foundStars: s.foundStars.includes(id) ? s.foundStars : [...s.foundStars, id]
    }))
    // Also add to session (for visual glow this visit)
    if (!sessionFoundRef.current.includes(id)) {
      sessionFoundRef.current = [...sessionFoundRef.current, id]
      setSessionFound([...sessionFoundRef.current])
    }
  }, [])

  const unlockIdle = useCallback(() => {
    setState(s => ({ ...s, idleUnlocked: true }))
    setSessionIdleUnlocked(true)
  }, [])

  const isNightTime = useCallback(() => {
    const h = new Date().getHours()
    return h >= 22 || h < 2
  }, [])

  const openFound = useCallback((foundStars: string[]) =>
    foundStars.filter(id => OPEN_IDS.includes(id)).length
  , [])

  const canSee = useCallback((lock: string): boolean => {
    // Visibility uses all-time foundStars so previously unlocked stars stay visible
    switch (lock) {
      case 'open':          return true
      case 'night':         return true
      case 'patience':      return true
      case 'return':        return state.visitCount >= 2
      case 'constellation': return openFound(state.foundStars) >= 5
      case 'deep':          return openFound(state.foundStars) >= 8
      default:              return false
    }
  }, [state, openFound])

  return {
    state,
    sessionFound,           // used for visual glow — resets each visit
    sessionIdleUnlocked,    // patience star resets each visit too
    markFound,
    unlockIdle,
    canSee,
    isNightTime,
    openFound,
  }
}