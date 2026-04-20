import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { getEvents } from '../api'
import PageWrapper from '../components/PageWrapper'
import LoadingSpinner from '../components/LoadingSpinner'

const STATUS_STYLES = {
  upcoming: { bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.3)', color: '#60a5fa', label: 'Upcoming' },
  ongoing: { bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.3)', color: '#4ade80', label: '🔴 Live' },
  completed: { bg: 'rgba(255,107,0,0.12)', border: 'rgba(255,107,0,0.3)', color: '#FF9933', label: 'Completed' },
}

const SPORT_TYPE_ICONS = {
  Indoor: '🏠',
  Outdoor: '🌿',
  Aquatic: '💧',
}

function EventCard({ event, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const status = STATUS_STYLES[event.status] || STATUS_STYLES.upcoming

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 3) * 0.1, duration: 0.5 }}
      className="glass-card p-6 flex flex-col gap-4 h-full"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="text-5xl">{event.icon || '🏆'}</div>
        <div className="flex flex-col items-end gap-2">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: status.bg, border: `1px solid ${status.border}`, color: status.color }}
          >
            {status.label}
          </span>
          <span className="text-[rgba(255,107,0,0.5)] text-xs font-rajdhani">
            {SPORT_TYPE_ICONS[event.sport_type]} {event.sport_type}
          </span>
        </div>
      </div>

      {/* Name */}
      <div>
        <h3 className="font-display text-2xl text-white tracking-wide mb-2">{event.name}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{event.description}</p>
      </div>

      {/* Meta */}
      <div className="mt-auto space-y-2 pt-4 border-t border-[rgba(255,107,0,0.08)]">
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <span>📍</span>
          <span className="truncate">{event.venue || 'TBD'}</span>
        </div>
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <span>📅</span>
          <span>{event.scheduled_date || 'TBD'} {event.scheduled_time ? `· ${event.scheduled_time}` : ''}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Max Points:</span>
          <span
            className="font-bold text-sm px-2 py-0.5 rounded"
            style={{ background: 'rgba(255,179,0,0.12)', color: '#FFB300' }}
          >
            {event.max_points} pts
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    getEvents()
      .then((res) => setEvents(res.data))
      .finally(() => setLoading(false))
  }, [])

  const sportTypes = ['All', ...new Set(events.map((e) => e.sport_type))]
  const filtered = filter === 'All' ? events : events.filter((e) => e.sport_type === filter)

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">The Battlefields</p>
          <h1 className="section-title gradient-text">THE ARENA</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm">
            Six glorious sports. Unlimited suffering. Each event has been carefully selected to test
            a different dimension of human (and Rajasthani) capability.
            May the best athlete win. May the worst one at least finish their food.
          </p>
        </div>

        {/* Filter tabs */}
        {!loading && (
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {sportTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  filter === type
                    ? 'neo-btn py-2 text-sm'
                    : 'text-slate-400 hover:text-white border border-[rgba(255,107,0,0.2)] hover:border-[rgba(255,107,0,0.5)]'
                }`}
                style={filter !== type ? { background: 'rgba(255,107,0,0.04)' } : {}}
              >
                {SPORT_TYPE_ICONS[type] || '🏆'} {type}
              </button>
            ))}
          </div>
        )}

        {loading && <LoadingSpinner text="Preparing the arenas..." />}

        {!loading && (
          <>
            {/* Total points summary */}
            <div className="glass-card p-5 flex flex-wrap justify-center gap-8 mb-10 text-center">
              <div>
                <div className="font-display text-3xl gradient-text-gold">
                  {filtered.reduce((acc, e) => acc + e.max_points, 0)}
                </div>
                <div className="text-slate-500 text-xs mt-1">Total Points Available</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#60a5fa]">
                  {filtered.filter((e) => e.status === 'upcoming').length}
                </div>
                <div className="text-slate-500 text-xs mt-1">Events Upcoming</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#4ade80]">
                  {filtered.filter((e) => e.status === 'ongoing').length}
                </div>
                <div className="text-slate-500 text-xs mt-1">Events Live</div>
              </div>
              <div>
                <div className="font-display text-3xl text-[#FF9933]">
                  {filtered.filter((e) => e.status === 'completed').length}
                </div>
                <div className="text-slate-500 text-xs mt-1">Events Completed</div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((event, i) => (
                <EventCard key={event.id} event={event} index={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </PageWrapper>
  )
}
