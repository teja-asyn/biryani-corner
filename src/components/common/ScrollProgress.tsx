import { useScrollProgress } from '@/hooks/useScroll'
import { FaArrowUp } from 'react-icons/fa'

export function BackToTop() {
  const progress = useScrollProgress()
  if (progress < 18) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-5 left-5 z-50 w-10 h-10 rounded-full bg-gradient-to-br from-saffron to-gold text-white flex items-center justify-center shadow-md hover:scale-105 transition-transform cursor-pointer"
      aria-label="Back to top"
    >
      <FaArrowUp className="text-sm" />
    </button>
  )
}
