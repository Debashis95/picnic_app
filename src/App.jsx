import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  Download,
  Home,
  MapPin,
  Share2,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { FOOD_ITEMS, GROUP_INFO, MEMBERS, PICNIC_INFO } from './data/picnicData'
import HomeView from './components/HomeView'
import SpotView from './components/SpotView'
import CrewView from './components/CrewView'
import FoodView from './components/FoodView'
import ConfettiBurst from './components/ConfettiBurst'
import SplashIntro from './components/SplashIntro'

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'spot', label: 'Spot', icon: MapPin },
  { id: 'crew', label: 'Crew', icon: Users },
  { id: 'food', label: 'Food', icon: UtensilsCrossed },
]

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [activeTab, setActiveTab] = useState('home')
  const [members, setMembers] = useState(MEMBERS)
  const [foodItems, setFoodItems] = useState(FOOD_ITEMS)
  const [toast, setToast] = useState('')
  const [burstKey, setBurstKey] = useState(0)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [showInstallSheet, setShowInstallSheet] = useState(false)
  const toastTimer = useRef(null)

  const showToast = (msg) => {
    setToast(msg)
    if (toastTimer.current) window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(''), 2400)
  }

  useEffect(() => {
    const splashTimer = window.setTimeout(() => {
      setShowSplash(false)
    }, 1750)

    const handleBeforeInstall = (e) => {
      e.preventDefault()
      setDeferredPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)
    return () => {
      window.clearTimeout(splashTimer)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      if (toastTimer.current) window.clearTimeout(toastTimer.current)
    }
  }, [])

  const triggerConfetti = (msg) => {
    setBurstKey((k) => k + 1)
    if (msg) showToast(msg)
  }

  const handleToggleFood = (id) => {
    setFoodItems((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      )
      const toggled = next.find((item) => item.id === id)
      const allPacked = next.every((item) => item.packed)
      if (allPacked) {
        triggerConfetti(`🎉 Everything ready for ${GROUP_INFO.name}!`)
      } else if (toggled?.packed) {
        showToast(`${toggled.emoji} ${toggled.bengaliName} marked ready!`)
      }
      return next
    })
  }

  const handleCheer = (id) => {
    setMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, cheers: m.cheers + 1 } : m)),
    )
    const target = members.find((m) => m.id === id)
    if (target) {
      showToast(
        target.isKid
          ? `👶 Extra hugs for ${target.shortName}!`
          : `💛 Cheered for ${target.shortName}!`,
      )
    }
  }

  const handleCopyAddress = async () => {
    const text = `${GROUP_INFO.name} Picnic '27 — ${PICNIC_INFO.location.name} (${PICNIC_INFO.location.spot}), ${PICNIC_INFO.location.address}`
    try {
      await navigator.clipboard.writeText(text)
      showToast('📍 Picnic address copied!')
    } catch {
      showToast('Saheb Bagan Ghat, Sukchar')
    }
  }

  const handleShare = async () => {
    const shareData = {
      title: `${GROUP_INFO.name} — New Year's Day Picnic '27`,
      text: `${GROUP_INFO.name} is celebrating Jan 1, 2027 (${PICNIC_INFO.timeRange}) at ${PICNIC_INFO.location.name}, ${PICNIC_INFO.location.spot}! ${members.length} members incl. Tunku 👶`,
      url: window.location.href,
    }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        // User dismissed share sheet
      }
    } else {
      await handleCopyAddress()
      showToast('✨ Picnic details copied to share!')
    }
  }

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      const { outcome } = await deferredPrompt.userChoice
      if (outcome === 'accepted') {
        showToast(`🎊 ${GROUP_INFO.name} installed!`)
      }
      setDeferredPrompt(null)
    } else {
      setShowInstallSheet(true)
    }
  }

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const packedCount = foodItems.filter((f) => f.packed).length

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-viewport">
        <div className="ambient-blob blob-teal" aria-hidden="true" />
        <div className="ambient-blob blob-coral" aria-hidden="true" />
        <div className="ambient-blob blob-sun" aria-hidden="true" />

        <div className="phone-shell">
          <div className="gingham-ribbon" aria-hidden="true" />

          {/* Sticky Mobile App Header */}
          <header className="top-bar">
            <button
              className="brand-mark"
              onClick={() => handleTabChange('home')}
              aria-label={`Go to ${GROUP_INFO.name} Home`}
            >
              <motion.span
                className="brand-logo-chip"
                whileHover={{ rotate: -8, scale: 1.07 }}
                whileTap={{ scale: 0.92 }}
              >
                <img
                  src={GROUP_INFO.logo}
                  alt={GROUP_INFO.name}
                  className="brand-icon"
                />
              </motion.span>
              <div style={{ textAlign: 'left' }}>
                <div className="brand-title">{GROUP_INFO.name}</div>
                <div className="brand-sub">JAN 1 • PICNIC ’27</div>
              </div>
            </button>

            <div className="top-actions">
              <motion.button
                id="install-pwa-btn"
                className="icon-chip-btn install-btn"
                onClick={handleInstallClick}
                whileTap={{ scale: 0.92 }}
                aria-label="Install app"
              >
                <Download size={14} />
                Install
              </motion.button>
              <motion.button
                id="share-btn"
                className="icon-chip-btn"
                onClick={handleShare}
                whileTap={{ scale: 0.92 }}
                aria-label="Share picnic details"
                style={{ padding: '0 10px' }}
              >
                <Share2 size={15} />
              </motion.button>
            </div>
          </header>

          {/* Animated Tab Views */}
          <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <AnimatePresence mode="wait">
              {activeTab === 'home' && (
                <motion.div
                  key="home"
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 12 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                >
                  <HomeView
                    onNavigate={handleTabChange}
                    onCelebrate={() =>
                      triggerConfetti(`🎉 Happy 2027, ${GROUP_INFO.name}!`)
                    }
                    onLogoCheer={() =>
                      triggerConfetti(`🦜 ${GROUP_INFO.name} Rocks!`)
                    }
                    packedCount={packedCount}
                    totalFood={foodItems.length}
                    totalMembers={members.length}
                  />
                </motion.div>
              )}

              {activeTab === 'spot' && (
                <motion.div
                  key="spot"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                >
                  <SpotView onCopyAddress={handleCopyAddress} />
                </motion.div>
              )}

              {activeTab === 'crew' && (
                <motion.div
                  key="crew"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                >
                  <CrewView members={members} onCheer={handleCheer} />
                </motion.div>
              )}

              {activeTab === 'food' && (
                <motion.div
                  key="food"
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                >
                  <FoodView
                    foodItems={foodItems}
                    onToggleFood={handleToggleFood}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>

        {/* Floating Bottom Navigation Bar */}
        <nav className="bottom-nav-wrap" aria-label="Primary navigation">
          <div className="bottom-nav">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const active = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  id={`nav-${tab.id}`}
                  className={`nav-item ${active ? 'active' : ''}`}
                  onClick={() => handleTabChange(tab.id)}
                  aria-current={active ? 'page' : undefined}
                >
                  {active && (
                    <motion.span
                      layoutId="navActivePill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                    />
                  )}
                  <motion.span
                    className="nav-icon-wrap"
                    animate={active ? { y: -1, scale: 1.08 } : { y: 0, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 24 }}
                  >
                    <Icon size={20} strokeWidth={active ? 2.5 : 2} />
                  </motion.span>
                  <span className="nav-label">{tab.label}</span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Toast Feedback */}
        <AnimatePresence>
          {toast && (
            <motion.div
              className="toast-banner"
              initial={{ opacity: 0, y: -18, x: '-50%', scale: 0.9 }}
              animate={{ opacity: 1, y: 0, x: '-50%', scale: 1 }}
              exit={{ opacity: 0, y: -14, x: '-50%', scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 420, damping: 26 }}
              role="status"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* PWA Install Tip Bottom Sheet */}
        <AnimatePresence>
          {showInstallSheet && (
            <motion.div
              className="sheet-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowInstallSheet(false)}
            >
              <motion.div
                className="sheet-panel"
                role="dialog"
                aria-modal="true"
                aria-label="Install app instructions"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sheet-handle" />
                <button
                  className="sheet-close"
                  aria-label="Close install tips"
                  onClick={() => setShowInstallSheet(false)}
                >
                  <X size={18} />
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <img
                    src="/pwa-192x192.png"
                    alt={`${GROUP_INFO.name} app icon`}
                    style={{ width: 52, height: 52, borderRadius: 16, boxShadow: 'var(--shadow-sm)' }}
                  />
                  <div>
                    <h3 style={{ fontFamily: 'var(--font-bengali)', fontSize: '1.28rem', fontWeight: 700 }}>
                      Install {GROUP_INFO.name}
                    </h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      Works offline on your home screen!
                    </p>
                  </div>
                </div>

                <div className="info-list" style={{ marginTop: 16 }}>
                  <div className="info-row">
                    <span style={{ fontSize: '1.1rem' }}>📱</span>
                    <div>
                      <div className="info-row-label">iPhone / Safari</div>
                      <div className="info-row-text">
                        Tap Share → “Add to Home Screen”
                      </div>
                    </div>
                  </div>
                  <div className="info-row">
                    <span style={{ fontSize: '1.1rem' }}>🤖</span>
                    <div>
                      <div className="info-row-label">Android / Chrome</div>
                      <div className="info-row-text">
                        Tap menu (⋮) → “Install app” or “Add to Home screen”
                      </div>
                    </div>
                  </div>
                </div>

                <motion.button
                  className="btn-primary"
                  style={{ width: '100%', marginTop: 16 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setShowInstallSheet(false)}
                >
                  Got it!
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confetti Layer */}
        <ConfettiBurst burstKey={burstKey} />

        {/* Animated Welcome Splash with Cockatoo Logo */}
        <SplashIntro show={showSplash} onDone={() => setShowSplash(false)} />
      </div>
    </MotionConfig>
  )
}
