/**
 * ChainAnalysisPage — Scan chain health intelligence dashboard.
 * Shows chain flop distribution, imbalance, risk levels, propagation data.
 */
import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { GitBranch, AlertTriangle, CheckCircle2, Shield, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import useApiData from '../hooks/useApiData'
import { fetchChainHealth, fetchSPFFlops } from '../api/endpoints'

const RISK_COLORS = { high: '#ef4444', medium: '#f59e0b', low: '#10b981', very_low: '#3b82f6' }
const RISK_LABELS = { high: 'High Risk', medium: 'Medium', low: 'Low Risk', very_low: 'Very Low' }

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="px-3 py-2 rounded-xl bg-[#080c1a] border border-white/10 text-[11px]">
      <div className="text-slate-300 font-semibold mb-1">{payload[0]?.payload?.chain_name}</div>
      <div style={{ color: '#4f8ef7' }}>Flops: {payload[0]?.value}</div>
    </div>
  )
}

export default function ChainAnalysisPage() {
  const { data: health, loading: hLoad } = useApiData(useCallback(fetchChainHealth, []))
  const { data: flops,  loading: fLoad } = useApiData(useCallback(fetchSPFFlops, []))

  const chartData = (flops?.flops_per_chain ?? []).map(c => ({
    chain_name: c.chain_name,
    flop_count: c.flop_count,
  }))

  const avg = health?.avg_chain_length ?? 0
  const maxL = health?.max_chain_length ?? 0
  const riskDist = health?.risk_distribution ?? {}

  return (
    <div className="px-6 py-5 space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-xl bg-[#4f8ef7]/12 border border-[#4f8ef7]/25 flex items-center justify-center">
            <GitBranch size={16} className="text-[#4f8ef7]" />
          </div>
          <h1 className="text-[20px] font-bold text-white">Chain Analysis</h1>
        </div>
        <p className="text-[13px] text-white/80">Scan chain health, flop distribution, imbalance analysis, and risk classification.</p>
      </motion.div>

      {/* KPI row */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total Chains',    value: health?.total_chains ?? '—',          color: '#4f8ef7' },
          { label: 'Total Flops',     value: health?.total_flops?.toLocaleString() ?? '—', color: '#8b5cf6' },
          { label: 'Avg. Chain Length', value: avg.toLocaleString(),               color: '#0891b2' },
          { label: 'Chain Imbalance', value: health ? `${health.chain_imbalance_pct}%` : '—',
            color: (health?.chain_imbalance_pct ?? 0) > 10 ? '#f59e0b' : '#10b981' },
        ].map((s, i) => (
          <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="card-premium p-4">
            <div className="text-[11px] text-slate-500 mb-1">{s.label}</div>
            <div className="text-[22px] font-bold" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Flop distribution bar chart */}
        <motion.div initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="card-premium p-5">
          <h3 className="text-[13px] font-semibold text-slate-900 mb-4">Flop Count per Chain</h3>
          {fLoad ? (
            <div className="h-48 shimmer rounded-xl" />
          ) : chartData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-slate-500 text-[12px]">No data available</div>
          ) : (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={chartData} margin={{ left: 4, right: 4 }}>
                <XAxis dataKey="chain_name" tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                <Bar dataKey="flop_count" radius={[4, 4, 0, 0]} barSize={36}>
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={i === 0 ? '#4f8ef7' : i === 1 ? '#8b5cf6' : '#0891b2'} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
          {avg > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-[11px] text-slate-500">
              <TrendingUp size={12} className="text-[#4f8ef7]" />
              Average chain length: <span className="text-slate-900 font-semibold">{avg.toLocaleString()} flops</span>
            </div>
          )}
        </motion.div>

        {/* Risk distribution */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }} className="card-premium p-5">
          <h3 className="text-[13px] font-semibold text-slate-900 mb-4">Risk Distribution</h3>
          <div className="space-y-3">
            {Object.entries(RISK_LABELS).map(([key, label]) => {
              const count = riskDist[key] ?? 0
              const total = Object.values(riskDist).reduce((a, b) => a + b, 0) || 1
              const pct = (count / total * 100).toFixed(0)
              const color = RISK_COLORS[key]
              return (
                <div key={key}>
                  <div className="flex justify-between text-[11px] mb-1.5">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-sm" style={{ background: color }} />
                      <span className="text-slate-600">{label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold" style={{ color }}>{count}</span>
                      <span className="text-slate-500">chains</span>
                      <span className="text-slate-500 w-8 text-right">{pct}%</span>
                    </div>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: color }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>

      {/* Per-chain detail table */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="card-premium p-5">
        <h3 className="text-[13px] font-semibold text-slate-900 mb-4">Per-Chain Detail</h3>
        {hLoad ? (
          <div className="space-y-2">{[...Array(3)].map((_, i) => <div key={i} className="h-12 shimmer rounded-xl" />)}</div>
        ) : (
          <div className="space-y-2">
            {(health?.chain_details ?? []).map((c, i) => {
              const color = RISK_COLORS[c.risk] ?? '#64748b'
              const RiskIcon = c.risk === 'high' ? AlertTriangle : c.risk === 'medium' ? Shield : CheckCircle2
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.05 }}
                  className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:bg-slate-100 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}14` }}>
                    <GitBranch size={14} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13px] font-semibold text-slate-900 font-mono">{c.chain}</div>
                    <div className="text-[11px] text-slate-600">{c.flop_count.toLocaleString()} flip-flops · {c.deviation_pct}% deviation from avg</div>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                    <RiskIcon size={11} style={{ color }} />
                    <span className="text-[10px] font-semibold capitalize" style={{ color }}>{RISK_LABELS[c.risk]}</span>
                  </div>
                  {c.has_failure && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ef4444]/12 text-[#ef4444] border border-[#ef4444]/25">
                      Has Failures
                    </span>
                  )}
                </motion.div>
              )
            })}
          </div>
        )}
      </motion.div>
    </div>
  )
}
