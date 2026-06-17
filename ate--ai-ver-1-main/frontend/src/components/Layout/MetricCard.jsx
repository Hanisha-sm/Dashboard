/**
 * MetricCard — Animated KPI metric card for Vibrant Turquoise theme.
 * Props:
 *   label      — string label
 *   value      — number to animate to
 *   icon       — Lucide React icon component
 *   accent     — 'yellow' | 'white' | 'red' | 'green' (default 'yellow')
 *   suffix     — string appended to value (e.g. '%')
 *   prefix     — string prepended to value (e.g. '$')
 *   decimals   — decimal places (default 0)
 *   subtitle   — optional small text below label
 */
import { motion } from 'framer-motion'
import useAnimatedCounter from '../../hooks/useAnimatedCounter'

const accentMap = {
  yellow: { text: '#0D94A4',   iconBg: 'rgba(13,148,164,0.10)',  glow: 'rgba(13,148,164,0.08)' },
  white:  { text: '#1e293b',   iconBg: 'rgba(30,41,59,0.08)',    glow: 'rgba(30,41,59,0.05)' },
  red:    { text: '#dc2626',   iconBg: 'rgba(220,38,38,0.10)',   glow: 'rgba(220,38,38,0.06)' },
  green:  { text: '#059669',   iconBg: 'rgba(5,150,105,0.10)',   glow: 'rgba(5,150,105,0.06)' },
  amber:  { text: '#d97706',   iconBg: 'rgba(217,119,6,0.10)',   glow: 'rgba(217,119,6,0.06)' },
}

export default function MetricCard({
  label,
  value = 0,
  icon: Icon,
  accent = 'yellow',
  suffix = '',
  prefix = '',
  decimals = 0,
  subtitle,
}) {
  const count = useAnimatedCounter(value, 1200, decimals)
  const a = accentMap[accent] ?? accentMap.yellow

  return (
    <motion.div
      className="bg-white border border-slate-200 rounded-2xl p-5 shadow-lg relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* Background glow spot */}
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full pointer-events-none"
        style={{ background: `radial-gradient(ellipse, ${a.glow} 0%, transparent 70%)` }}
      />

      <div className="flex items-start justify-between mb-3">
        <span className="text-slate-400 text-xs font-semibold uppercase tracking-widest">{label}</span>
        {Icon && (
          <div className="p-2 rounded-lg" style={{ background: a.iconBg }}>
            <Icon size={16} style={{ color: a.text }} />
          </div>
        )}
      </div>

      <div className="text-3xl font-bold font-mono text-slate-900 mb-1" style={{ color: a.text }}>
        {prefix}{typeof count === 'number' ? (decimals > 0 ? count.toFixed(decimals) : Math.floor(count)) : count}{suffix}
      </div>

      {subtitle && (
        <div className="text-slate-500 text-xs mt-1">{subtitle}</div>
      )}
    </motion.div>
  )
}
