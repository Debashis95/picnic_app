import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, PartyPopper, Users, UtensilsCrossed } from 'lucide-react'
import { GROUP_INFO, PICNIC_INFO, SCHEDULE } from '../data/picnicData'
import CountdownCard from './CountdownCard'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 340, damping: 26 },
  },
}

export default function HomeView({
  onNavigate,
  onCelebrate,
  onLogoCheer,
  packedCount,
  totalFood,
  totalMembers,
}) {
  return (
    <motion.div
      className="tab-content"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Borderless Editorial Group Masthead featuring কাকাতুয়া_ext. & Free-Floating Logo */}
      <motion.section className="group-masthead" variants={item}>
        <div className="masthead-logo-stage">
          <motion.span
            className="masthead-aura aura-left"
            animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.32, 0.5, 0.32] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          <motion.span
            className="masthead-aura aura-right"
            animate={{ scale: [1.1, 0.88, 1.1], opacity: [0.28, 0.46, 0.28] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />

          <motion.span
            className="masthead-spark spark-teal"
            animate={{ y: [0, -5, 0], scale: [0.85, 1.2, 0.85], opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            aria-hidden="true"
          />
          <motion.span
            className="masthead-spark spark-orange"
            animate={{ y: [0, 4, 0], scale: [1, 0.75, 1], opacity: [0.5, 0.95, 0.5] }}
            transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
            aria-hidden="true"
          />
          <motion.span
            className="masthead-spark spark-magenta"
            animate={{ y: [0, -4, 0], scale: [0.8, 1.15, 0.8], opacity: [0.45, 0.9, 0.45] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            aria-hidden="true"
          />

          <motion.button
            id="group-logo-btn"
            className="masthead-logo-btn"
            onClick={onLogoCheer}
            aria-label={`Celebrate with ${GROUP_INFO.name} logo`}
            whileHover={{ scale: 1.08, rotate: 5 }}
            whileTap={{ scale: 0.88, rotate: -10 }}
          >
            <motion.img
              src={GROUP_INFO.logo}
              alt={`${GROUP_INFO.name} logo`}
              className="masthead-logo-img"
              animate={{ y: [0, -5, 0], rotate: [-2, 2.5, -2] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.button>
        </div>

        <motion.h1
          className="masthead-name"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.14 }}
        >
          <span className="masthead-name-bn">কাকাতুয়া</span>
          <span className="masthead-name-ext">_ext.</span>
        </motion.h1>

        <motion.div
          className="masthead-meta"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.22 }}
        >
          <span className="masthead-rule" aria-hidden="true" />
          <span className="masthead-kicker">PICNIC ’27 • JAN 1</span>
          <span className="masthead-rule" aria-hidden="true" />
        </motion.div>

        <p className="masthead-tagline">{GROUP_INFO.tagline}</p>
      </motion.section>

      {/* Picnic Hero Banner */}
      <motion.section className="hero-card" variants={item}>
        <motion.img
          src="/images/picnic-hero.jpg"
          alt="Colorful New Year's Day picnic blanket with wicker basket, fruit, sandwiches, and bunting flags in a sunlit park"
          className="hero-img"
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <div className="hero-scrim" />

        <div className="hero-top-row">
          <motion.span
            className="date-chip"
            initial={{ x: -16, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 340, damping: 22, delay: 0.14 }}
          >
            <Calendar size={13} color="#E32636" />
            {PICNIC_INFO.dateDisplay}
          </motion.span>
          <motion.span
            className="weather-chip"
            initial={{ x: 16, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 340, damping: 22, delay: 0.2 }}
          >
            <span>{PICNIC_INFO.weather.icon}</span>
            {PICNIC_INFO.weather.temp}
          </motion.span>
        </div>

        <div className="hero-body">
          <h2 className="hero-title">{PICNIC_INFO.title}</h2>
          <p className="hero-tagline">{PICNIC_INFO.tagline}</p>
        </div>
      </motion.section>

      {/* Live Countdown */}
      <CountdownCard targetISO={PICNIC_INFO.dateISO} />

      {/* Quick Info Navigation Tiles */}
      <motion.div className="quick-grid" variants={item}>
        <motion.button
          id="tile-location"
          className="quick-tile"
          onClick={() => onNavigate('spot')}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <span
            className="quick-tile-icon"
            style={{ background: '#FFE8E7', color: '#E32636' }}
          >
            <MapPin size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Location</div>
            <div className="quick-tile-val">Saheb Bagan</div>
            <div className="quick-tile-meta">Sukchar Ghat • 700114</div>
          </div>
        </motion.button>

        <motion.button
          id="tile-time"
          className="quick-tile"
          onClick={() => onNavigate('spot')}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <span
            className="quick-tile-icon"
            style={{ background: '#FFF3CC', color: '#B57500' }}
          >
            <Clock size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Timing</div>
            <div className="quick-tile-val">10:30 AM</div>
            <div className="quick-tile-meta">Until 4:30 PM (6 hrs)</div>
          </div>
        </motion.button>

        <motion.button
          id="tile-crew"
          className="quick-tile"
          onClick={() => onNavigate('crew')}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <span
            className="quick-tile-icon"
            style={{ background: '#E0F5F6', color: '#007C84' }}
          >
            <Users size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Members</div>
            <div className="quick-tile-val">{totalMembers} Total</div>
            <div className="quick-tile-meta">15 squad + Tunku 👶</div>
          </div>
        </motion.button>

        <motion.button
          id="tile-food"
          className="quick-tile"
          onClick={() => onNavigate('food')}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
        >
          <span
            className="quick-tile-icon"
            style={{ background: '#E2F6EC', color: '#00995C' }}
          >
            <UtensilsCrossed size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Food & Drinks</div>
            <div className="quick-tile-val">{totalFood} Items</div>
            <div className="quick-tile-meta">{packedCount} packed & ready</div>
          </div>
        </motion.button>
      </motion.div>

      {/* Fun Confetti Trigger */}
      <motion.button
        id="celebrate-btn"
        className="celebrate-btn"
        variants={item}
        onClick={onCelebrate}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
      >
        <PartyPopper size={20} />
        Yay! Toss New Year Confetti
      </motion.button>

      {/* Mini Schedule Preview */}
      <motion.section className="card" variants={item}>
        <div className="section-header">
          <h2 className="section-title">Day Flow</h2>
          <span className="section-pill">5 moments</span>
        </div>

        <div className="timeline-list">
          {SCHEDULE.slice(0, 3).map((slot, idx) => (
            <motion.div
              key={slot.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25 + idx * 0.08 }}
            >
              <div className="timeline-marker">
                <span
                  className="timeline-dot"
                  style={{ background: `${slot.color}20` }}
                >
                  {slot.emoji}
                </span>
                {idx < 2 && <span className="timeline-line" />}
              </div>
              <div className="timeline-body">
                <div className="timeline-time">{slot.time}</div>
                <div className="timeline-title">{slot.title}</div>
                <div className="timeline-desc">{slot.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.button
          className="btn-secondary"
          style={{ width: '100%', marginTop: 14 }}
          onClick={() => onNavigate('spot')}
          whileTap={{ scale: 0.97 }}
        >
          See full schedule & map
        </motion.button>
      </motion.section>
    </motion.div>
  )
}
