import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { getEvents } from '../api'
import PageWrapper from '../components/PageWrapper'
import LoadingSpinner from '../components/LoadingSpinner'

const STATUS_COLOR = {
  upcoming: '#60a5fa',
  ongoing: '#4ade80',
  completed: '#FF9933',
}

function TimelineItem({ event, index, isLast }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.1 * index, duration: 0.6 }}
      className={`relative flex items-start gap-4 md:gap-0 mb-8 md:mb-0 ${
        isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
      }`}
    >
      {/* Content card */}
      <div className={`w-full md:w-[calc(50%-40px)] ${isLeft ? 'md:pr-10 md:text-right' : 'md:pl-10'}`}>
        <div className="glass-card p-5">
          <div className={`flex items-center gap-2 mb-3 ${isLeft ? 'md:flex-row-reverse md:justify-start' : ''}`}>
            <span className="text-3xl">{event.icon || '🏆'}</span>
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{
                background: `rgba(${STATUS_COLOR[event.status] === '#60a5fa' ? '59,130,246' : STATUS_COLOR[event.status] === '#4ade80' ? '34,197,94' : '255,153,51'},0.12)`,
                color: STATUS_COLOR[event.status] || '#60a5fa',
                border: `1px solid ${STATUS_COLOR[event.status]}40`,
              }}
            >
              {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
            </span>
          </div>
          <h3 className="font-display text-xl text-white tracking-wide mb-2">{event.name}</h3>
          <div className={`space-y-1 text-xs text-slate-500 ${isLeft ? 'md:items-end' : ''} flex flex-col`}>
            <span>📅 {event.scheduled_date || 'Date TBD'}</span>
            <span>⏰ {event.scheduled_time || 'Time TBD'}</span>
            <span>📍 {event.venue || 'Venue TBD'}</span>
          </div>
          <div
            className="mt-3 inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold"
            style={{ background: 'rgba(255,179,0,0.1)', color: '#FFB300' }}
          >
            🏅 Max {event.max_points} pts
          </div>
        </div>
      </div>

      {/* Center dot (desktop) */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 z-10 flex-col items-center">
        <div
          className="w-5 h-5 rounded-full border-2 border-[var(--dark-800)]"
          style={{ background: STATUS_COLOR[event.status] || '#FF6B00', boxShadow: `0 0 12px ${STATUS_COLOR[event.status]}` }}
        />
      </div>

      {/* Mobile dot */}
      <div
        className="flex-shrink-0 md:hidden w-4 h-4 rounded-full mt-5 border-2 border-[var(--dark-800)]"
        style={{ background: STATUS_COLOR[event.status] || '#FF6B00' }}
      />
    </motion.div>
  )
}

export default function Timeline() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getEvents()
      .then((res) => setEvents(res.data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">The Grand Schedule</p>
          <h1 className="section-title gradient-text">TIMELINE</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            When exactly will glory happen? Consult the Royal Timeline below.
            All dates are approximate because Baati Bhawan runs on IST —
            <em> Indian Sloppy Time</em>.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mb-12">
          {[
            { color: '#60a5fa', label: 'Upcoming' },
            { color: '#4ade80', label: 'Ongoing 🔴 Live' },
            { color: '#FF9933', label: 'Completed' },
          ].map(({ color, label }) => (
            <div key={label} className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ background: color }} />
              <span className="text-slate-400 text-xs font-rajdhani">{label}</span>
            </div>
          ))}
        </div>

        {loading && <LoadingSpinner text="Loading the schedule..." />}

        {!loading && events.length > 0 && (
          <div className="relative">
            {/* Vertical line (desktop) */}
            <div className="hidden md:block timeline-connector" />

            {/* Mobile left line */}
            <div
              className="md:hidden absolute left-6 top-0 bottom-0 w-0.5"
              style={{ background: 'linear-gradient(to bottom, #FF6B00, #FFB300, #DC2626)' }}
            />

            <div className="md:space-y-12 space-y-0 pl-10 md:pl-0">
              {events.map((event, i) => (
                <TimelineItem key={event.id} event={event} index={i} isLast={i === events.length - 1} />
              ))}
            </div>
          </div>
        )}

        {/* IST disclaimer */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-16 glass-card p-6 text-center"
          >
            <p className="text-slate-500 text-sm leading-relaxed">
              <span className="text-2xl block mb-2">⏰</span>
              <strong className="text-slate-300">Disclaimer:</strong> All times listed are in IST (Indian Standard Time),
              which means add 30 minutes minimum and also please eat something while you wait.
              The BBO Committee is not responsible for schedule changes caused by naps, second helpings,
              or sudden urges to watch cricket.
            </p>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  )
}
