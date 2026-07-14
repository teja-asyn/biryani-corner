import { useState, useEffect } from 'react'

export function usePageLoader(minDuration = 2000): boolean {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), minDuration)
    return () => clearTimeout(timer)
  }, [minDuration])

  return loading
}
