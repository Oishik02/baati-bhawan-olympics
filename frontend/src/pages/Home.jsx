import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import PageWrapper from '../components/PageWrapper'

const FLAME_COLORS = ['#FF6B00', '#FFB300', '#DC2626', '#FF9933', '#FFD700']

function FlameParticle({ style }) {
  return <div className="flame-particle" style={style} />
}

function StatCard({ icon, value, label, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay, duration: 0.5, type: 'spring', bounce: 0.3 }}
      className="glass-card p-6 text-center"
    >
      <div className="text-4xl mb-3">{icon}</div>
      <div className="font-display text-4xl gradient-text-gold mb-1">
        {inView ? <CountUp end={value} duration={2} /> : 0}
        {label === 'litres of Ghee (approx)' ? '+' : ''}
      </div>
      <div className="text-slate-400 text-sm font-rajdhani tracking-wider">{label}</div>
    </motion.div>
  )
}

function FeatureCard({ icon, title, desc, to, delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5 }}
    >
      <Link to={to} className="neo-card p-6 flex flex-col gap-4 h-full block group">
        <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{icon}</div>
        <h3 className="font-display text-2xl text-[#FF9933] tracking-wide">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed flex-1">{desc}</p>
        <div className="text-[#FF6B00] text-sm font-semibold group-hover:gap-3 flex items-center gap-2 transition-all">
          Enter the Arena <span>→</span>
        </div>
      </Link>
    </motion.div>
  )
}

