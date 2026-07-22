import { useEffect, useRef } from 'react'
import { animate } from 'framer-motion'

interface Props {
  value: number
  format?: (n: number) => string
  className?: string
}

export default function AnimatedNumber({ value, format, className }: Props) {
  const spanRef = useRef<HTMLSpanElement>(null)
  const prevValue = useRef(0)

  useEffect(() => {
    const node = spanRef.current
    if (!node) return
    const controls = animate(prevValue.current, value, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(latest) {
        node.textContent = format ? format(latest) : Math.round(latest).toLocaleString('en-IN')
      }
    })
    prevValue.current = value
    return () => controls.stop()
  }, [value, format])

  return <span ref={spanRef} className={className} />
}
