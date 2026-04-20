import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { getPlayers } from '../api'
import PageWrapper from '../components/PageWrapper'
import LoadingSpinner from '../components/LoadingSpinner'

function PlayerCard({ player, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: (index % 4) * 0.08, duration: 0.5 }}
    >
      <Link to={`/players/${player.id}`} className="group block">
        <div className="glass-card p-6 h-full flex flex-col gap-4 cursor-pointer transition-all duration-300 hover:translate-y-[-4px]">
          {/* Avatar */}
          <div className="relative mx-auto">
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-bold relative overflow-hidden border-2 border-[rgba(255,107,0,0.3)] group-hover:border-[#FF6B00] transition-all"
              style={{ background: 'rgba(255,107,0,0.1)' }}
            >
              {player.photo_url ? (
                <img
                  src={player.photo_url}
                  alt={player.name}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <span className="text-3xl font-display text-[#FF6B00] opacity-60">
                  {player.name.charAt(0)}
                </span>
              )}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 70%)' }}
              />
            </div>
            {/* Jersey number badge */}
            {player.jersey_number && (
              <div
                className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 border-[var(--dark-800)]"
                style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB300)', color: '#fff' }}
              >
                {player.jersey_number}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="text-center flex-1">
            <h3 className="font-display text-2xl text-white tracking-wide group-hover:text-[#FF9933] transition-colors mb-1">
              {player.name}
            </h3>
            <p className="text-[#FFB300] text-xs font-rajdhani font-bold tracking-wider uppercase mb-2">
              {player.nickname}
            </p>
            <p className="text-slate-500 text-xs mb-3">{player.from_city}</p>
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">{player.bio}</p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t border-[rgba(255,107,0,0.1)]">
            <span className="text-[rgba(255,107,0,0.6)] text-xs font-rajdhani tracking-wider">
              {player.title}
            </span>
            <span className="text-[#FF6B00] text-xs font-semibold group-hover:translate-x-1 transition-transform inline-block">
              →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Players() {
  const [players, setPlayers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPlayers()
      .then((res) => setPlayers(res.data))
      .catch(() => setError('Could not fetch players. The athletes are warming up. Or eating. Probably eating.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">The Warriors</p>
          <h1 className="section-title gradient-text">ATHLETE PROFILES</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
            Ten souls. Ten cities. One flat. Zero chill.
            These are the gladiators of Baati Bhawan — each with a unique skill set,
            a questionable diet, and an unbreakable will to win (or at least finish the food).
          </p>
        </div>

        {loading && <LoadingSpinner text="Summoning the athletes..." />}
        {error && (
          <div className="glass-card p-8 text-center text-slate-400">
            <div className="text-5xl mb-4">😅</div>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {players.map((player, i) => (
              <PlayerCard key={player.id} player={player} index={i} />
            ))}
          </div>
        )}

        {!loading && !error && players.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🏃</div>
            <p className="text-slate-400">No athletes found. They might be busy having dal baati.</p>
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