export default function Home() {
  const heroRef = useRef(null)
  const [flames, setFlames] = useState([])
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  useEffect(() => {
    const generated = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      width: `${2 + Math.random() * 4}px`,
      height: `${2 + Math.random() * 4}px`,
      background: FLAME_COLORS[Math.floor(Math.random() * FLAME_COLORS.length)],
      animationDuration: `${3 + Math.random() * 6}s`,
      animationDelay: `${Math.random() * 4}s`,
      opacity: 0.4 + Math.random() * 0.5,
    }))
    setFlames(generated)
  }, [])

  return (
    <PageWrapper className="pt-0">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden hero-bg">
        {/* Flame particles */}
        <div className="flame-container">
          {flames.map((f) => (
            <FlameParticle key={f.id} style={f} />
          ))}
        </div>

        {/* Radial glow blob */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.08) 0%, transparent 70%)' }}
        />

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="relative z-10 text-center px-4 max-w-5xl mx-auto"
        >
          {/* Pre-title badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full text-sm font-semibold"
            style={{
              background: 'rgba(255,107,0,0.1)',
              border: '1px solid rgba(255,107,0,0.3)',
              color: '#FF9933',
            }}
          >
            <span className="animate-pulse">🔥</span>
            The Most Prestigious Event Rajasthan Never Officially Hosted
            <span className="animate-pulse">🔥</span>
          </motion.div>

          {/* Main title */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
            className="font-display text-[clamp(3.5rem,12vw,9rem)] leading-none tracking-wider mb-2"
          >
            <span className="block gradient-text glow-saffron">BAATI</span>
            <span className="block text-white" style={{ textShadow: '0 0 60px rgba(255,179,0,0.2)' }}>BHAWAN</span>
            <span className="block gradient-text-gold glow-gold">OLYMPICS</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="text-slate-300 text-lg md:text-2xl font-rajdhani font-light tracking-wider mt-4 mb-2"
          >
            Where Glory Meets Ghee. Citius. Altius. Zyada Khana.
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="text-slate-500 text-sm md:text-base mb-10 max-w-xl mx-auto"
          >
            10 athletes. 10 events. Infinite drama. Guaranteed burps of appreciation.
            <br />
            <em>Mata ji would be proud. Probably.</em>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/players" className="neo-btn text-base px-8 py-4 font-bold tracking-wide">
              Meet the Athletes 🏅
            </Link>
            <Link to="/register" className="neo-btn-outline text-base px-8 py-4 font-bold tracking-wide">
              Register for BBO 📋
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-slate-500 text-xs font-rajdhani tracking-widest">SCROLL DOWN</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-[#FF6B00] to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────── */}
      <section className="py-16 max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard icon="🏃" value={10} label="Elite Athletes" delay={0} />
          <StatCard icon="🎮" value={10} label="Epic Events" delay={0.1} />
          <StatCard icon="🏠" value={1} label="Legendary Flat" delay={0.2} />
          <StatCard icon="🫙" value={47} label="litres of Ghee (approx)" delay={0.3} />
        </div>
      </section>

      {/* ── FEATURES GRID ────────────────────────────────────── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">Explore The Games</p>
          <h2 className="section-title text-white">
            THE <span className="gradient-text">ARENA</span> AWAITS
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm">
            From the sacred ping-pong table to the chlorinated glory of the pool — every venue is a battlefield.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon="👤"
            title="The Athletes"
            desc="10 warriors from across Rajasthan, united by one flat, one dream, and an unhealthy amount of dal baati. Click to learn who is favored to win and who is favored to eat the most."
            to="/players"
            delay={0}
          />
          <FeatureCard
            icon="🏟️"
            title="The Arena"
            desc="Table Tennis. Badminton. Chess. Go-Karting. Running. Swimming. Six sports. Ten competitors. Zero chill. This is what the Olympics would look like if Rajasthan ran it."
            to="/events"
            delay={0.1}
          />
          <FeatureCard
            icon="🏆"
            title="Leaderboard"
            desc="Live standings. Real-time points. Who's winning? Who's crying? The table tells all. Updated after each event, so the loser knows exactly how badly they lost."
            to="/leaderboard"
            delay={0.2}
          />
          <FeatureCard
            icon="📜"
            title="Royal Decree"
            desc="The sacred Niyams of Baati Bhawan. Rules written in Hinglish, enforced with chai. Ignorance of the law is not an excuse — especially Rule 2 about the burp."
            to="/rules"
            delay={0.3}
          />
          <FeatureCard
            icon="📅"
            title="The Schedule"
            desc="When does the chaos begin? Consult the Royal Timeline for event dates, venues, and how much time you have left to train. (Not enough. It's never enough.)"
            to="/timeline"
            delay={0.4}
          />
          <FeatureCard
            icon="📋"
            title="Register"
            desc="Think you have what it takes? Fill out the sacred registration scroll. Required fields: name, spirit, and confirmation that you accept the Ghee as your personal oil."
            to="/register"
            delay={0.5}
          />
        </div>
      </section>

      {/* ── MOTTO BANNER ─────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(255,107,0,0.08) 0%, rgba(255,179,0,0.05) 50%, rgba(220,38,38,0.06) 100%)' }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-6xl mb-6 animate-float">🔥</div>
            <h2 className="font-display text-5xl md:text-7xl gradient-text mb-6 tracking-wide">
              "SWEAT. COMPETE.<br />BURP WITH PRIDE."
            </h2>
            <p className="text-slate-400 text-lg font-rajdhani mb-8">
              Official Motto of Baati Bhawan Olympics, Established 2025
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Team Baati Bhawan',
                'Citius Altius Zyada Khana',
                'May The Ghee Be With You',
                'No Excuses, Only Dal',
              ].map((tag) => (
                <span key={tag} className="tag text-sm px-4 py-2">{tag}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── QUICK RULES TEASER ───────────────────────────────── */}
      <section className="py-16 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="section-title text-white">
            THE <span className="gradient-text">ROYAL DECREE</span>
          </h2>
          <p className="text-slate-400 text-sm">A preview of the sacred Niyams. Ignorance is not innocence.</p>
        </div>
        <div className="space-y-4">
          {[
            { num: '01', rule: 'Disrespecting Ghee is a crime punishable by immediate disqualification.' },
            { num: '02', rule: "Calling a Burp anything other than a 'Sound of Appreciation' is strictly forbidden." },
            { num: '03', rule: "Leftover food is automatically 'Royal Breakfast' for the next morning." },
          ].map(({ num, rule }, i) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-5 flex items-start gap-5"
            >
              <span className="font-display text-3xl text-[rgba(255,107,0,0.3)] flex-shrink-0">{num}</span>
              <p className="text-slate-300 font-rajdhani text-lg leading-snug">{rule}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/rules" className="neo-btn-outline inline-block">
            Read All 10 Sacred Niyams →
          </Link>
        </div>
      </section>

      {/* ── CTA FOOTER BANNER ────────────────────────────────── */}
      <section className="py-20 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="neo-card p-10 md:p-16"
        >
          <div className="text-6xl mb-4">🏅</div>
          <h2 className="font-display text-4xl md:text-6xl text-white mb-4 tracking-wide">
            THINK YOU HAVE WHAT IT TAKES?
          </h2>
          <p className="text-slate-400 mb-8 font-rajdhani text-lg">
            Register for the BBO Games. Warning: side effects include sore muscles, bruised ego, and an uncontrollable craving for dal baati.
          </p>
          <Link to="/register" className="neo-btn text-lg px-10 py-4 inline-block">
            Register for the BBO Games 🔥
          </Link>
        </motion.div>
      </section>
    </PageWrapper>
  )
}
