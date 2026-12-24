import { AnimatePresence, motion } from 'framer-motion'
import { GROUP_INFO } from '../data/picnicData'

export default function SplashIntro({ show, onDone }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="splash-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
          onClick={onDone}
          role="dialog"
          aria-label="কাকাতুয়া_ext. welcome splash"
        >
          {/* Floating colorful ambient orbs */}
          <motion.span
            className="splash-orb orb-teal"
            animate={{ scale: [0.85, 1.15, 0.9], rotate: [0, 20, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.span
            className="splash-orb orb-orange"
            animate={{ scale: [1.1, 0.85, 1.1], rotate: [0, -18, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="splash-center">
            {/* Spinning colorful feather-halo ring */}
            <div className="splash-logo-stage">
              <motion.div
                className="splash-ring"
                initial={{ scale: 0, rotate: -90, opacity: 0 }}
                animate={{ scale: 1, rotate: 270, opacity: 1 }}
                transition={{
                  scale: { type: 'spring', stiffness: 260, damping: 20 },
                  rotate: { duration: 4.5, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: 0.35 },
                }}
              />
              <motion.div
                className="splash-logo-disc"
                initial={{ scale: 0, rotate: -18 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 290, damping: 18, delay: 0.08 }}
              >
                <motion.img
                  src={GROUP_INFO.logo}
                  alt={GROUP_INFO.name}
                  className="splash-logo-img"
                  animate={{ y: [0, -5, 0], rotate: [-2, 3, -2] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            </div>

            <motion.h1
              className="splash-title"
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.28 }}
            >
              {GROUP_INFO.name}
            </motion.h1>

            <motion.div
              className="splash-pill"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.35 }}
            >
              🎉 New Year’s Picnic • Jan 1, 2027
            </motion.div>

            <motion.div
              className="splash-hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 0.75 }}
            >
              Tap anywhere to skip
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
