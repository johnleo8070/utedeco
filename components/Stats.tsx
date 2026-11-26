'use client'

import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'

interface Stat {
  value: string
  label: string
  suffix?: string
}

interface StatsProps {
  stats: Stat[]
  title?: string
  subtitle?: string
}

export function Stats({ stats, title, subtitle }: StatsProps) {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  const [animatedValues, setAnimatedValues] = useState<Record<number, number>>({})

  useEffect(() => {
    if (!inView) return

    const timers: NodeJS.Timeout[] = []
    stats.forEach((stat, i) => {
      const numValue = parseInt(stat.value)
      if (isNaN(numValue)) return

      let current = 0
      const increment = Math.max(1, numValue / 24)
      const timer = setInterval(() => {
        current += increment
        if (current >= numValue) {
          current = numValue
          clearInterval(timer)
        }
        setAnimatedValues((prev) => ({
          ...prev,
          [i]: Math.floor(current),
        }))
      }, 30)
      timers.push(timer)
    })

    return () => timers.forEach(clearInterval)
  }, [inView, stats])

  return (
    <section ref={ref} className="py-16 md:py-24 bg-muted overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {subtitle && (
              <p className="text-secondary font-semibold mb-2">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                {title}
              </h2>
            )}
          </div>
        )}

        <div className="grid md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="text-center"
            >
              <div className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                {animatedValues[i] ?? stat.value}
                {stat.suffix}
              </div>
              <p className="text-lg text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
