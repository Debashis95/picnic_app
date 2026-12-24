import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Sparkles, X } from 'lucide-react'
import { GROUP_INFO } from '../data/picnicData'
import MemberAvatarContent from './MemberLogo'

const FILTERS = [
  { id: 'All', label: 'All' },
  { id: 'Squad', label: 'Squad' },
  { id: 'VIP', label: 'Baby Boy 👶' },
]

export default function CrewView({ members, onCheer }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const adultCount = members.filter((m) => !m.isKid).length
  const kidCount = members.filter((m) => m.isKid).length

  const filtered = members.filter((m) => {
    if (filter === 'Squad') return !m.isKid
    if (filter === 'VIP') return m.isKid
    return true
  })

  const selectedMember = selected
    ? members.find((m) => m.id === selected.id) || selected
    : null

  return (
    <motion.div
      className="tab-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Crew Summary Card featuring কাকাতুয়া_ext. */}
      <motion.section
        className="card"
        style={{
          background: 'linear-gradient(135deg, #007C84 0%, #00995C 100%)',
          color: '#FFFFFF',
          border: 'none',
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, opacity: 0.92, letterSpacing: '0.02em', fontFamily: 'var(--font-bengali)' }}>
              {GROUP_INFO.name} Squad
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginTop: 2 }}>
              {members.length} Members Total
            </h2>
            <p style={{ fontSize: '0.82rem', opacity: 0.94, marginTop: 3 }}>
              {adultCount} friends + Tunku (Baby Boy) 👶
            </p>
          </div>
          <motion.div
            className="crew-banner-logo"
            animate={{ rotate: [-5, 5, -5], y: [0, -3, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img src={GROUP_INFO.logo} alt={GROUP_INFO.name} />
          </motion.div>
        </div>
      </motion.section>

      {/* Filter Pills with layoutId */}
      <div className="filter-bar" role="tablist" aria-label="Filter members">
        {FILTERS.map((f) => {
          const active = filter === f.id
          const count =
            f.id === 'All'
              ? members.length
              : f.id === 'Squad'
                ? adultCount
                : kidCount
          return (
            <button
              key={f.id}
              id={`crew-filter-${f.id.toLowerCase()}`}
              role="tab"
              aria-selected={active}
              className={`filter-pill ${active ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {active && (
                <motion.span
                  layoutId="crewFilterPill"
                  className="filter-pill-bg"
                  style={{
                    background: '#007C84',
                    boxShadow: '0 6px 14px rgba(0, 124, 132, 0.28)',
                  }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}
              <span className="filter-pill-label">
                {f.label} ({count})
              </span>
            </button>
          )
        })}
      </div>

      {/* Member Cards */}
      <motion.div className="members-list" layout>
        <AnimatePresence mode="popLayout">
          {filtered.map((member, index) => (
            <motion.div
              key={member.id}
              layout
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{
                type: 'spring',
                stiffness: 360,
                damping: 26,
                delay: Math.min(index * 0.03, 0.22),
              }}
              className={`member-card ${member.isKid ? 'vip-kid-card' : ''}`}
              whileHover={{ y: -2 }}
            >
              <button
                className="member-card-main"
                onClick={() => setSelected(member)}
                aria-label={`View details for ${member.name}`}
              >
                <span
                  className="member-avatar"
                  style={{ background: member.bg }}
                  aria-hidden="true"
                >
                  <MemberAvatarContent member={member} size="md" />
                </span>

                <span className="member-info">
                  <span className="member-name-row">
                    <span className="member-name">
                      {!member.isKid && (
                        <span className="member-num">{index + 1}.</span>
                      )}{' '}
                      {member.name}
                    </span>
                    <span
                      className={`status-badge ${member.isKid ? 'vip' : 'going'}`}
                    >
                      {member.status}
                    </span>
                  </span>
                  <span className="member-role" style={{ color: member.color }}>
                    {member.role}
                  </span>
                </span>
              </button>

              <motion.button
                className="cheer-pill"
                aria-label={`Send cheer to ${member.name}`}
                whileTap={{ scale: 1.28 }}
                onClick={() => onCheer(member.id)}
              >
                <Heart size={13} fill="#E32636" color="#E32636" />
                {member.cheers}
              </motion.button>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Member Detail Bottom Sheet */}
      {createPortal(
        <AnimatePresence>
          {selectedMember && (
            <motion.div
              className="sheet-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            >
              <motion.div
                className="sheet-panel"
                role="dialog"
                aria-modal="true"
                aria-label={`${selectedMember.name} details`}
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                drag="y"
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={{ top: 0, bottom: 0.6 }}
                onDragEnd={(_, info) => {
                  if (info.offset.y > 90 || info.velocity.y > 400) {
                    setSelected(null)
                  }
                }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sheet-handle" />
                <button
                  className="sheet-close"
                  aria-label="Close details"
                  onClick={() => setSelected(null)}
                >
                  <X size={18} />
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <span
                    style={{
                      width: 66,
                      height: 66,
                      borderRadius: 22,
                      background: selectedMember.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '2.1rem',
                    }}
                  >
                    <MemberAvatarContent member={selectedMember} size="lg" />
                  </span>
                  <div>
                    <span
                      className={`status-badge ${selectedMember.isKid ? 'vip' : 'going'}`}
                    >
                      {selectedMember.status}
                    </span>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, marginTop: 4 }}>
                      {selectedMember.name}
                    </h3>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700, color: selectedMember.color }}>
                      {selectedMember.role}
                    </div>
                  </div>
                </div>

                <div className="card" style={{ marginTop: 18, padding: 14, boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-soft)', textTransform: 'uppercase' }}>
                    <Sparkles size={14} color="#00995C" />
                    <span style={{ fontFamily: 'var(--font-bengali)' }}>{GROUP_INFO.name}</span> Note
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)', marginTop: 8, lineHeight: 1.48, fontWeight: 500 }}>
                    “{selectedMember.note}”
                  </p>
                </div>

                <motion.button
                  className="btn-primary"
                  style={{ width: '100%', marginTop: 14 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onCheer(selectedMember.id)}
                >
                  <Heart size={17} fill="#FFFFFF" />
                  Send a Cheer ({selectedMember.cheers})
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.div>
  )
}
