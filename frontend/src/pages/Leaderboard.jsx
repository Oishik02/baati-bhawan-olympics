import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getLeaderboard } from '../api'
import PageWrapper from '../components/PageWrapper'
import LoadingSpinner from '../components/LoadingSpinner'

const RANK_CONFIG = {
  1: { badge: 'rank-badge-1', emoji: '👑', label: 'Maha Ghee Warrior', glow: 'rgba(255,215,0,0.2)' },
  2: { badge: 'rank-badge-2', emoji: '🥈', label: 'Dal Daanveer', glow: 'rgba(192,192,192,0.15)' },
  3: { badge: 'rank-badge-3', emoji: '🥉', label: 'Baati Brave', glow: 'rgba(205,127,50,0.15)' },
}

function PodiumCard({ entry, place }) {
  const cfg = RANK_CONFIG[place]
  const heights = { 1: 'h-36', 2: 'h-24', 3: 'h-20' }
  const orders = { 1: 'order-2', 2: 'order-1', 3: 'order-3' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: place * 0.15, duration: 0.6, type: 'spring', bounce: 0.3 }}
      className={`flex flex-col items-center ${orders[place]}`}
    >
      {/* Avatar */}
      <div
        className="relative w-20 h-20 rounded-full flex items-center justify-center mb-3 text-3xl font-display overflow-hidden border-2"
        style={{
          background: 'rgba(255,107,0,0.1)',
          borderColor: place === 1 ? '#FFD700' : place === 2 ? '#C0C0C0' : '#CD7F32',
          boxShadow: `0 0 30px ${cfg.glow}`,
        }}
      >
        {entry.photo_url ? (
          <img src={entry.photo_url} alt={entry.player_name} className="w-full h-full object-cover" />
        ) : (
          <span className="text-[rgba(255,107,0,0.6)]">{entry.player_name.charAt(0)}</span>
        )}
        <div className="absolute -top-1 -right-1 text-lg">{cfg.emoji}</div>
      </div>

      <Link to={`/players/${entry.player_id}`} className="hover:text-[#FF9933] transition-colors">
        <div className="font-display text-lg text-center text-white tracking-wide">{entry.player_name}</div>
      </Link>
      <div className="text-xs text-slate-500 mb-1 text-center">{entry.player_nickname}</div>
      <div
        className="font-display text-2xl mb-2"
        style={{ color: place === 1 ? '#FFD700' : place === 2 ? '#C0C0C0' : '#CD7F32' }}
      >
        {entry.total_points} pts
      </div>
      <div className="text-[9px] font-rajdhani tracking-wider text-slate-500 uppercase text-center">{cfg.label}</div>

      {/* Podium block */}
      <div
        className={`w-24 ${heights[place]} mt-3 rounded-t-lg flex items-center justify-center font-display text-3xl`}
        style={{
          background: place === 1
            ? 'linear-gradient(to bottom, rgba(255,215,0,0.3), rgba(255,215,0,0.1))'
            : place === 2
              ? 'linear-gradient(to bottom, rgba(192,192,192,0.2), rgba(192,192,192,0.05))'
              : 'linear-gradient(to bottom, rgba(205,127,50,0.2), rgba(205,127,50,0.05))',
          border: `1px solid ${place === 1 ? 'rgba(255,215,0,0.3)' : place === 2 ? 'rgba(192,192,192,0.2)' : 'rgba(205,127,50,0.2)'}`,
        }}
      >
        {place}
      </div>
    </motion.div>
  )
}

