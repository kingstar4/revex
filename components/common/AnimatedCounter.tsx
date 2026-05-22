'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView as useInViewFramer } from 'framer-motion'

interface AnimatedCounterProps {
  end: number
  duration?: number
  format?: 'number' | 'default'
}

export default function AnimatedCounter({
  end,
  duration = 2,
  format = 'default',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInViewFramer(ref)

  useEffect(() => {
    if (!isInView) return

    let startValue = 0
    const increment = end / (duration * 60)
    const interval = setInterval(() => {
      startValue += increment
      if (startValue >= end) {
        setCount(end)
        clearInterval(interval)
      } else {
        setCount(Math.floor(startValue))
      }
    }, 1000 / 60)

    return () => clearInterval(interval)
  }, [end, duration, isInView])

  const displayValue =
    format === 'number'
      ? count.toLocaleString()
      : count.toString()

  return <span ref={ref}>{displayValue}</span>
}
