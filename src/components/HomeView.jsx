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
      {/* Animated Group Identity Card featuring কাকাতুয়া_ext. & Logo */}
      <motion.section className="group-hero-card" variants={item}>
        <div className="group-accent-bar" aria-hidden="true" />
        <div className="group-hero-inner">
          <motion.button
            id="group-logo-btn"
            className="group-logo-wrap"
            onClick={onLogoCheer}
            aria-label={`Celebrate with ${GROUP_INFO.name} logo`}
            whileHover={{ scale: 1.07, rotate: 4 }}
            whileTap={{ scale: 0.9, rotate: -10 }}
          >
            <motion.span
              className="group-logo-halo"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
            <span className="group-logo-disc">
              <motion.img
                src={GROUP_INFO.logo}
                alt={`${GROUP_INFO.name} logo`}
                className="group-logo-img"
                animate={{ y: [0, -3, 0], rotate: [-1.5, 2.5, -1.5] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </motion.button>

          <div className="group-hero-text">
            <motion.div
              className="group-kicker"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.14 }}
            >
              PRESENTS • PICNIC ’27
            </motion.div>
            <motion.h1
              className="group-name-display"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 24, delay: 0.18 }}
            >
              {GROUP_INFO.name}
            </motion.h1>
            <p className="group-tagline">{GROUP_INFO.tagline}</p>
          </div>
        </div>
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
