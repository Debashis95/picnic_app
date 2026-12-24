import { useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, UtensilsCrossed, X } from 'lucide-react'

const FILTERS = ['All', 'Going', 'Maybe']

export default function CrewView({ members, onCheer }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = members.filter((m) =>
    filter === 'All' ? true : m.status === filter,
  )

  const goingCount = members.filter((m) => m.status === 'Going').length
  const selectedMember = selected
    ? members.find((m) => m.id === selected.id) || selected
    : null

  return (
    <motion.div
      className="tab-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Crew Summary Card */}
      <motion.section
        className="card"
        style={{
          background: 'linear-gradient(135deg, #1E96FC 0%, #38BDF8 100%)',
          color: '#FFFFFF',
          border: 'none',
        }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, opacity: 0.9, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Picnic Squad
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginTop: 2 }}>
              {members.length} Awesome Friends
            </h2>
            <p style={{ fontSize: '0.82rem', opacity: 0.94, marginTop: 3 }}>
              {goingCount} confirmed going • {members.length - goingCount} confirming soon
            </p>
          </div>
          <motion.span
            style={{ fontSize: '2.5rem', lineHeight: 1 }}
            animate={{ rotate: [-6, 6, -6] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            🥳
          </motion.span>
        </div>
      </motion.section>

      {/* Filter Pills with layoutId */}
      <div className="filter-bar" role="tablist" aria-label="Filter members by RSVP status">
        {FILTERS.map((f) => {
          const active = filter === f
          return (
            <button
              key={f}
              id={`crew-filter-${f.toLowerCase()}`}
              role="tab"
              aria-selected={active}
              className={`filter-pill ${active ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {active && (
                <motion.span
                  layoutId="crewFilterPill"
                  className="filter-pill-bg"
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}
              <span className="filter-pill-label">
                {f}{' '}
                {f === 'All'
                  ? `(${members.length})`
                  : `(${members.filter((m) => m.status === f).length})`}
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
                delay: Math.min(index * 0.04, 0.2),
              }}
              className="member-card"
              onClick={() => setSelected(member)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setSelected(member)
                }
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <span
                className="member-avatar"
                style={{ background: member.bg }}
                aria-hidden="true"
              >
                {member.emoji}
              </span>

              <div className="member-info">
                <div className="member-name-row">
                  <span className="member-name">{member.name}</span>
                  <span
                    className={`status-badge ${member.status === 'Going' ? 'going' : 'maybe'}`}
                  >
                    {member.status}
                  </span>
                </div>
                <div className="member-role" style={{ color: member.color }}>
                  {member.role}
                </div>
                <div className="member-bringing">
                  Bringing: {member.bringing}
                </div>
              </div>

              <motion.button
                className="cheer-pill"
                aria-label={`Send cheer to ${member.name}`}
                whileTap={{ scale: 1.28 }}
                onClick={(e) => {
                  e.stopPropagation()
                  onCheer(member.id)
                }}
              >
                <Heart size={13} fill="#FF5E5B" color="#FF5E5B" />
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
                    {selectedMember.emoji}
                  </span>
                  <div>
                    <span
                      className={`status-badge ${selectedMember.status === 'Going' ? 'going' : 'maybe'}`}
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-soft)', textTransform: 'uppercase' }}>
                    <UtensilsCrossed size={14} color="#1F9D63" />
                    Bringing to the Blanket
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', fontWeight: 600, marginTop: 4 }}>
                    {selectedMember.bringing}
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 8, lineHeight: 1.45 }}>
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
