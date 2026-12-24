import { useMemo } from 'react'
import { motion } from 'framer-motion'

// Palette inspired directly by the কাকাতুয়া_ext. geometric cockatoo logo
const COLORS = ['#007C84', '#00995C', '#FF5F1F', '#E32636', '#C71565', '#FFB703']

function pseudoRandom(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return x - Math.floor(x)
}

export default function ConfettiBurst({ burstKey }) {
  const pieces = useMemo(() => {
    if (!burstKey) return []
    return Array.from({ length: 38 }, (_, i) => {
      const seed = burstKey * 100 + i + 1
      const angle = pseudoRandom(seed) * Math.PI * 2
      const distance = 90 + pseudoRandom(seed + 1) * 195
      const x = Math.cos(angle) * distance
      const y = Math.sin(angle) * distance - 90 - pseudoRandom(seed + 2) * 85
      const rotate = (pseudoRandom(seed + 3) - 0.5) * 720
      const size = 7 + pseudoRandom(seed + 4) * 7
      const isCircle = i % 3 === 0
      return {
        id: `${burstKey}-${i}`,
        x,
        y,
        rotate,
        size,
        isCircle,
        color: COLORS[i % COLORS.length],
        delay: pseudoRandom(seed + 5) * 0.12,
      }
    })
  }, [burstKey])

  if (!burstKey) return null

  return (
    <div className="confetti-layer" aria-hidden="true">
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="confetti-piece"
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.x,
            y: [0, p.y, p.y + 240],
            scale: [0, 1.15, 0.7],
            rotate: p.rotate,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 1.35,
            delay: p.delay,
            ease: [0.16, 0.84, 0.3, 1],
          }}
          style={{
            width: p.size,
            height: p.isCircle ? p.size : p.size * 0.55,
            borderRadius: p.isCircle ? '50%' : '3px',
            backgroundColor: p.color,
          }}
        />
      ))}
    </div>
  )
}
