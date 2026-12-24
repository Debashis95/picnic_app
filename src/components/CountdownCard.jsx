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
    <div className="time-box">
      <div style={{ overflow: 'hidden', height: '1.85rem', position: 'relative' }}>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={formatted}
            className="time-num"
            initial={{ y: -18, opacity: 0, scale: 0.85 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 18, opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            {formatted}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="time-unit">{label}</div>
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
    <motion.section
      className="countdown-card"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.08 }}
      aria-label="Countdown to New Year's Day Picnic"
    >
      <div className="countdown-head">
        <div className="countdown-label">
          <motion.span
            animate={{ rotate: [0, 14, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            style={{ display: 'inline-flex' }}
          >
            <Sparkles size={17} />
          </motion.span>
          {timeLeft.done ? "It's Picnic Time!" : 'Countdown to Picnic'}
        </div>
        <span className="countdown-sub">Fri • Jan 1</span>
      </div>

      {timeLeft.done ? (
        <div style={{ textAlign: 'center', padding: '10px 0', fontFamily: 'var(--font-display)', fontSize: '1.25rem' }}>
          Grab your basket — see you at Saheb Bagan Ghat! 🧺🎉
        </div>
      ) : (
        <div className="countdown-grid">
          <FlipDigit value={timeLeft.days} label="Days" />
          <FlipDigit value={timeLeft.hours} label="Hours" />
          <FlipDigit value={timeLeft.minutes} label="Mins" />
          <FlipDigit value={timeLeft.seconds} label="Secs" />
        </div>
      )}
    </motion.section>
  )
}
