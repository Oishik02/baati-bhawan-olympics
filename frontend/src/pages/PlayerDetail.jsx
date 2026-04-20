import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getPlayer, getLeaderboard } from '../api'
import PageWrapper from '../components/PageWrapper'
import LoadingSpinner from '../components/LoadingSpinner'

const STAT_LABELS = ['Speed', 'Strength', 'Strategy', 'Snacking', 'Burp Volume']

function StatBar({ label, value, delay = 0 }) {
  const [animated, setAnimated] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), delay)
    return () => clearTimeout(t)
  }, [delay])
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-slate-400 text-sm font-rajdhani">{label}</span>
        <span className="text-[#FF9933] text-sm font-bold">{value}/10</span>
      </div>
      <div className="h-2 rounded-full bg-[rgba(255,107,0,0.1)] overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: animated ? `${value * 10}%` : 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: 'linear-gradient(90deg, #FF6B00, #FFD700)' }}
        />
      </div>
    </div>
  )
}

export default function PlayerDetail() {
  const { id } = useParams()
  const [player, setPlayer] = useState(null)
  const [rank, setRank] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    Promise.all([getPlayer(id), getLeaderboard()])
      .then(([playerRes, lbRes]) => {
        setPlayer(playerRes.data)
        const entry = lbRes.data.find((e) => e.player_id === playerRes.data.id)
        setRank(entry || null)
      })
      .catch(() => setError('Player not found. Maybe they ran away after the last match.'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <PageWrapper><LoadingSpinner text="Loading player data..." /></PageWrapper>
  if (error) return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-4 text-center py-20">
        <div className="text-6xl mb-4">🤷</div>
        <p className="text-slate-400">{error}</p>
        <Link to="/players" className="neo-btn inline-block mt-6">← Back to Players</Link>
      </div>
    </PageWrapper>
  )

  const randomStats = STAT_LABELS.map((l) => ({ label: l, value: Math.floor(Math.random() * 4) + 6 }))

  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-slate-500 text-sm mb-8">
          <Link to="/players" className="hover:text-[#FF9933] transition-colors">Athletes</Link>
          <span>/</span>
          <span className="text-slate-300">{player.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Avatar + Quick Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="glass-card p-6 text-center sticky top-28">
              {/* Avatar */}
              <div
                className="w-40 h-40 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden border-2 border-[rgba(255,107,0,0.4)] relative"
                style={{ background: 'rgba(255,107,0,0.08)' }}
              >
                {player.photo_url ? (
                  <img src={player.photo_url} alt={player.name} className="w-full h-full object-cover rounded-full" />
                ) : (
                  <span className="font-display text-6xl text-[rgba(255,107,0,0.5)]">
                    {player.name.charAt(0)}
                  </span>
                )}
              </div>

              {/* Jersey number */}
              {player.jersey_number && (
                <div
                  className="inline-flex items-center justify-center w-12 h-12 rounded-full font-display text-2xl mb-3 -mt-8 relative z-10 border-4 border-[var(--dark-800)]"
                  style={{ background: 'linear-gradient(135deg, #FF6B00, #FFB300)' }}
                >
                  {player.jersey_number}
                </div>
              )}

              <h1 className="font-display text-3xl text-white tracking-wide mb-1">{player.name}</h1>
              <p className="text-[#FFB300] text-sm font-rajdhani font-bold tracking-wider uppercase mb-1">
                {player.nickname}
              </p>
              <p className="text-slate-500 text-xs mb-4">{player.from_city}</p>

              {/* Rank badge */}
              {rank && (
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold mb-4"
                  style={{
                    background: rank.rank === 1 ? 'rgba(255,215,0,0.15)' : 'rgba(255,107,0,0.1)',
                    border: `1px solid ${rank.rank === 1 ? 'rgba(255,215,0,0.4)' : 'rgba(255,107,0,0.25)'}`,
                    color: rank.rank === 1 ? '#FFD700' : '#FF9933',
                  }}
                >
                  {rank.rank === 1 ? '👑' : rank.rank === 2 ? '🥈' : rank.rank === 3 ? '🥉' : '📍'}
                  Rank #{rank.rank} · {rank.total_points} pts
                </div>
              )}

              {/* Medal tally */}
              {rank && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {[
                    { label: 'Gold', value: rank.gold, color: '#FFD700', emoji: '🥇' },
                    { label: 'Silver', value: rank.silver, color: '#C0C0C0', emoji: '🥈' },
                    { label: 'Bronze', value: rank.bronze, color: '#CD7F32', emoji: '🥉' },
                  ].map((m) => (
                    <div key={m.label} className="text-center p-2 rounded-lg" style={{ background: 'rgba(255,107,0,0.05)' }}>
                      <div className="text-xl">{m.emoji}</div>
                      <div className="font-bold text-lg" style={{ color: m.color }}>{m.value}</div>
                      <div className="text-slate-500 text-xs">{m.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Title + Bio */}
            <div className="glass-card p-6">
              <p className="text-[#FF6B00] text-xs font-rajdhani tracking-widest uppercase mb-2">Official Title</p>
              <h2 className="font-rajdhani text-xl font-bold text-[#FFB300] mb-4">{player.title}</h2>
              <div className="divider" style={{ margin: '12px 0' }} />
              <p className="text-slate-300 leading-relaxed">{player.bio}</p>
            </div>

            {/* Stats */}
            <div className="glass-card p-6">
              <h3 className="text-[#FF9933] font-rajdhani font-bold text-lg tracking-wider uppercase mb-5">
                Official Stats (Certified by BBO Committee)
              </h3>
              <div className="space-y-4">
                {randomStats.map((s, i) => (
                  <StatBar key={s.label} label={s.label} value={s.value} delay={i * 100} />
                ))}
              </div>
              <p className="text-slate-600 text-xs mt-4 italic">
                * Stats determined by the BBO Official Committee (us, after chai)
              </p>
            </div>

            {/* Special info cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label: 'Special Move', value: player.special_move, icon: '⚡' },
                { label: 'Known Weakness', value: player.weakness, icon: '😰' },
                { label: 'Battle Cry', value: player.battle_cry, icon: '📣' },
              ].map(({ label, value, icon }) => value && (
                <div key={label} className="glass-card p-5">
                  <div className="text-2xl mb-2">{icon}</div>
                  <p className="text-[#FF9933] text-xs font-rajdhani tracking-wider uppercase mb-2">{label}</p>
                  <p className="text-slate-300 text-sm font-medium italic">"{value}"</p>
                </div>
              ))}
            </div>

            {/* Back button */}
            <Link to="/players" className="neo-btn-outline inline-block">
              ← Back to All Athletes
            </Link>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
