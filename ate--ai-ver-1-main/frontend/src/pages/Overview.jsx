/**
 * Overview — Main dashboard page.
 * Layout matches the enterprise ATE AI reference design:
 *   Greeting → 6 KPI cards → Wafer | Prediction | Algorithm → Chain | Cost | Insights → Quick Actions
 */
import { useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Link2, AlertTriangle, ShieldCheck, DollarSign, Clock, Brain,
  ChevronRight, Upload, Play, FileBarChart, TrendingDown, TrendingUp,
  ArrowRight, CheckCircle2, Info, Zap, Activity, BarChart3, Settings2
} from 'lucide-react'
import useApiData from '../hooks/useApiData'
import {
  fetchIntelligenceOverview, fetchChainPrediction,
  fetchAlgorithmRecommendation, fetchBusinessImpact, fetchChainHealth
} from '../api/endpoints'

// ─── Wafer Heat Map ──────────────────────────────────────────────────────────
function WaferHeatMap({ size = 230 }) {
  const COLS = 14, ROWS = 14
  const CX = size / 2, CY = size / 2
  const R = size / 2 - 6
  const DW = (size - 12) / COLS, DH = (size - 12) / ROWS

  function dieColor(row, col) {
    const x = (col + 0.5) / COLS - 0.5
    const y = (row + 0.5) / ROWS - 0.5
    const d = Math.sqrt(x * x + y * y) / 0.5
    if (d < 0.12) return '#dc2626'
    if (d < 0.24) return '#ea580c'
    if (d < 0.38) return '#d97706'
    if (d < 0.52) return '#ca8a04'
    if (d < 0.66) return '#16a34a'
    if (d < 0.80) return '#0891b2'
    return '#3b82f6'
  }

  const dies = []
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cx = c * DW + DW / 2 + 6
      const cy = r * DH + DH / 2 + 6
      if ((cx - CX) ** 2 + (cy - CY) ** 2 <= R ** 2) {
        dies.push({ cx, cy, r, c })
      }
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <clipPath id="wclip"><circle cx={CX} cy={CY} r={R} /></clipPath>
        <radialGradient id="waferGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(79,142,247,0.08)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle cx={CX} cy={CY} r={R} fill="rgba(5,8,16,0.6)" />
      {dies.map((die, i) => (
        <rect
          key={i}
          x={die.cx - DW / 2 + 1} y={die.cy - DH / 2 + 1}
          width={DW - 2} height={DH - 2}
          rx={1}
          fill={dieColor(die.r, die.c)}
          fillOpacity={0.88}
          clipPath="url(#wclip)"
          className="cursor-pointer hover:opacity-100 transition-opacity"
        />
      ))}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke="rgba(79,142,247,0.25)" strokeWidth={1.5} />
      <circle cx={CX} cy={CY} r={R - 2} fill="url(#waferGlow)" />
    </svg>
  )
}

// ─── KPI Card ────────────────────────────────────────────────────────────────
function KpiCard({ icon: Icon, color, label, value, sub, subColor = '#10b981', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="card-premium p-4 hover:border-white/10 transition-all cursor-default"
    >
      <div className="flex items-start justify-between mb-3">
        <span className="text-[11px] text-slate-500 font-medium uppercase tracking-wider leading-tight">{label}</span>
        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
          <Icon size={14} style={{ color }} />
        </div>
      </div>
      <div className="text-2xl font-bold tracking-tight" style={{ color }}>{value}</div>
      {sub && (
        <div className="text-[11px] mt-1.5 font-medium" style={{ color: subColor }}>{sub}</div>
      )}
    </motion.div>
  )
}

// ─── Section Card ────────────────────────────────────────────────────────────
function SectionCard({ title, icon: Icon, iconColor = '#4f8ef7', badge, children, footer, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.35 }}
      className="card-premium p-5 flex flex-col gap-0"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="text-[14px] font-semibold text-slate-900">{title}</span>
          <Info size={12} className="text-slate-400 cursor-pointer hover:text-slate-500" />
        </div>
        {badge && (
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
            {badge}
          </span>
        )}
      </div>
      <div className="flex-1">{children}</div>
      {footer && (
        <div className="mt-4 pt-3 border-t border-slate-100">{footer}</div>
      )}
    </motion.div>
  )
}

