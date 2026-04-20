import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(255,107,0,0.12)] mt-20" style={{ background: 'rgba(10,10,15,0.98)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="font-display text-3xl gradient-text tracking-widest mb-2">BBO</div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Baati Bhawan Olympics — Where Glory Meets Ghee.
              <br />
              Established 2025. Est. inside a flat. With love.
            </p>
            <div className="flex gap-3 mt-4">
              {['🔥', '🏅', '💪', '🫙'].map((emoji, i) => (
                <span key={i} className="text-xl animate-float" style={{ animationDelay: `${i * 0.5}s` }}>
                  {emoji}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#FF9933] font-rajdhani font-bold text-lg tracking-wider uppercase mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { to: '/players', label: 'Athletes' },
                { to: '/events', label: 'The Arena' },
                { to: '/leaderboard', label: 'Leaderboard' },
                { to: '/rules', label: 'Royal Decree' },
                { to: '/timeline', label: 'Schedule' },
                { to: '/register', label: 'Register' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-400 hover:text-[#FF9933] text-sm transition-colors">
                    → {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Stats */}
          <div>
            <h3 className="text-[#FF9933] font-rajdhani font-bold text-lg tracking-wider uppercase mb-4">
              Official Stats
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>🏠 Venue: Baati Bhawan, The Flat</li>
              <li>👥 Athletes: 10 Legends</li>
              <li>🎮 Sports: 10 Epic Events</li>
              <li>🫙 Ghee Used: ∞ litres</li>
              <li>🏆 Championship Title: Maha Ghee Warrior</li>
              <li>📜 Rules: 10 Sacred Niyams</li>
            </ul>
          </div>
        </div>

        <div className="divider" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-xs text-center sm:text-left">
            © 2025 Baati Bhawan Olympics. All rights reserved.
            No actual ghee was harmed in the making of this website. (Some was consumed, though.)
          </p>
          <p className="text-[rgba(255,107,0,0.5)] text-xs font-rajdhani tracking-wider">
            JAI BAATI BHAWAN 🔥
          </p>
        </div>
      </div>
    </footer>
  )
}
