/**
 * PatternAnalysis — Vibrant Turquoise & Cream theme with HIGH CONTRAST white cards.
 * 3-tab layout: Overview | Diagnostics | Compression Analysis
 * Cards are white/cream with dark text for readability.
 */
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Layers, Cpu, Gauge, AlertTriangle, CheckCircle2, Upload,
  HardDrive, TrendingDown, BarChart3, Shield, Clock, Zap,
  FileText, GitBranch, Brain, Package, Info, ChevronRight
} from 'lucide-react'
import useApiData from '../hooks/useApiData'
import {
  fetchPatternOverview, fetchPatternFailureAnalysis, fetchPatternCompression
} from '../api/endpoints'

// ─── Sub-nav Tabs ───────────────────────────────────────────────────────────
const TABS = [
  { id: 'overview',     label: 'Overview',            icon: BarChart3 },
  { id: 'diagnostics',  label: 'Diagnostics',         icon: AlertTriangle },
  { id: 'compression',  label: 'Compression Analysis',icon: HardDrive },
]

// ─── Severity styling (for diagnostics) ──────────────────────────────────────
const SEV = {
  Critical: {
    pill:    'bg-red-100 text-red-700 border border-red-200',
    icon:    'text-red-500',
    iconBg:  'bg-red-50',
    barColor:'#ef4444',
  },
  High: {
    pill:    'bg-amber-100 text-amber-700 border border-amber-200',
    icon:    'text-amber-500',
    iconBg:  'bg-amber-50',
    barColor:'#f59e0b',
  },
  Medium: {
    pill:    'bg-sky-100 text-sky-700 border border-sky-200',
    icon:    'text-sky-500',
    iconBg:  'bg-sky-50',
    barColor:'#0D94A4',
  },
  Low: {
    pill:    'bg-emerald-100 text-emerald-700 border border-emerald-200',
    icon:    'text-emerald-500',
    iconBg:  'bg-emerald-50',
    barColor:'#10b981',
  },
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt = (n, d = 0) => n == null ? '—' : Number(n).toLocaleString(undefined, { maximumFractionDigits: d })

// ─── Mock data (used when API unavailable) ───────────────────────────────────
const MOCK_FAILURES = [
  { id: 'PAT-29624', pattern_id: '29624', severity: 'Critical', repeat_failures: 9,  anomaly_vectors: 36, hotspots: 6,  cycle: 928,  unstable_rate: 87 },
  { id: 'PAT-18341', pattern_id: '18341', severity: 'High',     repeat_failures: 5,  anomaly_vectors: 22, hotspots: 4,  cycle: 1204, unstable_rate: 63 },
  { id: 'PAT-40512', pattern_id: '40512', severity: 'High',     repeat_failures: 7,  anomaly_vectors: 18, hotspots: 3,  cycle: 756,  unstable_rate: 71 },
  { id: 'PAT-33087', pattern_id: '33087', severity: 'Medium',   repeat_failures: 3,  anomaly_vectors: 11, hotspots: 2,  cycle: 2041, unstable_rate: 34 },
  { id: 'PAT-22196', pattern_id: '22196', severity: 'Critical', repeat_failures: 12, anomaly_vectors: 48, hotspots: 9,  cycle: 601,  unstable_rate: 91 },
  { id: 'PAT-51773', pattern_id: '51773', severity: 'Medium',   repeat_failures: 2,  anomaly_vectors: 8,  hotspots: 1,  cycle: 3120, unstable_rate: 18 },
  { id: 'PAT-14890', pattern_id: '14890', severity: 'Low',      repeat_failures: 1,  anomaly_vectors: 5,  hotspots: 1,  cycle: 4088, unstable_rate: 9  },
  { id: 'PAT-67234', pattern_id: '67234', severity: 'Critical', repeat_failures: 15, anomaly_vectors: 52, hotspots: 11, cycle: 445,  unstable_rate: 94 },
]

// Compression mode data
const COMPRESSION_MODES = {
  standard: {
    after: { patterns: 1124, test_cost: 72.6,  memory_mb: 490,  bandwidth_gbps: 1.5, fault_coverage: 97.3 },
    label: 'Standard Compression',
  },
  max: {
    after: { patterns: 856, test_cost: 54.2,  memory_mb: 368,  bandwidth_gbps: 1.1, fault_coverage: 96.8 },
    label: 'Max Compression',
  },
}

const MOCK_COMPRESSION = {
  before: { patterns: 2847, test_cost: 184.5, memory_mb: 1240, bandwidth_gbps: 3.8 },
  after:  { patterns: 1124, test_cost: 72.6,  memory_mb: 490,  bandwidth_gbps: 1.5 },
}

// ─── Overview Tab ────────────────────────────────────────────────────────────
function OverviewTab({ data }) {
  const overview = data || {}

  const metrics = [
    { icon: Layers, label: 'Total Patterns',  value: fmt(overview.total_patterns ?? 2847), sub: 'Across STIL + WGL datasets' },
    { icon: Cpu,    label: 'Active Patterns',  value: fmt(overview.active_patterns ?? 1124), sub: 'In test execution queue' },
    { icon: Gauge,  label: 'Fault Coverage',   value: `${fmt(overview.fault_coverage ?? 97.3, 1)}%`, sub: 'Target ≥ 97% for production' },
  ]

  const uploadItems = [
    { label: 'STIL File',     status: overview.stil_uploaded   ? 'uploaded' : 'Not uploaded' },
    { label: 'WGL File',      status: overview.wgl_uploaded    ? 'uploaded' : 'Not uploaded' },
    { label: 'SPF File',      status: overview.spf_uploaded    ? 'uploaded' : 'Not uploaded' },
    { label: 'Dataset Ready', status: overview.dataset_ready   ? 'ready'    : 'Not uploaded' },
  ]

  const analysisItems = [
    { label: 'Pattern Optimization', status: overview.optimization_status ?? 'Awaiting data' },
    { label: 'Compression Analysis', status: overview.compression_status  ?? 'Awaiting data' },
    { label: 'Chain Mapping',        status: overview.chain_status        ?? 'Awaiting data' },
    { label: 'Failure Diagnostics',  status: overview.failure_status      ?? 'Awaiting data' },
  ]

  const isReady = (s) => s === 'uploaded' || s === 'ready' || s === 'Complete' || s === 'Ready'

  return (
    <div className="space-y-8 animate-fade-in">
      {/* KPI Metrics — white cards with yellow bottom border */}
      <div>
        <h2 className="text-xl font-bold text-white mb-1.5">Key Metrics</h2>
        <p className="text-sm text-white/70 mb-5">Real-time intelligence derived from your STIL, WGL, and SPF datasets</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.35 }}
              className="bg-white rounded-2xl shadow-lg border-b-4 border-[#FDE047] p-6 hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{m.label}</span>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#0D94A4]/10">
                  <m.icon size={17} className="text-[#0D94A4]" />
                </div>
              </div>
              <div className="text-3xl font-bold text-slate-900 mb-1.5">{m.value}</div>
              <div className="text-xs text-slate-500">{m.sub}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Status Cards — white bg */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Upload Status */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-5">
            <Upload size={15} className="text-[#0D94A4]" />
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Upload Status</h3>
          </div>
          <div className="space-y-0">
            {uploadItems.map(({ label, status }) => {
              const done = isReady(status)
              return (
                <div key={label} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                  <span className="text-sm font-medium text-slate-900">{label}</span>
                  <div className="flex items-center gap-2">
                    {done
                      ? <CheckCircle2 size={15} className="text-[#0D94A4]" />
                      : <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
                    }
                    <span className={`text-xs font-medium ${done ? 'text-[#0D94A4]' : 'text-slate-400'}`}>{status}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Analysis Status */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-2 mb-5">
            <Brain size={15} className="text-[#0D94A4]" />
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Analysis Status</h3>
          </div>
          <div className="space-y-0">
            {analysisItems.map(({ label, status }) => {
              const done = isReady(status)
              return (
                <div key={label} className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
                  <span className="text-sm font-medium text-slate-900">{label}</span>
                  <span className={`text-xs font-medium ${done ? 'text-[#0D94A4]' : 'text-slate-400'}`}>{status}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Info box */}
      <div className="flex gap-3 p-4 rounded-2xl bg-white shadow-sm border border-slate-100">
        <Info size={15} className="text-[#0D94A4] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-slate-600 leading-relaxed">
          Upload STIL, WGL, and SPF files to activate full pattern analysis. The AI engine will automatically
          detect fault coverage gaps, anomalous vectors, and compression opportunities.
        </p>
      </div>
    </div>
  )
}

// ─── Diagnostics Tab ─────────────────────────────────────────────────────────
function DiagnosticsTab({ data }) {
  const [searchQuery, setSearchQuery] = useState('')
  const allRows = (data && data.length > 0) ? data : MOCK_FAILURES

  // Filter rows based on search query
  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return allRows
    const query = searchQuery.toLowerCase().trim()
    return allRows.filter(row => {
      const patternId = (row.id ?? `PAT-${row.pattern_id}`).toLowerCase()
      return patternId.includes(query) || (row.pattern_id ?? '').includes(query)
    })
  }, [allRows, searchQuery])

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-white mb-1.5">Failure Diagnostics</h2>
        <p className="text-sm text-white/70 mb-6">
          VLSI fault model analysis — scan chain anomalies, unstable vectors, and repeat failure patterns
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search by Pattern ID (e.g., PAT-29624)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-3 pl-11 rounded-xl bg-white border-2 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-[#0D94A4] focus:outline-none transition-colors duration-200 text-sm"
        />
        <svg
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>

      {/* Results count */}
      {searchQuery && (
        <div className="text-xs text-white/60">
          Found {filteredRows.length} of {allRows.length} patterns
        </div>
      )}

      <div className="space-y-3">
        {filteredRows.length === 0 ? (
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200 text-center">
            <div className="text-slate-400 text-sm">No patterns match your search</div>
          </div>
        ) : (
          filteredRows.map((row, idx) => {
            const sev = SEV[row.severity] ?? SEV.Medium
            const patternId = row.id ?? `PAT-${row.pattern_id}`
            const repeatFail = row.repeat_failures ?? row.failure_count ?? 0
            const anomVec    = row.anomaly_vectors ?? row.vector_count ?? 0
            const hotspots   = row.hotspots ?? row.chain_count ?? 0
            const cycle      = row.cycle ?? row.scan_cycle ?? Math.floor(Math.random() * 4000 + 500)
            const unstable   = row.unstable_rate ?? row.instability_score ?? 0

            return (
              <motion.div
                key={patternId}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.04, duration: 0.3 }}
                className="bg-white rounded-xl p-4 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
                  {/* Left: Icon + ID + severity pill */}
                  <div className="flex items-center gap-3 flex-shrink-0 min-w-[160px]">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${sev.iconBg}`}>
                      <AlertTriangle size={16} className={sev.icon} />
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-lg font-mono leading-tight">{patternId}</div>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${sev.pill}`}>
                        {row.severity}
                      </span>
                    </div>
                  </div>

                  {/* Middle: VLSI Metrics */}
                  <div className="flex-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    {[
                      { label: 'Repeat failures:', value: repeatFail },
                      { label: 'Anomaly vectors:', value: anomVec },
                      { label: 'Hotspots:',         value: hotspots },
                      { label: 'Cycle:',             value: `#${cycle}` },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex items-center gap-1.5">
                        <span className="text-slate-500 text-xs">{label}</span>
                        <span className="font-bold text-sm text-[#0D94A4]">{value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Right: Unstable rate + progress bar */}
                  <div className="flex-shrink-0 min-w-[110px] text-right">
                    <div className="text-[10px] text-slate-400 mb-1 uppercase tracking-wide font-semibold">Unstable Rate</div>
                    <div className="font-bold text-lg text-slate-900 mb-1.5">{unstable}%</div>
                    <div className="h-2 rounded-full bg-slate-100 w-28 ml-auto overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: sev.barColor }}
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(unstable, 100)}%` }}
                        transition={{ delay: idx * 0.04 + 0.2, duration: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })
        )}
      </div>
    </div>
  )
}

// ─── Compression Tab ─────────────────────────────────────────────────────────
function CompressionTab({ data }) {
  const [compressionMode, setCompressionMode] = useState('standard')
  const d = data || {}
  const before = d.before || MOCK_COMPRESSION.before
  const after  = d.after  || (compressionMode === 'max' ? COMPRESSION_MODES.max.after : COMPRESSION_MODES.standard.after)

  const compression = before.patterns > 0
    ? ((before.patterns - after.patterns) / before.patterns * 100).toFixed(1)
    : (compressionMode === 'max' ? '69.9' : '60.5')
  const costSavings = before.test_cost > 0
    ? ((before.test_cost - after.test_cost) / before.test_cost * 100).toFixed(1)
    : (compressionMode === 'max' ? '70.6' : '60.7')
  const memSaved = before.memory_mb > 0
    ? (before.memory_mb - after.memory_mb).toFixed(0)
    : (compressionMode === 'max' ? '872' : '750')
  const bwSaved  = before.bandwidth_gbps > 0
    ? (before.bandwidth_gbps - after.bandwidth_gbps).toFixed(1)
    : (compressionMode === 'max' ? '2.7' : '2.3')
  const faultCoverage = after.fault_coverage ?? (compressionMode === 'max' ? 96.8 : 97.3)

  const rows = [
    {
      label:       'Pattern Count',
      beforeValue: fmt(before.patterns),
      afterValue:  fmt(after.patterns),
      afterBadge:  `-${compression}% compression`,
    },
    {
      label:       'Test Cost',
      beforeValue: `$${fmt(before.test_cost, 1)}K`,
      afterValue:  `$${fmt(after.test_cost, 1)}K`,
      afterBadge:  `-${costSavings}% savings`,
    },
    {
      label:       'Memory Usage',
      beforeValue: `${fmt(before.memory_mb)} MB`,
      afterValue:  `${fmt(after.memory_mb)} MB`,
      afterBadge:  `${memSaved} MB saved`,
    },
    {
      label:       'Scan Bandwidth',
      beforeValue: `${fmt(before.bandwidth_gbps, 1)} Gbps`,
      afterValue:  `${fmt(after.bandwidth_gbps, 1)} Gbps`,
      afterBadge:  `-${bwSaved} Gbps saved`,
    },
    {
      label:       'Fault Coverage',
      beforeValue: '97.8%',
      afterValue:  `${faultCoverage}%`,
      afterBadge:  compressionMode === 'max' ? '-0.5% trade-off' : 'Minimal impact',
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h2 className="text-xl font-bold text-white mb-1.5">Pattern Compression Analysis</h2>
        <p className="text-sm text-white/70 mb-6">
          Side-by-side comparison of original vs. AI-optimized test program vectors
        </p>
      </div>

      {/* Compression Mode Toggle */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-white/70 uppercase tracking-wide">Mode:</span>
        <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-white/10 border border-white/20">
          <button
            onClick={() => setCompressionMode('standard')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-all duration-200 ${
              compressionMode === 'standard'
                ? 'bg-[#FDE047] text-slate-900 shadow-md'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Standard Compression
          </button>
          <button
            onClick={() => setCompressionMode('max')}
            className={`px-4 py-2 rounded-md text-xs font-semibold transition-all duration-200 ${
              compressionMode === 'max'
                ? 'bg-[#FDE047] text-slate-900 shadow-md'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Max Compression
          </button>
        </div>
        {compressionMode === 'max' && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-[10px] font-semibold text-amber-300 bg-amber-500/20 px-2 py-1 rounded-md border border-amber-500/30"
          >
            ⚠ Higher savings, slight coverage trade-off
          </motion.div>
        )}
      </div>

      {/* Comparison Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* BEFORE Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-slate-200 flex items-center justify-center">
              <Package size={14} className="text-slate-600" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Before</div>
              <div className="text-sm font-bold text-slate-900">Original Configuration</div>
            </div>
          </div>

          <div className="space-y-0">
            {rows.map(({ label, beforeValue }) => (
              <div key={label} className="flex items-center justify-between py-4 border-b border-slate-200 last:border-0">
                <div className="text-sm text-slate-600">{label}</div>
                <div className="text-lg font-bold text-slate-900 font-mono">{beforeValue}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AFTER Panel */}
        <motion.div
          key={compressionMode}
          initial={{ opacity: 0.95, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="bg-white border-2 border-[#0D94A4] rounded-2xl p-6 shadow-xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-[#0D94A4]/10 flex items-center justify-center">
              <Zap size={14} className="text-[#0D94A4]" />
            </div>
            <div>
              <div className="text-[10px] font-bold text-[#0D94A4] uppercase tracking-widest">After</div>
              <div className="text-sm font-bold text-slate-900">
                {compressionMode === 'max' ? 'Max Optimized' : 'Optimized'} Configuration
              </div>
            </div>
          </div>

          <div className="space-y-0">
            {rows.map(({ label, afterValue, afterBadge }) => (
              <div key={label} className="flex items-center justify-between py-4 border-b border-slate-100 last:border-0">
                <div>
                  <div className="text-sm text-slate-600">{label}</div>
                  {afterBadge && (
                    <span className="inline-block mt-1 text-[10px] font-bold bg-[#FDE047] text-slate-900 px-2 py-0.5 rounded-full">
                      {afterBadge}
                    </span>
                  )}
                </div>
                <div className="text-lg font-bold text-slate-900 font-mono">{afterValue}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Summary bar — white */}
      <div className="bg-white rounded-2xl p-5 shadow-lg border border-slate-100">
        <div className="flex items-center gap-2 mb-3">
          <TrendingDown size={15} className="text-[#0D94A4]" />
          <span className="text-sm font-bold text-slate-900">Compression Efficiency</span>
          {compressionMode === 'max' && (
            <span className="ml-auto text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full border border-amber-200">
              MAX MODE
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #0D94A4, #1BA4B6)' }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(parseFloat(compression), 100)}%` }}
              transition={{ duration: 1.2, ease: 'easeOut', delay: 0.3 }}
            />
          </div>
          <span className="font-bold text-[#0D94A4] text-lg font-mono w-16 text-right">{compression}%</span>
        </div>
        <div className="text-xs text-slate-500 mt-2">
          {before.patterns - after.patterns} patterns eliminated · ${(before.test_cost - after.test_cost).toFixed(1)}K saved per wafer run
        </div>
      </div>
    </div>
  )
}

// ─── Page Component ──────────────────────────────────────────────────────────
export default function PatternAnalysis() {
  const [activeTab, setActiveTab] = useState('overview')

  const { data: overviewData  } = useApiData(fetchPatternOverview,        [], 'pattern_overview')
  const { data: failureData   } = useApiData(fetchPatternFailureAnalysis, [], 'pattern_failures')
  const { data: compressionData} = useApiData(fetchPatternCompression,    {}, 'pattern_compression')

  return (
    <div className="min-h-full animate-fade-in">
      {/* ── Page Header ────────────────────────────────── */}
      <div className="flex items-center gap-4 mb-7">
        <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-white/20 border-2 border-white/30">
          <Layers size={20} className="text-[#FDE047]" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Pattern Analysis</h1>
          <p className="text-sm text-white/70 mt-0.5">
            Enterprise ATPG optimization workflow — analyze, compress, and optimize test patterns
          </p>
        </div>
      </div>

      {/* ── Sub-Nav Pill — dark teal glass ──────────────── */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-1 p-1.5 rounded-full" style={{ background: 'rgba(10,123,140,0.5)', backdropFilter: 'blur(12px)' }}>
          {TABS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FDE047] text-slate-900 font-bold shadow-md'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── Tab Content ────────────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
        >
          {activeTab === 'overview'    && <OverviewTab     data={overviewData}    />}
          {activeTab === 'diagnostics' && <DiagnosticsTab  data={failureData}     />}
          {activeTab === 'compression' && <CompressionTab  data={compressionData} />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
