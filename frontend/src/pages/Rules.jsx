import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { getRules } from '../api'
import PageWrapper from '../components/PageWrapper'
import LoadingSpinner from '../components/LoadingSpinner'

const RULE_EMOJIS = ['🫙', '🍽️', '🌅', '💬', '🏆', '☕', '♟️', '✊', '🏊', '🪙']

function RuleCard({ rule, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.05 * index, duration: 0.6 }}
      className="glass-card p-6 cursor-pointer hover:translate-y-[-2px] transition-all duration-300"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-start gap-5">
        {/* Number */}
        <div
          className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-display text-2xl border-2 border-[rgba(255,107,0,0.2)]"
          style={{ background: 'rgba(255,107,0,0.08)', color: '#FF9933' }}
        >
          {String(rule.rule_number).padStart(2, '0')}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">{RULE_EMOJIS[(rule.rule_number - 1) % RULE_EMOJIS.length]}</span>
              <span className="text-[#FF9933] text-xs font-rajdhani tracking-widest uppercase">
                Niyam {rule.rule_number}
              </span>
            </div>
            <span className="text-slate-600 text-xs flex-shrink-0 mt-1">
              {expanded ? '▲ Less' : '▼ More'}
            </span>
          </div>

          <h3 className="font-rajdhani font-bold text-lg text-slate-100 leading-snug mb-3">
            {rule.title}
          </h3>

          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              {rule.description && (
                <p className="text-slate-400 text-sm leading-relaxed mb-3">{rule.description}</p>
              )}
              {rule.penalty && (
                <div
                  className="flex items-start gap-2 p-3 rounded-lg text-sm"
                  style={{ background: 'rgba(220,38,38,0.08)', border: '1px solid rgba(220,38,38,0.2)' }}
                >
                  <span>⚠️</span>
                  <div>
                    <span className="font-bold text-[#EF4444]">Penalty: </span>
                    <span className="text-slate-400">{rule.penalty}</span>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function Rules() {
  const [rules, setRules] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRules()
      .then((res) => setRules(res.data))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-[#FF9933] font-rajdhani tracking-widest text-sm uppercase mb-2">Aadaraṇīya Niyam</p>
          <h1 className="section-title gradient-text">THE ROYAL DECREE</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
            These are the sacred laws of Baati Bhawan. Written in the ancient tradition of
            <em> "someone had to say it"</em>. Enforced with the full authority of peer pressure
            and disappointed chai faces. Tap a rule to reveal its full wisdom.
          </p>

          {/* Scroll / Seal decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-full border"
            style={{
              background: 'rgba(255,107,0,0.05)',
              borderColor: 'rgba(255,107,0,0.2)',
            }}
          >
            <span className="text-2xl">📜</span>
            <span className="text-[#FF9933] font-rajdhani text-sm font-bold tracking-wider">
              OFFICIAL NIYAMS OF BAATI BHAWAN OLYMPICS
            </span>
            <span className="text-2xl">📜</span>
          </motion.div>
        </div>

        {loading && <LoadingSpinner text="Unrolling the sacred scroll..." />}

        {!loading && (
          <div className="space-y-4">
            {rules.map((rule, i) => (
              <RuleCard key={rule.id} rule={rule} index={i} />
            ))}
          </div>
        )}

        {/* Disclaimer */}
        {!loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-12 p-6 rounded-xl text-center text-sm text-slate-500 border border-[rgba(255,107,0,0.08)]"
            style={{ background: 'rgba(255,107,0,0.03)' }}
          >
            <p className="mb-2 text-lg">⚖️</p>
            <p>
              These Niyams were ratified by the BBO Committee (three people in a flat, after dinner, slightly full).
              They are legally binding within the premises of Baati Bhawan and the surrounding 100 meters.
              Violations will be prosecuted with chai-based penalties.
              <br />
              <strong className="text-[rgba(255,107,0,0.5)]">By existing in Baati Bhawan, you have already agreed to all of the above.</strong>
            </p>
          </motion.div>
        )}
      </div>
    </PageWrapper>
  )
}
