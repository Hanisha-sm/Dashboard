/**
 * AlgorithmAdvisor — AI-powered algorithm recommendation engine.
 * Explains WHY a specific algorithm is recommended based on detected patterns.
 */
import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { Cpu, CheckCircle2, BarChart3, ArrowRight, Zap, TrendingUp } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts'
import useApiData from '../hooks/useApiData'
import { fetchAlgorithmRecommendation } from '../api/endpoints'

const ALG_COLORS = {
  'GA + RL Hybrid':     '#10b981',
  'LSTM':               '#8b5cf6',
  'XGBoost':            '#f59e0b',
  'Isolation Forest':   '#4f8ef7',
  'Genetic Algorithm':  '#0891b2',
  'Reinforcement Learning': '#ec4899',
}

function AlternativeCard({ alg, recommended = false, delay }) {
  const color = ALG_COLORS[alg.name] ?? '#64748b'
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="p-4 rounded-xl border transition-all hover:border-slate-300"
      style={{
        background: recommended ? `${color}08` : '#ffffff',
        borderColor: recommended ? `${color}30` : '#e2e8f0',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[14px] font-bold text-slate-900">{alg.name}</span>
        {recommended && (
          <span className="text-[9px] px-2 py-0.5 rounded-full font-bold" style={{ background: `${color}18`, color, border: `1px solid ${color}30` }}>
            RECOMMENDED
          </span>
        )}
      </div>
      <div className="text-[11px] text-slate-600 mb-3">{alg.use_case}</div>
      <div className="space-y-2">
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-slate-600">Efficiency</span>
            <span className="font-bold" style={{ color }}>{alg.efficiency}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${alg.efficiency}%` }}
              transition={{ delay: delay + 0.2, duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full"
              style={{ background: color }}
            />
          </div>
        </div>
        <div>
          <div className="flex justify-between text-[10px] mb-1">
            <span className="text-slate-600">Confidence</span>
            <span className="font-bold text-slate-700">{alg.confidence ?? alg.efficiency - 2}%</span>
          </div>
          <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${alg.confidence ?? alg.efficiency - 2}%` }}
              transition={{ delay: delay + 0.3, duration: 0.8, ease: 'easeOut' }}
              className="h-full rounded-full bg-slate-300"
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="px-3 py-2 rounded-lg bg-white border border-slate-200 text-[11px]">
      <div className="text-slate-900 font-semibold">{payload[0]?.payload?.name}</div>
      <div className="text-[#10b981] mt-0.5">Efficiency: {payload[0]?.value}%</div>
    </div>
  )
}

