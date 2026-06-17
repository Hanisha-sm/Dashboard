/**
 * OptimizedRecommendation — AI-Enhanced test optimization recommendations page.
 * Shows priority score bar chart, top-5 highlights, mode donut, and full table.
 */
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Star, BarChart2, TrendingUp, Zap } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend
} from 'recharts'
import PageHeader from '../components/Layout/PageHeader'
import MetricCard from '../components/Layout/MetricCard'
import GlassCard from '../components/Layout/GlassCard'
import DataTable from '../components/Layout/DataTable'
import { CardSkeleton } from '../components/Layout/LoadingSkeleton'
import useApiData from '../hooks/useApiData'
import { fetchFinalRecommendations } from '../api/endpoints'

const LOCATION_COLORS = ['#00f5ff', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#ef4444']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(245,158,11,0.2)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1 truncate max-w-[200px]">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color ?? '#f59e0b' }} className="font-mono font-bold">
          Score: {typeof p.value === 'number' ? p.value.toFixed(4) : p.value}
        </p>
      ))}
    </div>
  )
}

const PIE_COLORS = ['#00f5ff', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444']

function priorityColor(score, max) {
  const ratio = max > 0 ? score / max : 0
  if (ratio > 0.7) return '#ef4444'
  if (ratio > 0.4) return '#f59e0b'
  return '#3b82f6'
}

export default function OptimizedRecommendation() {
  const { data: recData, loading } = useApiData(fetchFinalRecommendations)

  const rows      = recData?.data          ?? []
  const modePie   = recData?.mode_breakdown ?? []

  const maxScore = useMemo(() => Math.max(...rows.map(r => r.ai_enhanced_priority_score ?? 0), 0), [rows])

  // Top 5 highest-priority recommendations
  const top5 = useMemo(() => {
    return [...rows]
      .sort((a, b) => (b.ai_enhanced_priority_score ?? 0) - (a.ai_enhanced_priority_score ?? 0))
      .slice(0, 5)
  }, [rows])

  // Average priority score
  const avgScore = useMemo(() => rows.length > 0
    ? rows.reduce((s, r) => s + (r.ai_enhanced_priority_score ?? 0), 0) / rows.length
    : 0, [rows])

  // Location-colored bar data
  const locationIndex = useMemo(() => {
    const locs = [...new Set(rows.map(r => r.estimated_location ?? 'unknown'))]
    const map = {}
    locs.forEach((l, i) => { map[l] = LOCATION_COLORS[i % LOCATION_COLORS.length] })
    return map
  }, [rows])

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI-Enhanced Test Recommendations"
        subtitle="Final optimized test pattern recommendations with AI priority scoring"
        icon={Star}
        accent="violet"
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Recommendations"  value={rows.length}                  icon={Star}       accent="amber"  />
        <MetricCard label="Avg Priority Score" value={avgScore}                   icon={TrendingUp} accent="violet" decimals={4} />
        <MetricCard label="Top Score"        value={maxScore}                      icon={Zap}        accent="cyan"   decimals={4} />
        <MetricCard label="Learning Modes"   value={modePie.length}               icon={BarChart2}  accent="blue"   />
      </div>

      {/* Top 5 highlights */}
      {top5.length > 0 && (
        <GlassCard glow="amber" padding>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={15} className="text-[#f59e0b]" />
            <span className="text-sm font-semibold text-slate-200">Top 5 Critical Patterns</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">HIGHEST PRIORITY</span>
          </div>
          <div className="space-y-2">
            {top5.map((r, i) => {
              const barPct = maxScore > 0 ? (r.ai_enhanced_priority_score / maxScore) * 100 : 0
              const color  = priorityColor(r.ai_enhanced_priority_score, maxScore)
              return (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 p-3 rounded-lg bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)]"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                >
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 font-mono"
                    style={{ background: `${color}15`, color, border: `1px solid ${color}40` }}
                  >
                    #{i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-slate-200 font-mono truncate">{r.pattern_label}</span>
                      <span className="text-xs font-mono font-bold flex-shrink-0 ml-3" style={{ color }}>
                        {(r.ai_enhanced_priority_score ?? 0).toFixed(4)}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[rgba(255,255,255,0.05)] overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${barPct}%` }}
                        transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                      />
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">{r.estimated_location} · {r.recommendation_mode}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </GlassCard>
      )}

      {/* Priority score bar + mode donut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard glow="amber" padding className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#f59e0b]" />
            <span className="text-sm font-semibold text-slate-200">AI-Enhanced Priority Score by Pattern</span>
          </div>
          {loading ? <CardSkeleton /> : rows.length > 0 ? (
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={rows} margin={{ top: 4, right: 16, left: -10, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="pattern_label" tick={{ fill: '#64748b', fontSize: 9 }} angle={-45} textAnchor="end" />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="ai_enhanced_priority_score" radius={[4, 4, 0, 0]}>
                  {rows.map((r, i) => (
                    <Cell
                      key={i}
                      fill={locationIndex[r.estimated_location ?? 'unknown'] ?? '#3b82f6'}
                      fillOpacity={0.8}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No recommendation data</div>}
        </GlassCard>

        {/* Mode donut */}
        <GlassCard glow="violet" padding>
          <div className="flex items-center gap-2 mb-4">
            <Star size={15} className="text-[#8b5cf6]" />
            <span className="text-sm font-semibold text-slate-200">Recommendation Mode</span>
          </div>
          {modePie.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={modePie} dataKey="count" nameKey="mode"
                  cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4}
                >
                  {modePie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => active && payload?.length ? (
                    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(139,92,246,0.2)] rounded px-3 py-1.5 text-xs">
                      <p className="text-slate-300">{payload[0].name}</p>
                      <p className="text-[#8b5cf6] font-mono font-bold">{payload[0].value}</p>
                    </div>
                  ) : null}
                />
                <Legend formatter={v => <span className="text-xs text-slate-400">{v}</span>} iconSize={8} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-48 flex items-center justify-center text-slate-600 text-sm">No mode data</div>
          )}
        </GlassCard>
      </div>

      {/* AI interpretation banner */}
      <GlassCard glow="cyan" padding>
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.15)] flex-shrink-0">
            <TrendingUp size={16} className="text-[#00f5ff]" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-200 mb-1">AI Scoring Interpretation</p>
            <p className="text-xs text-slate-400 leading-relaxed">
              The final priority score combines <span className="text-[#00f5ff]">current failure evidence</span>,&nbsp;
              <span className="text-[#8b5cf6]">privacy-safe historical learning</span>, and&nbsp;
              <span className="text-[#f59e0b]">AI anomaly scoring</span> from parsed STIL vectors.
              Higher scores indicate patterns with greater risk of escaping into production.
              Focus optimization effort on the top-ranked patterns first.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Full table */}
      <GlassCard glow="amber" padding>
        <div className="flex items-center gap-2 mb-4">
          <Star size={15} className="text-[#f59e0b]" />
          <span className="text-sm font-semibold text-slate-200">Final Recommendation Summary</span>
          <span className="ml-auto text-[10px] text-slate-500 font-mono">{rows.length} rows</span>
        </div>
        {loading ? <CardSkeleton /> : <DataTable data={rows} pageSize={20} compact />}
      </GlassCard>
    </div>
  )
}
