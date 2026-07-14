import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useMediaQuery } from '@/hooks/useScroll'

export function CustomCursor() {
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)

  useEffect(() => {
    if (!isDesktop) return

    const move = (e: MouseEvent) => setPosition({ x: e.clientX, y: e.clientY })

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      setHovering(
        !!target.closest('a, button, [role="button"], input, textarea, select'),
      )
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', handleOver)
    document.body.style.cursor = 'none'

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', handleOver)
      document.body.style.cursor = ''
    }
  }, [isDesktop])

  if (!isDesktop) return null

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 rounded-full bg-gold pointer-events-none z-[9998] mix-blend-difference"
        animate={{ x: position.x - 6, y: position.y - 6 }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-gold/50 pointer-events-none z-[9997]"
        animate={{
          x: position.x - (hovering ? 20 : 14),
          y: position.y - (hovering ? 20 : 14),
          width: hovering ? 40 : 28,
          height: hovering ? 40 : 28,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      />
    </>
  )
}
