import { useEffect, useRef, useState } from 'react'

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const [hovering, setHovering] = useState(false)
  let rx = 0, ry = 0

  useEffect(() => {
    let mx = 0, my = 0
    const onMove = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }

    // Track hover over interactive elements — cursor grows on hover
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      setHovering(!!el.closest('button, [role="button"], a, [data-clickable]'))
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)

    let raf: number
    const animate = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      if (dot.current) { dot.current.style.left = mx + 'px'; dot.current.style.top = my + 'px' }
      if (ring.current) { ring.current.style.left = rx + 'px'; ring.current.style.top = ry + 'px' }
      raf = requestAnimationFrame(animate)
    }
    animate()
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dot} style={{
        position:'fixed', zIndex:9999,
        width: hovering ? 10 : 6,
        height: hovering ? 10 : 6,
        borderRadius:'50%', background:'#c9a84c',
        pointerEvents:'none', transform:'translate(-50%,-50%)',
        mixBlendMode:'screen',
        transition:'width 0.2s, height 0.2s',
      }} />
      <div ref={ring} style={{
        position:'fixed', zIndex:9998,
        width: hovering ? 36 : 24,
        height: hovering ? 36 : 24,
        borderRadius:'50%',
        border:`1px solid rgba(201,168,76,${hovering ? 0.7 : 0.4})`,
        pointerEvents:'none', transform:'translate(-50%,-50%)',
        transition:'width 0.25s, height 0.25s, border-color 0.25s',
      }} />
    </>
  )
}