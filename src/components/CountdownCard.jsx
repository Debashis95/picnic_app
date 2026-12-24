import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

function getTimeLeft(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now()
  if (diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
  const minutes = Math.floor((diff / (1000 * 60)) % 60)
  const seconds = Math.floor((diff / 1000) % 60)
  return { done: false, days, hours, minutes, seconds }
}

function FlipDigit({ value, label }) {
  const formatted = String(value).padStart(2, '0')
  return (
    <div className="hero-time-cell">
      <div className="hero-time-slot">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={formatted}
            className="hero-time-num"
            initial={{ y: -12, opacity: 0, scale: 0.85 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 12, opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 440, damping: 28 }}
          >
            {formatted}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="hero-time-unit">{label}</span>
    </div>
  )
}

export default function CountdownCard({ targetISO }) {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetISO))

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(targetISO))
    }, 1000)
    return () => window.clearInterval(id)
  }, [targetISO])

  return (
    <motion.div
      className="hero-countdown"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 340, damping: 26, delay: 0.22 }}
      aria-label="Countdown to New Year's Day Picnic"
    >
      {timeLeft.done ? (
        <div className="hero-countdown-done">
          <Sparkles size={14} />
          It’s Picnic Time! See you at Saheb Bagan Ghat! 🎉
        </div>
      ) : (
        <div className="hero-countdown-row">
          <FlipDigit value={timeLeft.days} label="Days" />
          <span className="hero-time-sep" aria-hidden="true">:</span>
          <FlipDigit value={timeLeft.hours} label="Hrs" />
          <span className="hero-time-sep" aria-hidden="true">:</span>
          <FlipDigit value={timeLeft.minutes} label="Min" />
          <span className="hero-time-sep" aria-hidden="true">:</span>
          <FlipDigit value={timeLeft.seconds} label="Sec" />
        </div>
      )}
    </motion.div>
  )
}
