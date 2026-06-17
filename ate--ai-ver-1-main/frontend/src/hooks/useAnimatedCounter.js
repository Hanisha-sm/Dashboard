/**
 * useAnimatedCounter — animates a number from 0 to `target` over `duration` ms.
 * Returns the current animated value (number).
 *
 * Usage:
 *   const count = useAnimatedCounter(1234, 1200)
 */
import { useState, useEffect, useRef } from 'react'

export default function useAnimatedCounter(target, duration = 1000, decimals = 0) {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (target === null || target === undefined || isNaN(Number(target))) {
      setValue(0)
      return
    }
    const numTarget = Number(target)
    const start = performance.now()
    const startVal = 0

    function step(now) {
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      // Ease-out cubic
      const ease = 1 - Math.pow(1 - progress, 3)
      setValue(startVal + (numTarget - startVal) * ease)
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step)
      } else {
        setValue(numTarget)
      }
    }

    rafRef.current = requestAnimationFrame(step)
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [target, duration])

  return decimals > 0 ? parseFloat(value.toFixed(decimals)) : Math.floor(value)
}