// ─── Chain Prediction Flow ────────────────────────────────────────────────────
function ChainPredictionFlow({ data }) {
  if (!data) return <div className="h-32 shimmer rounded-xl" />
  return (
    <div className="flex items-start gap-3">
      {/* Current chain */}
      <div className="flex flex-col items-center gap-1.5 shrink-0">
        <span className="text-[9px] text-slate-500 uppercase tracking-widest">Current Chain</span>
        <div className="rounded-xl bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 p-3 text-center w-[82px]">
          <div className="text-base font-bold text-[#4f8ef7] font-mono leading-tight truncate">{data.current_chain}</div>
          <div className="text-[9px] text-slate-500 mt-1">Failures</div>
          <div className="text-xl font-bold text-slate-900">{data.current_failures}</div>
        </div>
      </div>

      {/* Flow connector */}
      <div className="flex flex-col items-center pt-7 shrink-0">
        <div className="flex items-center gap-1">
          <div className="w-4 h-px bg-gradient-to-r from-[#4f8ef7]/50 to-[#8b5cf6]/50" />
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-9 h-9 rounded-full bg-[#8b5cf6]/12 border border-[#8b5cf6]/25 flex items-center justify-center"
          >
            <Brain size={15} className="text-[#8b5cf6]" />
          </motion.div>
          <div className="w-4 h-px bg-gradient-to-r from-[#8b5cf6]/50 to-[#0891b2]/50" />
        </div>
        <span className="text-[8px] text-slate-500 font-mono tracking-widest mt-1">AI ENGINE</span>
      </div>

      {/* Predicted chains */}
      <div className="flex-1 min-w-0">
        <span className="text-[9px] text-slate-500 uppercase tracking-widest">Top 5 Predicted Next Chains</span>
        <div className="mt-2 space-y-2">
          {data.predicted_chains.slice(0, 5).map((chain, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="text-[11px] text-slate-600 font-mono w-[72px] shrink-0 truncate">{chain.chain}</span>
              <div className="flex-1 h-1 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${chain.probability}%` }}
                  transition={{ delay: i * 0.08 + 0.3, duration: 0.6, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{
                    background: chain.probability >= 80
                      ? 'linear-gradient(90deg, #3b82f6, #8b5cf6)'
                      : chain.probability >= 60
                        ? 'linear-gradient(90deg, #0891b2, #3b82f6)'
                        : 'linear-gradient(90deg, #334155, #475569)',
                  }}
                />
              </div>
              <span className="text-[11px] font-mono text-slate-700 w-10 text-right shrink-0">{chain.probability}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Risk Distribution Bar ────────────────────────────────────────────────────
function RiskBar({ distribution }) {
  if (!distribution) return null
  const { high = 0, medium = 0, low = 0, very_low = 0 } = distribution
  const total = high + medium + low + very_low || 1
  const segs = [
    { label: 'High Risk', count: high,     color: '#ef4444', pct: high / total * 100 },
    { label: 'Medium',    count: medium,   color: '#f59e0b', pct: medium / total * 100 },
    { label: 'Low',       count: low,      color: '#22c55e', pct: low / total * 100 },
    { label: 'Very Low',  count: very_low, color: '#3b82f6', pct: very_low / total * 100 },
  ]
  return (
    <div>
      <div className="flex rounded-full overflow-hidden h-2 gap-0.5 mb-3">
        {segs.map(s => s.pct > 0 && (
          <div key={s.label} className="h-full rounded-sm" style={{ width: `${s.pct}%`, background: s.color }} />
        ))}
      </div>
      <div className="flex gap-4 flex-wrap">
        {segs.map(s => (
          <div key={s.label} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-sm" style={{ background: s.color }} />
            <span className="text-[11px] font-bold" style={{ color: s.color }}>{s.count}</span>
            <span className="text-[10px] text-slate-500">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Action Button ────────────────────────────────────────────────────────────
function ActionBtn({ icon: Icon, label, to, color = '#4f8ef7', onClick }) {
  const cls = "flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer group"
  const content = (
    <>
      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: `${color}18` }}>
        <Icon size={14} style={{ color }} />
      </div>
      <span className="text-[12px] font-medium text-slate-600 group-hover:text-slate-900 transition-colors">{label}</span>
    </>
  )
  if (to) return <Link to={to} className={cls}>{content}</Link>
  return <button className={cls} onClick={onClick}>{content}</button>
}

// ─── Greeting ─────────────────────────────────────────────────────────────────
function greeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 17) return 'Good afternoon'
  return 'Good evening'
}

function fmt(n, prefix = '', suffix = '', decimals = 0) {
  if (n === null || n === undefined) return '—'
  return `${prefix}${Number(n).toLocaleString(undefined, { maximumFractionDigits: decimals })}${suffix}`
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function Overview() {
  const navigate = useNavigate()

  const { data: kpi }   = useApiData(useCallback(fetchIntelligenceOverview, []))
  const { data: pred }  = useApiData(useCallback(fetchChainPrediction, []))
  const { data: algo }  = useApiData(useCallback(fetchAlgorithmRecommendation, []))
  const { data: biz }   = useApiData(useCallback(fetchBusinessImpact, []))
  const { data: chain } = useApiData(useCallback(fetchChainHealth, []))

  const kpiCards = [
    { icon: Link2,        color: '#4f8ef7', label: 'Chains Analyzed',  value: fmt(kpi?.chains_analyzed),     sub: 'Active Chains' },
    { icon: AlertTriangle,color: '#ef4444', label: 'Faults Detected',  value: fmt(kpi?.faults_detected),     sub: `↑ ${kpi?.faults_delta_pct ?? 18.7}% vs last run`, subColor: '#f59e0b' },
    { icon: ShieldCheck,  color: '#10b981', label: 'Fault Coverage',   value: `${kpi?.fault_coverage_pct ?? 99.12}%`, sub: `↑ ${kpi?.coverage_delta_pct ?? 2.3}% vs last run` },
    { icon: DollarSign,   color: '#f59e0b', label: 'Test Cost (Est.)', value: `$${fmt(kpi?.test_cost_est, '', 'K', 0)}`, sub: `↓ ${kpi?.cost_savings_pct ?? 58.3}% savings`, subColor: '#10b981' },
    { icon: Clock,        color: '#0891b2', label: 'Test Time (Est.)', value: `${kpi?.test_time_hrs ?? '—'} hrs`, sub: `↓ ${kpi?.time_reduction_pct ?? 61.1}% reduction`, subColor: '#10b981' },
    { icon: Brain,        color: '#8b5cf6', label: 'AI Confidence',    value: `${kpi?.ai_confidence ?? '—'}%`, sub: 'High Confidence' },
  ]

  const insights = [
    { icon: '🔗', color: '#10b981', text: `${chain?.total_chains ?? 3} chains analyzed — ${chain?.risk_distribution?.high ?? 1} flagged high risk. Monitor propagation paths.` },
    { icon: '🧠', color: '#8b5cf6', text: `${algo?.algorithm ?? 'GA + RL Hybrid'} selected with ${algo?.confidence ?? 93.4}% confidence. Optimization ready to execute.` },
    { icon: '💰', color: '#4f8ef7', text: `Est. annual savings $${((biz?.annual_savings ?? 0) / 1000).toFixed(0)}K with ${biz?.cost_reduction_pct ?? 58.3}% test cost reduction.` },
    { icon: '⚠️', color: '#f59e0b', text: `Chain imbalance ${chain?.chain_imbalance_pct ?? 0}% detected. Rebalancing may improve test time by 6.2%.` },
  ]

  return (
    <div className="px-6 py-5 space-y-5 max-w-[1600px]">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-[22px] font-bold text-white">{greeting()}, Engineer 👋</h1>
          <p className="text-[13px] text-white/80 mt-0.5">Here's your test intelligence overview</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-[12px] text-slate-600 hover:text-slate-900 transition-all">
          <Settings2 size={13} />
          Customize Dashboard
        </button>
      </motion.div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-6 gap-3">
        {kpiCards.map((c, i) => (
          <KpiCard key={c.label} {...c} delay={i * 0.05} />
        ))}
      </div>

      {/* Row 2: Wafer | Prediction | Algorithm */}
      <div className="grid grid-cols-3 gap-4">
        {/* Wafer Health Monitor */}
        <SectionCard title="Wafer Health Monitor" badge="Wafer #12" delay={0.2}>
          <div className="flex gap-3">
            <div className="flex-shrink-0">
              <WaferHeatMap size={210} />
              <p className="text-[10px] text-slate-500 text-center mt-2">Click a region to analyze chains →</p>
            </div>
            <div className="flex flex-col gap-2 justify-center flex-1">
              {[
                { label: 'Very High', color: '#dc2626' },
                { label: 'High',      color: '#ea580c' },
                { label: 'Medium',    color: '#d97706' },
                { label: 'Low',       color: '#16a34a' },
                { label: 'Very Low',  color: '#3b82f6' },
              ].map(d => (
                <div key={d.label} className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-[11px] text-slate-600">{d.label}</span>
                </div>
              ))}
              <div className="mt-3 pt-3 border-t border-slate-100">
                <div className="text-[11px] text-slate-500 mb-1">Yield</div>
                <div className="text-lg font-bold text-[#10b981]">94.3%</div>
                <span className="inline-block mt-1 text-[9px] px-2 py-0.5 rounded-full bg-[#10b981]/12 text-[#10b981] border border-[#10b981]/20">Good</span>
              </div>
            </div>
          </div>
        </SectionCard>

        {/* Next Chain Fault Prediction */}
        <SectionCard
          title="Next Chain Fault Prediction"
          badge="LIVE"
          delay={0.25}
          footer={
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Prediction Accuracy', value: `${pred?.prediction_accuracy ?? 92.7}%`, color: '#10b981' },
                  { label: 'Confidence',           value: `${pred?.confidence ?? 94.5}%`,         color: '#4f8ef7' },
                  { label: 'Patterns Analyzed',    value: pred?.patterns_analyzed ?? '2.45K',      color: '#8b5cf6' },
                ].map(m => (
                  <div key={m.label}>
                    <div className="text-[10px] text-slate-600">{m.label}</div>
                    <div className="text-[15px] font-bold mt-0.5" style={{ color: m.color }}>{m.value}</div>
                  </div>
                ))}
              </div>
              <Link to="/prediction" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-[12px] font-medium hover:bg-slate-50 transition-all">
                View Prediction Details <ArrowRight size={13} />
              </Link>
            </div>
          }
        >
          <p className="text-[11px] text-slate-600 -mt-2 mb-3">AI predicts the most likely failing chains next</p>
          <ChainPredictionFlow data={pred} />
        </SectionCard>

        {/* AI Algorithm Recommendation */}
        <SectionCard
          title="AI Algorithm Recommendation"
          delay={0.3}
          footer={
            <Link to="/algorithm" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-[12px] font-medium hover:bg-slate-50 transition-all">
              Compare Algorithms <ArrowRight size={13} />
            </Link>
          }
        >
          <p className="text-[11px] text-slate-600 -mt-2 mb-3">Best algorithm to optimize your test</p>

          {/* Algorithm pill */}
          <div className="p-3 rounded-xl bg-[#10b981]/06 border border-[#10b981]/15 mb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[16px] font-bold text-[#10b981]">{algo?.algorithm ?? 'GA + RL Hybrid'}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/25 font-semibold">Recommended</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-600">Expected Efficiency</span>
              <span className="text-[15px] font-bold text-[#10b981]">{algo?.efficiency ?? 93.4}%</span>
            </div>
          </div>

          {/* Reasons */}
          <div className="space-y-1.5">
            <span className="text-[11px] text-slate-600 font-medium">Why this algorithm?</span>
            {(algo?.reasons ?? [
              'High fault propagation probability detected',
              'Chain imbalance pattern observed',
              'Best trade-off between coverage and test time',
              'Historical performance success rate: 93.4%',
            ]).map((r, i) => (
              <div key={i} className="flex items-start gap-2">
                <CheckCircle2 size={12} className="text-[#10b981] mt-0.5 shrink-0" />
                <span className="text-[11px] text-slate-600 leading-tight">{r}</span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Row 3: Chain Health | Cost Impact | AI Insights */}
      <div className="grid grid-cols-3 gap-4">
        {/* Chain Health Overview */}
        <SectionCard
          title="Chain Health Overview"
          delay={0.35}
          footer={
            <Link to="/chains" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-[12px] font-medium hover:bg-slate-50 transition-all">
              View All Chains <ArrowRight size={13} />
            </Link>
          }
        >
          <div className="grid grid-cols-2 gap-3 mb-4">
            {[
              { label: 'Total Chains',       value: chain?.total_chains ?? '—' },
              { label: 'Avg. Chain Length',  value: chain?.avg_chain_length ? chain.avg_chain_length.toLocaleString() : '—' },
              { label: 'Max. Chain Length',  value: chain?.max_chain_length ? chain.max_chain_length.toLocaleString() : '—' },
              { label: 'Chain Imbalance',    value: chain ? `${chain.chain_imbalance_pct}%` : '—', color: chain?.chain_imbalance_pct > 10 ? '#f59e0b' : '#10b981' },
            ].map(m => (
              <div key={m.label}>
                <div className="text-[10px] text-slate-600">{m.label}</div>
                <div className="text-[18px] font-bold mt-0.5" style={{ color: m.color ?? '#e2e8f0' }}>{m.value}</div>
              </div>
            ))}
          </div>
          <div>
            <div className="text-[11px] text-slate-600 mb-2">Risk Distribution</div>
            <RiskBar distribution={chain?.risk_distribution} />
          </div>
        </SectionCard>

        {/* Cost Optimization Impact */}
        <SectionCard
          title="Cost Optimization Impact"
          delay={0.4}
          footer={
            <Link to="/optimization" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-[12px] font-medium hover:bg-slate-50 transition-all">
              View Impact Report <ArrowRight size={13} />
            </Link>
          }
        >
          {/* Total savings hero */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-12 h-12 rounded-full bg-[#10b981]/10 border border-[#10b981]/20 flex items-center justify-center shrink-0">
              <DollarSign size={22} className="text-[#10b981]" />
            </div>
            <div>
              <div className="text-[11px] text-slate-600">Total Potential Savings</div>
              <div className="text-[26px] font-bold text-[#10b981] leading-tight">
                ${((biz?.total_potential_savings ?? 0) / 1000).toFixed(0)}K
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Cost Reduction',      value: `${biz?.cost_reduction_pct ?? 58.3}%`,                           color: '#10b981' },
              { label: 'Test Time Reduction', value: `${biz?.time_reduction_pct ?? 61.1}%`,                            color: '#10b981' },
              { label: 'Annual Savings',       value: `$${((biz?.annual_savings ?? 0) / 1000).toFixed(0)}K`,           color: '#4f8ef7' },
              { label: 'ROI',                  value: `${biz?.roi ?? 342}%`,                                           color: '#8b5cf6' },
            ].map(m => (
              <div key={m.label} className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-[10px] text-slate-600">{m.label}</div>
                <div className="text-[17px] font-bold mt-0.5" style={{ color: m.color }}>{m.value}</div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* AI Insights */}
        <SectionCard
          title="AI Insights"
          delay={0.45}
          footer={
            <Link to="/ai-anomaly" className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-slate-200 bg-white text-slate-700 text-[12px] font-medium hover:bg-slate-50 transition-all">
              View All Insights <ArrowRight size={13} />
            </Link>
          }
        >
          <div className="space-y-2.5">
            {insights.map((ins, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors"
              >
                <span className="text-[14px] leading-none mt-0.5 shrink-0">{ins.icon}</span>
                <p className="text-[11px] text-slate-600 leading-relaxed">{ins.text}</p>
              </motion.div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.55 }}
        className="card-premium p-4"
      >
        <div className="flex items-center gap-2 mb-3">
          <Zap size={14} className="text-[#4f8ef7]" />
          <span className="text-[13px] font-semibold text-slate-900">Quick Actions</span>
        </div>
        <div className="flex gap-3 flex-wrap">
          <ActionBtn icon={Upload} label="Upload STIL" to="/upload" color="#4f8ef7" />
          <ActionBtn icon={Upload} label="Upload WGL"  to="/upload" color="#10b981" />
          <ActionBtn icon={Play}   label="Run Optimization" to="/optimization" color="#f59e0b" />
          <ActionBtn icon={FileBarChart} label="Generate Report" to="/recommendations" color="#8b5cf6" />
        </div>
      </motion.div>
    </div>
  )
}
