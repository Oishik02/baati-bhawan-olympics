import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { createRegistration } from '../api'
import PageWrapper from '../components/PageWrapper'

const EVENTS = [
  'Table Tennis', 'Badminton', 'Chess', 'Go-Karting',
  'Society Race (1 Round)', 'Society Race (5 Rounds)', 'Society Race (15 Rounds)',
  'Pool Race (1 Round)', 'Pool Race (2 Rounds)', 'Pool Race (5 Rounds)',
  'Everything. I am not afraid.'
]

const DAAL_OPTIONS = [
  'Panchmel Dal (Classic. Patriotic.)',
  'Dal Tadka (Basic but loyal)',
  'Dal Makhani (You traitor — this is Punjabi)',
  'Dal Baati (The correct answer)',
  'Whatever is on the stove (Flexible. Survivable.)',
  'I don\'t eat dal (Please leave.)',
]

export default function Registration() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    favorite_event: '',
    daal_preference: '',
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) {
      toast.error('Arey bhai! Naam toh daal. We need to know who is arriving.')
      return
    }
    setLoading(true)
    try {
      await createRegistration(form)
      setSuccess(true)
      toast.success('Registration complete! May the ghee be with you. 🫙')
    } catch {
      toast.error('Registration failed. Try again. The server is also shocked you showed up.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <PageWrapper>
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, type: 'spring', bounce: 0.4 }}
          >
            <div className="text-8xl mb-6 animate-float">🏅</div>
            <h1 className="font-display text-5xl gradient-text mb-4 tracking-wide">YOU'RE IN!</h1>
            <p className="text-slate-300 text-lg font-rajdhani mb-3">
              Welcome to the Baati Bhawan Olympics, <strong className="text-[#FF9933]">{form.name}</strong>!
            </p>
            <p className="text-slate-400 text-sm mb-2">
              Your registration has been received. You have made an excellent life choice.
            </p>
            <p className="text-slate-500 text-sm mb-8 italic">
              "The games await. May your reflexes be sharp, your dal hot,
              and your burps heard from the other room."
              <br />— BBO Official Committee
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/players" className="neo-btn inline-block">Meet Your Opponents →</Link>
              <Link to="/events" className="neo-btn-outline inline-block">View Events →</Link>
            </div>
          </motion.div>
        </div>
      </PageWrapper>
    )
  }

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">
            Registration Portal
          </p>
          <h1 className="section-title gradient-text">REGISTER FOR THE BBO GAMES</h1>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Fill out the Sacred Registration Scroll below. All fields are important.
            Especially the dal one.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="glass-card p-8 space-y-6"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Your Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="The name your mother shouts when you're in trouble"
              className="input-glass"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Email Address{' '}
              <span className="text-slate-500 text-xs font-normal">(optional, for official BBO correspondence)</span>
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="youremail@baatibhawan.in (not real, don't try)"
              className="input-glass"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Phone Number{' '}
              <span className="text-slate-500 text-xs font-normal">(optional, for urgent dal emergencies)</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="+91 XXXXXXXXXX"
              className="input-glass"
            />
          </div>

          {/* Favorite event */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Preferred Event{' '}
              <span className="text-slate-500 text-xs font-normal">(your main battlefield)</span>
            </label>
            <select
              name="favorite_event"
              value={form.favorite_event}
              onChange={handleChange}
              className="input-glass cursor-pointer"
            >
              <option value="" style={{ background: '#12121A' }}>-- Choose your destiny --</option>
              {EVENTS.map((e) => (
                <option key={e} value={e} style={{ background: '#12121A' }}>{e}</option>
              ))}
            </select>
          </div>

          {/* Dal preference */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Dal Preference{' '}
              <span className="text-slate-500 text-xs font-normal">(this is not optional in spirit)</span>
            </label>
            <select
              name="daal_preference"
              value={form.daal_preference}
              onChange={handleChange}
              className="input-glass cursor-pointer"
            >
              <option value="" style={{ background: '#12121A' }}>-- Select your dal allegiance --</option>
              {DAAL_OPTIONS.map((d) => (
                <option key={d} value={d} style={{ background: '#12121A' }}>{d}</option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              War Cry / Message to Opponents{' '}
              <span className="text-slate-500 text-xs font-normal">(optional but encouraged)</span>
            </label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="e.g. 'Main jeetunga. Mera opponent sirf lunch ke liye aaya hai.' — deliver in Hinglish for maximum impact"
              className="input-glass resize-none"
              rows={4}
            />
          </div>

          {/* Terms */}
          <div
            className="p-4 rounded-xl text-xs text-slate-500 leading-relaxed"
            style={{ background: 'rgba(255,107,0,0.04)', border: '1px solid rgba(255,107,0,0.1)' }}
          >
            📜 By registering, you agree to: (1) abide by all 10 Royal Niyams, (2) accept that Ghee is sacred,
            (3) recognize that burps are Sounds of Appreciation, (4) not cry about the leaderboard (publicly).
            The BBO Committee wishes you well. The opponents wish you mediocrity.
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="neo-btn w-full py-4 text-lg font-bold disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Sealing the Scroll...
              </span>
            ) : (
              '🔥 Register for the BBO Games'
            )}
          </button>
        </motion.form>

        {/* Fun footer note */}
        <p className="text-center text-slate-600 text-xs mt-6">
          This is a real registration for a real (unofficial) Olympics happening in a real flat.
          The glory, however, is absolutely legendary.
        </p>
      </div>
    </PageWrapper>
  )
}
