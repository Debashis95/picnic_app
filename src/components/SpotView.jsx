import { motion } from 'framer-motion'
import {
  Car,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Navigation,
  Sparkles,
  Trees,
} from 'lucide-react'
import { PICNIC_INFO, SCHEDULE } from '../data/picnicData'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 340, damping: 26 } },
}

export default function SpotView({ onCopyAddress }) {
  const { location } = PICNIC_INFO

  return (
    <motion.div
      className="tab-content"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Stylized Animated Mini-Map & Location Card */}
      <motion.section className="card" variants={item}>
        <div className="section-header">
          <h2 className="section-title">
            <MapPin size={19} color="#FF5E5B" />
            Picnic Spot
          </h2>
          <span className="section-pill">Sukchar</span>
        </div>

        <div className="map-canvas" role="img" aria-label="Illustrated map showing Harish Chandra Dutta Rd leading to Saheb Bagan Ghat by the river">
          <div className="map-pond">
            <div className="map-pond-shine" />
          </div>

          <svg className="map-path-svg" viewBox="0 0 360 190" fill="none">
            <motion.path
              d="M 38 156 Q 112 135 132 102 T 192 80"
              stroke="#FFFFFF"
              strokeWidth="12"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
            <motion.path
              d="M 38 156 Q 112 135 132 102 T 192 80"
              stroke="#FF5E5B"
              strokeWidth="3.5"
              strokeDasharray="6 7"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.15 }}
            />
            <circle cx="38" cy="156" r="8" fill="#1F9D63" stroke="#FFFFFF" strokeWidth="3" />
          </svg>

          <span className="map-tag" style={{ bottom: 14, left: 14 }}>
            🚗 H.C. Dutta Rd
          </span>
          <span className="map-tag" style={{ top: 14, right: 16 }}>
            🌊 Riverfront
          </span>
          <span className="map-tag" style={{ bottom: 14, right: 16 }}>
            📍 P938+96Q
          </span>

          <div className="map-pin-wrap">
            <motion.span
              className="map-pin-pulse"
              animate={{ scale: [0.8, 1.55, 0.8], opacity: [0.65, 0, 0.65] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="map-pin-bubble"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Navigation size={18} />
            </motion.div>
            <span className="map-pin-label">We’re Here!</span>
          </div>
        </div>

        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700 }}>
          {location.name}
        </h3>
        <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.4 }}>
          {location.address}
        </p>

        <div className="action-row">
          <motion.a
            id="open-maps-btn"
            href={location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink size={16} />
            Open Maps
          </motion.a>
          <motion.button
            id="copy-address-btn"
            className="btn-secondary"
            onClick={onCopyAddress}
            whileTap={{ scale: 0.95 }}
          >
            <Copy size={16} />
            Copy Address
          </motion.button>
        </div>
      </motion.section>

      {/* Date, Time & Spot Quick Info */}
      <motion.section className="card" variants={item}>
        <div className="section-header">
          <h2 className="section-title">
            <Sparkles size={18} color="#FFB703" />
            Good to Know
          </h2>
          <span className="section-pill">{PICNIC_INFO.duration}</span>
        </div>

        <div className="info-list">
          <div className="info-row">
            <span className="info-row-icon" style={{ background: '#FFF3CC', color: '#B57500' }}>
              <Clock size={17} />
            </span>
            <div>
              <div className="info-row-label">Date & Time</div>
              <div className="info-row-text">
                {PICNIC_INFO.dayOfWeek}, {PICNIC_INFO.dateDisplay} • {PICNIC_INFO.timeRange}
              </div>
            </div>
          </div>

          <div className="info-row">
            <span className="info-row-icon" style={{ background: '#E2F6EC', color: '#1A8352' }}>
              <Trees size={17} />
            </span>
            <div>
              <div className="info-row-label">Meeting Landmark</div>
              <div className="info-row-text">{location.landmark}</div>
            </div>
          </div>

          <div className="info-row">
            <span className="info-row-icon" style={{ background: '#E1F2FF', color: '#0E7FD9' }}>
              <Car size={17} />
            </span>
            <div>
              <div className="info-row-label">Parking & Dress Code</div>
              <div className="info-row-text">
                {location.parking} • {PICNIC_INFO.dressCode}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Full Day Schedule */}
      <motion.section className="card" variants={item}>
        <div className="section-header">
          <h2 className="section-title">
            <Clock size={18} color="#1F9D63" />
            Full Day Schedule
          </h2>
          <span className="section-pill">Jan 1, 2027</span>
        </div>

        <div className="timeline-list">
          {SCHEDULE.map((slot, idx) => (
            <motion.div
              key={slot.id}
              className="timeline-item"
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + idx * 0.06 }}
            >
              <div className="timeline-marker">
                <span className="timeline-dot" style={{ background: `${slot.color}22` }}>
                  {slot.emoji}
                </span>
                {idx < SCHEDULE.length - 1 && <span className="timeline-line" />}
              </div>
              <div className="timeline-body">
                <div className="timeline-time">{slot.time}</div>
                <div className="timeline-title">{slot.title}</div>
                <div className="timeline-desc">{slot.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Arrival Tips */}
      <motion.section className="card" variants={item}>
        <div className="section-header">
          <h2 className="section-title">Quick Tips</h2>
        </div>
        <div className="info-list">
          {location.tips.map((tip, i) => (
            <div key={i} className="info-row" style={{ padding: '10px 12px', alignItems: 'center' }}>
              <CheckCircle2 size={17} color="#1F9D63" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-main)' }}>
                {tip}
              </span>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  )
}