function TableRow({ entry, index }) {
  const isTop3 = entry.rank <= 3
  const cfg = RANK_CONFIG[entry.rank]

  return (
    <motion.tr
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className={`border-b transition-colors hover:bg-[rgba(255,107,0,0.04)] ${
        entry.rank === 1 ? 'border-[rgba(255,215,0,0.15)]' : 'border-[rgba(255,107,0,0.08)]'
      }`}
    >
      {/* Rank */}
      <td className="px-4 py-4 text-center">
        {isTop3 ? (
          <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${cfg.badge}`}>
            {entry.rank}
          </span>
        ) : (
          <span className="text-slate-500 font-display text-lg">{entry.rank}</span>
        )}
      </td>

      {/* Player */}
      <td className="px-4 py-4">
        <Link to={`/players/${entry.player_id}`} className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold overflow-hidden flex-shrink-0 border border-[rgba(255,107,0,0.2)]"
            style={{ background: 'rgba(255,107,0,0.08)' }}
          >
            {entry.photo_url ? (
              <img src={entry.photo_url} alt={entry.player_name} className="w-full h-full object-cover" />
            ) : (
              <span className="text-[rgba(255,107,0,0.6)]">{entry.player_name.charAt(0)}</span>
            )}
          </div>
          <div>
            <div className="font-semibold text-slate-200 group-hover:text-[#FF9933] transition-colors text-sm">
              {entry.player_name}
            </div>
            <div className="text-xs text-slate-500">{entry.player_nickname}</div>
          </div>
        </Link>
      </td>

      {/* Points */}
      <td className="px-4 py-4 text-center">
        <span className="font-display text-2xl gradient-text-gold">{entry.total_points}</span>
      </td>

      {/* Events */}
      <td className="px-4 py-4 text-center text-slate-400 text-sm">{entry.events_played}</td>

      {/* Medals */}
      <td className="px-4 py-4 text-center">
        <div className="flex items-center justify-center gap-2 text-sm">
          <span className="flex items-center gap-1">
            <span>🥇</span>
            <span className="font-bold" style={{ color: '#FFD700' }}>{entry.gold}</span>
          </span>
          <span className="flex items-center gap-1">
            <span>🥈</span>
            <span className="font-bold" style={{ color: '#C0C0C0' }}>{entry.silver}</span>
          </span>
          <span className="flex items-center gap-1">
            <span>🥉</span>
            <span className="font-bold" style={{ color: '#CD7F32' }}>{entry.bronze}</span>
          </span>
        </div>
      </td>
    </motion.tr>
  )
}

export default function Leaderboard() {
  const [standings, setStandings] = useState([])
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState(new Date())

  const fetchData = () => {
    setLoading(true)
    getLeaderboard()
      .then((res) => { setStandings(res.data); setLastRefresh(new Date()) })
      .finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [])

  const top3 = standings.slice(0, 3)
  const rest = standings.slice(3)

  return (
    <PageWrapper>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">Live Standings</p>
          <h1 className="section-title gradient-text">LEADERBOARD</h1>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            The cold, hard, unforgiving truth of who is winning and who needs to
            rethink their life choices. Updated after every event.
          </p>
          <div className="flex items-center justify-center gap-3 mt-4">
            <span className="text-slate-600 text-xs">
              Last updated: {lastRefresh.toLocaleTimeString()}
            </span>
            <button
              onClick={fetchData}
              className="text-[#FF9933] text-xs hover:underline flex items-center gap-1"
            >
              ↻ Refresh
            </button>
          </div>
        </div>

        {loading && <LoadingSpinner text="Calculating glory..." />}

        {!loading && standings.length === 0 && (
          <div className="glass-card p-12 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="font-display text-3xl text-white mb-2">The Games Haven't Started Yet</h3>
            <p className="text-slate-400 text-sm">
              No scores recorded. Everyone is currently in the lead. Everyone is also currently eating dal baati.
              This is fine.
            </p>
          </div>
        )}

        {!loading && standings.length > 0 && (
          <>
            {/* Podium */}
            {top3.length >= 1 && (
              <div className="mb-16">
                <h2 className="text-center text-[rgba(255,107,0,0.5)] font-rajdhani tracking-widest text-xs uppercase mb-8">
                  Hall of Champions
                </h2>
                <div className="flex items-end justify-center gap-6 md:gap-10">
                  {top3.length >= 2 && <PodiumCard entry={top3[1]} place={2} />}
                  <PodiumCard entry={top3[0]} place={1} />
                  {top3.length >= 3 && <PodiumCard entry={top3[2]} place={3} />}
                </div>
              </div>
            )}

            {/* Full table */}
            <div className="glass-card overflow-hidden">
              <div className="p-5 border-b border-[rgba(255,107,0,0.1)]">
                <h3 className="font-display text-2xl text-white tracking-wide">Full Standings</h3>
              </div>
              <div className="responsive-table">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[rgba(255,107,0,0.1)]">
                      <th className="px-4 py-3 text-center text-xs font-rajdhani font-bold tracking-widest text-slate-500 uppercase">Rank</th>
                      <th className="px-4 py-3 text-left text-xs font-rajdhani font-bold tracking-widest text-slate-500 uppercase">Athlete</th>
                      <th className="px-4 py-3 text-center text-xs font-rajdhani font-bold tracking-widest text-slate-500 uppercase">Points</th>
                      <th className="px-4 py-3 text-center text-xs font-rajdhani font-bold tracking-widest text-slate-500 uppercase">Events</th>
                      <th className="px-4 py-3 text-center text-xs font-rajdhani font-bold tracking-widest text-slate-500 uppercase">Medals</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standings.map((entry, i) => (
                      <TableRow key={entry.player_id} entry={entry} index={i} />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Fun facts */}
            <div className="mt-8 glass-card p-6">
              <h3 className="text-[#FF9933] font-rajdhani font-bold text-sm tracking-widest uppercase mb-4">
                Leaderboard Trivia
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-slate-400">
                <div className="flex gap-2">
                  <span>🔥</span>
                  <span>The leader earns the title <strong className="text-[#FFD700]">Maha Ghee Warrior</strong> and controls dinner menus for 1 week.</span>
                </div>
                <div className="flex gap-2">
                  <span>😔</span>
                  <span>Last place earns the title <strong className="text-[#EF4444]">Pichla Pujari</strong> and must make tea every morning.</span>
                </div>
                <div className="flex gap-2">
                  <span>🤝</span>
                  <span>Ties are broken by Ghee consumption rate. The bigger the dip, the bigger the victory.</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </PageWrapper>
  )
}
