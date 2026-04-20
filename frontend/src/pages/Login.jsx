import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import PageWrapper from '../components/PageWrapper'

export default function Login() {
  const [form, setForm] = useState({ name: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const { login, isLoggedIn, user } = useAuth()
  const navigate = useNavigate()

  if (isLoggedIn) {
    return (
      <PageWrapper>
        <div className="max-w-md mx-auto px-4 py-20 text-center">
          <div className="text-7xl mb-4 animate-float">🏅</div>
          <h2 className="font-display text-4xl gradient-text mb-3">Already In, Champ!</h2>
          <p className="text-slate-400 mb-6">
            You're logged in as <strong className="text-[#FF9933]">{user.name}</strong>.
            Kya tujhe phir se login karna tha? Chal, koi baat nahi.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to={`/players/${user.id}`} className="neo-btn inline-block">My Profile →</Link>
            <Link to="/" className="neo-btn-outline inline-block">Go Home</Link>
          </div>
        </div>
      </PageWrapper>
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.password.trim()) {
      toast.error('Bhai, dono fields bharo. Naam bhi, password bhi.')
      return
    }
    setLoading(true)
    try {
      const res = await axios.post('/api/auth/login', {
        name: form.name.trim(),
        password: form.password,
      })
      login(res.data)
      toast.success(`Welcome back, ${res.data.player_name}! 🔥 Let the games begin.`)
      navigate(`/players/${res.data.player_id}`)
    } catch (err) {
      const msg = err.response?.data?.detail || 'Login failed. Naam ya password galat hai, bhai.'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageWrapper>
      <div className="min-h-[80vh] flex items-center justify-center px-4 pb-20">
        <div className="w-full max-w-md">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-10"
          >
            <div className="text-6xl mb-4 animate-float">🏅</div>
            <h1 className="font-display text-5xl gradient-text tracking-wide mb-2">
              ATHLETE LOGIN
            </h1>
            <p className="text-slate-400 text-sm">
              Sirf registered athletes ke liye. Baakiyon ke liye — registration form hai.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Your Name <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Player 1"
                  className="input-glass"
                  autoComplete="username"
                  required
                />
                <p className="text-slate-600 text-xs mt-1">
                  Exactly as registered in the player list
                </p>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-slate-300 mb-2">
                  Password <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder="Default: bbo@2025"
                    className="input-glass pr-12"
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors text-sm"
                  >
                    {showPass ? '🙈' : '👁️'}
                  </button>
                </div>
              </div>

              {/* Hint */}
              <div
                className="p-3 rounded-lg text-xs text-slate-500 flex items-start gap-2"
                style={{ background: 'rgba(255,107,0,0.04)', border: '1px solid rgba(255,107,0,0.1)' }}
              >
                <span>💡</span>
                <span>
                  Default password for all athletes is <strong className="text-[rgba(255,107,0,0.7)]">bbo@2025</strong>.
                  Agar bhool gaye toh BBO Committee se pooch lo (yani hum).
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="neo-btn w-full py-4 text-base font-bold disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Verifying...
                  </span>
                ) : (
                  '🔥 Enter the Arena'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-slate-500 text-sm">
                Not registered yet?{' '}
                <Link to="/register" className="text-[#FF9933] hover:underline">
                  Sign up here →
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </PageWrapper>
  )
}
