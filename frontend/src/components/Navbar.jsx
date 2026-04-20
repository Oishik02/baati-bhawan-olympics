import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../context/AuthContext'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/players', label: 'Players' },
  { to: '/events', label: 'The Arena' },
  { to: '/leaderboard', label: 'Leaderboard' },
  { to: '/rules', label: 'Royal Decree' },
  { to: '/timeline', label: 'Timeline' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { user, isLoggedIn, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 border-b border-[rgba(255,107,0,0.2)]'
          : 'py-5'
      }`}
      style={{
        background: scrolled
          ? 'rgba(10,10,15,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-xl font-display border-2 border-[#FF6B00] group-hover:shadow-[0_0_20px_rgba(255,107,0,0.5)] transition-all"
              style={{ background: 'rgba(255,107,0,0.15)' }}
            >
              🏅
            </div>
          </div>
          <div>
            <div className="font-display text-xl tracking-widest gradient-text">BBO</div>
            <div className="text-[10px] text-[rgba(255,107,0,0.7)] font-rajdhani tracking-wider -mt-1">
              BAATI BHAWAN OLYMPICS
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                location.pathname === link.to
                  ? 'text-[#FF9933]'
                  : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              {location.pathname === link.to && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: 'rgba(255,107,0,0.12)', border: '1px solid rgba(255,107,0,0.25)' }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {isLoggedIn ? (
            <div className="flex items-center gap-3">
              <Link
                to={`/players/${user.id}`}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[rgba(255,107,0,0.25)] hover:border-[rgba(255,107,0,0.5)] transition-all"
                style={{ background: 'rgba(255,107,0,0.08)' }}
              >
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold overflow-hidden border border-[rgba(255,107,0,0.3)]"
                  style={{ background: 'rgba(255,107,0,0.15)' }}>
                  {user.photo_url
                    ? <img src={user.photo_url} alt={user.name} className="w-full h-full object-cover" />
                    : <span className="text-[#FF9933]">{user.name.charAt(0)}</span>
                  }
                </div>
                <span className="text-sm font-semibold text-slate-200">{user.name}</span>
              </Link>
              <button onClick={handleLogout} className="neo-btn-outline text-sm py-2 px-4 font-bold">
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="neo-btn-outline text-sm py-2 px-4 font-bold">
                Login
              </Link>
              <Link to="/register" className="neo-btn text-sm py-2 px-5 font-bold">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-2 rounded-lg"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-[#FF9933] transition-all duration-300 ${open ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#FF9933] transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-[#FF9933] transition-all duration-300 ${open ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-[rgba(255,107,0,0.15)]"
            style={{ background: 'rgba(10,10,15,0.97)', backdropFilter: 'blur(20px)' }}
          >
            <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    location.pathname === link.to
                      ? 'text-[#FF9933] bg-[rgba(255,107,0,0.1)]'
                      : 'text-slate-400'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              {isLoggedIn ? (
                <div className="flex flex-col gap-2 mt-2">
                  <Link to={`/players/${user.id}`} className="neo-btn-outline text-sm py-3 text-center">
                    My Profile ({user.name})
                  </Link>
                  <button onClick={handleLogout} className="neo-btn text-sm py-3 text-center w-full">
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2 mt-2">
                  <Link to="/login" className="neo-btn-outline text-sm py-3 text-center">
                    Login
                  </Link>
                  <Link to="/register" className="neo-btn text-sm py-3 text-center">
                    Register for BBO Games
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
