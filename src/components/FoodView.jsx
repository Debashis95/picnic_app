import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import { FOOD_CATEGORIES } from '../data/picnicData'

function getTagClass(tag) {
  if (tag === 'Veg') return 'tag-chip tag-veg'
  if (tag === 'Non-Veg') return 'tag-chip tag-non-veg'
  if (tag === '21+ Drink') return 'tag-chip tag-drink'
  return 'tag-chip tag-sweet'
}

const SECTION_HINTS = {
  Breakfast: 'Hot morning plate • 11:00 AM',
  Lunch: 'Grand Bengali feast • 1:45 PM',
  Drinks: 'Ice-cold pours • 12:15 PM onwards',
}

export default function FoodView({ foodItems, onToggleFood }) {
  const [category, setCategory] = useState('all')

  const packedCount = foodItems.filter((f) => f.packed).length
  const totalCount = foodItems.length
  const pct = totalCount ? Math.round((packedCount / totalCount) * 100) : 0

  const filtered = foodItems.filter((f) =>
    category === 'all' ? true : f.category === category,
  )

  // Group nicely by Breakfast / Lunch / Drinks when viewing "All"
  const groupedSections =
    category === 'all'
      ? ['Breakfast', 'Lunch', 'Drinks'].map((cat) => ({
          cat,
          hint: SECTION_HINTS[cat],
          items: foodItems.filter((f) => f.category === cat),
        }))
      : [{ cat: category, hint: SECTION_HINTS[category], items: filtered }]

  return (
    <motion.div
      className="tab-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Animated Menu Readiness Banner */}
      <motion.section
        className="progress-card"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 340, damping: 26 }}
      >
        <div className="progress-top">
          <div className="progress-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <span>🧺</span> Feast Readiness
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
              <Sparkles size={14} /> Everything is sorted & ready to serve!
            </span>
          ) : (
            `${pct}% ready — tap any menu item to check it off!`
          )}
        </div>
      </motion.section>

      {/* Category Filter Pills with layoutId */}
      <div className="filter-bar" role="tablist" aria-label="Filter menu by course">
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
                  style={{
                    background: '#00995C',
                    boxShadow: '0 6px 14px rgba(0, 153, 92, 0.25)',
                  }}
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

      {/* Grouped Menu Sections */}
      <div className="menu-groups">
        {groupedSections.map((group) => (
          <section key={group.cat} className="menu-group">
            <div className="menu-group-header">
              <h2 className="menu-group-title">{group.cat}</h2>
              <span className="menu-group-hint">{group.hint}</span>
            </div>

            <motion.div className="food-list" layout>
              <AnimatePresence mode="popLayout">
                {group.items.map((food, index) => (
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
                      delay: Math.min(index * 0.04, 0.18),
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
                        <span className="food-owner">{food.bengaliName}</span>
                      </div>
                    </div>

                    <motion.span
                      className={`check-circle ${food.packed ? 'checked' : ''}`}
                      animate={food.packed ? { scale: [0.75, 1.2, 1] } : { scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                      aria-label={food.packed ? 'Ready' : 'Pending'}
                    >
                      {food.packed && <Check size={16} strokeWidth={3} />}
                    </motion.span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        ))}
      </div>
    </motion.div>
  )
}
