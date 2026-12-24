import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, PartyPopper, Users, UtensilsCrossed } from 'lucide-react'
import { PICNIC_INFO, SCHEDULE } from '../data/picnicData'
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
  packedCount,
  totalFood,
  goingCount,
  totalMembers,
}) {
  return (
    <motion.div
      className="tab-content"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Hero Banner */}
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
            <Calendar size={13} color="#FF5E5B" />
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
          <h1 className="hero-title">{PICNIC_INFO.title}</h1>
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
            style={{ background: '#FFE8E7', color: '#E04542' }}
          >
            <MapPin size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Location</div>
            <div className="quick-tile-val">Eco Park</div>
            <div className="quick-tile-meta">Gate 4 • Wooden Bridge</div>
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
            style={{ background: '#E1F2FF', color: '#0E7FD9' }}
          >
            <Users size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Members</div>
            <div className="quick-tile-val">{totalMembers} Friends</div>
            <div className="quick-tile-meta">{goingCount} confirmed going</div>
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
            style={{ background: '#E2F6EC', color: '#1A8352' }}
          >
            <UtensilsCrossed size={20} />
          </span>
          <div>
            <div className="quick-tile-kicker">Food Menu</div>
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
                  style={{ background: `${slot.color}22` }}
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
