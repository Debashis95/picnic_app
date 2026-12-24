import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { FOOD_CATEGORIES } from '../data/picnicData'

function getTagClass(tag) {
  if (tag === 'Veg') return 'tag-chip tag-veg'
  if (tag === 'Vegan') return 'tag-chip tag-vegan'
  if (tag === 'Non-Veg') return 'tag-chip tag-non-veg'
  return 'tag-chip tag-sweet'
}

export default function FoodView({ foodItems, onToggleFood }) {
  const [category, setCategory] = useState('all')

  const packedCount = foodItems.filter((f) => f.packed).length
  const totalCount = foodItems.length
  const pct = totalCount ? Math.round((packedCount / totalCount) * 100) : 0

  const filtered = foodItems.filter((f) =>
    category === 'all' ? true : f.category === category,
  )

  return (
    <motion.div
      className="tab-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Animated Basket Progress Banner */}
      <motion.section
        className="progress-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
      >
        <div className="progress-top">
          <div className="progress-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span>🧺</span> Basket Readiness
          </div>
          <span className="progress-count">
            {packedCount}/{totalCount}
          </span>
        </div>

        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          />
        </div>

        <div className="progress-sub">
          {pct === 100 ? (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Sparkles size={14} /> Every dish is packed & ready to feast!
            </span>
          ) : (
            `${pct}% packed — tap any item below to check it off!`
          )}
        </div>
      </motion.section>

      {/* Category Filter Pills with layoutId */}
      <div className="filter-bar" role="tablist" aria-label="Filter food by category">
        {FOOD_CATEGORIES.map((cat) => {
          const active = category === cat.id
          return (
            <button
              key={cat.id}
              id={`food-filter-${cat.id.toLowerCase()}`}
              role="tab"
              aria-selected={active}
              className={`filter-pill ${active ? 'active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {active && (
                <motion.span
                  layoutId="foodFilterPill"
                  className="filter-pill-bg"
                  style={{ background: '#1F9D63', boxShadow: '0 6px 14px rgba(31, 157, 99, 0.25)' }}
                  transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                />
              )}
              <span className="filter-pill-label">
                <span>{cat.emoji}</span>
                {cat.label}
              </span>
            </button>
          )
        })}
      </div>

      {/* Food Items Checklist */}
      <motion.div className="food-list" layout>
        <AnimatePresence mode="popLayout">
          {filtered.map((food, index) => (
            <motion.button
              key={food.id}
              id={`food-item-${food.id}`}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{
                type: 'spring',
                stiffness: 360,
                damping: 26,
                delay: Math.min(index * 0.03, 0.18),
              }}
              className={`food-card ${food.packed ? 'packed' : ''}`}
              onClick={() => onToggleFood(food.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="food-emoji" aria-hidden="true">
                {food.emoji}
              </span>

              <div className="food-info">
                <div className="food-name">{food.name}</div>
                <div className="food-portion">{food.portion}</div>
                <div className="food-meta">
                  <span className={getTagClass(food.tag)}>{food.tag}</span>
                  <span className="food-owner">by {food.broughtBy}</span>
                </div>
              </div>

              <motion.span
                className={`check-circle ${food.packed ? 'checked' : ''}`}
                animate={food.packed ? { scale: [0.75, 1.2, 1] } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                aria-label={food.packed ? 'Packed' : 'Not packed'}
              >
                {food.packed && <Check size={16} strokeWidth={3} />}
              </motion.span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}