export default function AlgorithmAdvisor() {
  const { data: algo, loading } = useApiData(useCallback(fetchAlgorithmRecommendation, []))

  const recColor = ALG_COLORS[algo?.algorithm] ?? '#10b981'

  const chartData = [
    { name: 'GA + RL Hybrid', efficiency: 93.4 },
    { name: 'RL',             efficiency: 92.1 },
    { name: 'XGBoost',        efficiency: 91.2 },
    { name: 'LSTM',           efficiency: 90.8 },
    { name: 'Genetic Alg.',   efficiency: 88.5 },
    { name: 'Isolation F.',   efficiency: 87.3 },
  ]

  return (
    <div className="px-6 py-5 space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-xl bg-[#4f8ef7]/12 border border-[#4f8ef7]/25 flex items-center justify-center">
            <Cpu size={16} className="text-[#4f8ef7]" />
          </div>
          <h1 className="text-[20px] font-bold text-white">Algorithm Advisor</h1>
        </div>
        <p className="text-[13px] text-white/80">
          AI selects the best optimization algorithm based on your scan chain topology, anomaly patterns, and fault distribution.
        </p>
      </motion.div>

      {/* Top: Recommended algorithm + Reasons */}
      <div className="grid grid-cols-5 gap-4">
        {/* Recommendation card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="col-span-2 card-premium p-5"
        >
          <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-3">Recommended Algorithm</div>

          <div className="p-4 rounded-2xl mb-4" style={{ background: `${recColor}09`, border: `1px solid ${recColor}25` }}>
            <div className="flex items-start justify-between mb-2">
              <span className="text-[22px] font-bold" style={{ color: recColor }}>
                {loading ? '…' : (algo?.algorithm ?? 'GA + RL Hybrid')}
              </span>
              <span className="text-[9px] px-2 py-1 rounded-full font-bold mt-1" style={{ background: `${recColor}18`, color: recColor, border: `1px solid ${recColor}30` }}>
                SELECTED
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="p-2.5 rounded-xl bg-slate-100">
                <div className="text-[10px] text-slate-600">Efficiency</div>
                <div className="text-[20px] font-bold" style={{ color: recColor }}>{algo?.efficiency ?? 93.4}%</div>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-100">
                <div className="text-[10px] text-slate-600">Confidence</div>
                <div className="text-[20px] font-bold text-slate-900">{algo?.confidence ?? 93.4}%</div>
              </div>
            </div>
          </div>

          {/* Pattern context */}
          <div className="space-y-2">
            <div className="text-[11px] text-slate-600 font-medium mb-1.5">Detected Pattern Context</div>
            {[
              { label: 'Chain Imbalance', value: `${algo?.chain_imbalance_pct ?? 0}%`, color: algo?.chain_imbalance_pct > 10 ? '#f59e0b' : '#10b981' },
              { label: 'Anomaly Rate',    value: `${algo?.anomaly_rate_pct ?? 2.0}%`,   color: '#4f8ef7' },
            ].map(m => (
              <div key={m.label} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-100 border border-slate-200">
                <span className="text-[11px] text-slate-600">{m.label}</span>
                <span className="text-[13px] font-bold" style={{ color: m.color }}>{m.value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Why section */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-3 card-premium p-5"
        >
          <h3 className="text-[14px] font-semibold text-slate-900 mb-4">Why this algorithm was selected</h3>
          <div className="space-y-3 mb-5">
            {(algo?.reasons ?? [
              'High fault propagation probability detected',
              'Chain imbalance pattern observed',
              'Best trade-off between coverage and test time',
              'Historical performance success rate: 93.4%',
            ]).map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + i * 0.07 }}
                className="flex items-start gap-3 p-3 rounded-xl bg-slate-100 border border-slate-200"
              >
                <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5" style={{ background: `${recColor}20` }}>
                  <CheckCircle2 size={12} style={{ color: recColor }} />
                </div>
                <span className="text-[12px] text-slate-700 leading-relaxed">{r}</span>
              </motion.div>
            ))}
          </div>

          {/* Algorithm comparison bar chart */}
          <div>
            <h4 className="text-[12px] text-slate-600 mb-3 font-medium">Algorithm Efficiency Comparison</h4>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={chartData} layout="vertical" margin={{ left: 8, right: 30 }}>
                <XAxis type="number" domain={[80, 100]} tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="name" width={90} tick={{ fontSize: 10, fill: '#64748b' }} tickLine={false} axisLine={false} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                <Bar dataKey="efficiency" radius={[0, 4, 4, 0]} barSize={10}>
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.name === (algo?.algorithm ?? 'GA + RL Hybrid')
                        ? recColor
                        : 'rgba(0,0,0,0.1)'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* All alternatives grid */}
      <div>
        <h3 className="text-[13px] font-semibold text-slate-900 mb-3">All Available Algorithms</h3>
        <div className="grid grid-cols-3 gap-3">
          {/* Recommended first */}
          {algo && (
            <AlternativeCard
              key="rec"
              alg={{ name: algo.algorithm, efficiency: algo.efficiency, confidence: algo.confidence, use_case: 'Recommended for current profile' }}
              recommended
              delay={0.3}
            />
          )}
          {(algo?.alternatives ?? []).map((a, i) => (
            <AlternativeCard key={a.name} alg={a} delay={0.35 + i * 0.06} />
          ))}
        </div>
      </div>
    </div>
  )
}
