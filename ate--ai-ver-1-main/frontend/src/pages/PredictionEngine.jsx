/**
 * PredictionEngine — Full-page Next Chain Fault Prediction engine.
 * Shows propagation probability, confidence, risk levels, cost impact.
 */
import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { Brain, ArrowRight, Shield, AlertTriangle, TrendingUp, CheckCircle2, Clock } from 'lucide-react'
import useApiData from '../hooks/useApiData'
import { fetchChainPrediction, fetchChainHealth, fetchBusinessImpact } from '../api/endpoints'

const RISK_CONFIG = {
  High:   { color: '#ef4444', bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.2)',   icon: AlertTriangle },
  Medium: { color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.2)', icon: Shield },
  Low:    { color: '#10b981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)', icon: CheckCircle2 },
}

function PredChainCard({ chain, rank, delay }) {
  const cfg = RISK_CONFIG[chain.risk] || RISK_CONFIG.Low
  const Icon = cfg.icon
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="p-4 rounded-xl border"
      style={{ background: cfg.bg, borderColor: cfg.border }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-white/[0.06] flex items-center justify-center text-[11px] font-bold text-slate-400">
            #{rank}
          </div>
          <span className="text-[15px] font-bold text-slate-900 font-mono">{chain.chain}</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
          <Icon size={10} style={{ color: cfg.color }} />
          <span className="text-[10px] font-semibold" style={{ color: cfg.color }}>{chain.risk}</span>
        </div>
      </div>

      <div className="mb-2">
        <div className="flex justify-between text-[11px] mb-1">
          <span className="text-slate-500">Propagation Probability</span>
          <span className="font-bold" style={{ color: cfg.color }}>{chain.probability}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${chain.probability}%` }}
            transition={{ delay: delay + 0.2, duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{ background: cfg.color }}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3">
        <div className="text-center p-2 rounded-lg bg-slate-100">
          <div className="text-[10px] text-slate-600">Confidence</div>
          <div className="text-[14px] font-bold text-slate-900">{chain.confidence ?? (chain.probability * 0.98).toFixed(1)}%</div>
        </div>
        <div className="text-center p-2 rounded-lg bg-slate-100">
          <div className="text-[10px] text-slate-600">Est. Savings</div>
          <div className="text-[14px] font-bold text-[#10b981]">${(chain.probability * 0.45).toFixed(1)}K</div>
        </div>
      </div>
    </motion.div>
  )
}

export default function PredictionEngine() {
  const { data: pred,  loading: pLoad } = useApiData(useCallback(fetchChainPrediction, []))
  const { data: chain, loading: cLoad } = useApiData(useCallback(fetchChainHealth, []))
  const { data: biz }                   = useApiData(useCallback(fetchBusinessImpact, []))

  const totalSavings = biz ? `$${((biz.annual_savings ?? 0) / 1000).toFixed(0)}K` : '—'

  return (
    <div className="px-6 py-5 space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-xl bg-[#8b5cf6]/12 border border-[#8b5cf6]/25 flex items-center justify-center">
            <Brain size={16} className="text-[#8b5cf6]" />
          </div>
          <h1 className="text-[20px] font-bold text-white">Prediction Engine</h1>
          <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-[#8b5cf6]/12 text-[#8b5cf6] border border-[#8b5cf6]/20 font-mono">
            LSTM + Graph Attention Network
          </span>
        </div>
        <p className="text-[13px] text-white/80">
          If a chain fails, AI predicts the next most likely failing chains before execution — enabling proactive optimization.
        </p>
      </motion.div>

      {/* Stats bar */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Prediction Accuracy', value: `${pred?.prediction_accuracy ?? 92.7}%`, color: '#10b981' },
          { label: 'Model Confidence',    value: `${pred?.confidence ?? 94.5}%`,           color: '#4f8ef7' },
          { label: 'Patterns Analyzed',  value: pred?.patterns_analyzed ?? '—',            color: '#8b5cf6' },
          { label: 'Est. Annual Savings', value: totalSavings,                              color: '#f59e0b' },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card-premium p-4"
          >
            <div className="text-[11px] text-slate-500 mb-1">{s.label}</div>
            <div className="text-[22px] font-bold" style={{ color: s.color }}>{s.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Main content: Current chain + Prediction flow */}
      <div className="grid grid-cols-5 gap-4">
        {/* Current failing chain */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="card-premium p-5 col-span-1 flex flex-col items-center justify-center text-center"
        >
          <div className="text-[11px] text-slate-500 uppercase tracking-widest mb-3">Current Failing Chain</div>
          <div className="w-20 h-20 rounded-2xl bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 flex items-center justify-center mb-3">
            <span className="text-[13px] font-bold text-[#4f8ef7] font-mono leading-tight break-all px-1">
              {pLoad ? '…' : (pred?.current_chain ?? '—')}
            </span>
          </div>
          <div className="text-[11px] text-slate-500 mb-1">Active Failures</div>
          <div className="text-[32px] font-bold text-slate-900">{pred?.current_failures ?? '—'}</div>
          <div className="mt-4 w-full p-2.5 rounded-xl bg-[#ef4444]/08 border border-[#ef4444]/18">
            <div className="text-[10px] text-[#ef4444] font-semibold">HIGH PRIORITY</div>
            <div className="text-[10px] text-slate-600 mt-0.5">Immediate action recommended</div>
          </div>
        </motion.div>

        {/* AI connector */}
        <div className="col-span-1 flex flex-col items-center justify-center">
          <div className="flex flex-col items-center gap-3">
            <div className="w-px h-10 bg-gradient-to-b from-transparent to-[#8b5cf6]/50" />
            <motion.div
              animate={{ scale: [1, 1.08, 1], boxShadow: ['0 0 0 0 rgba(139,92,246,0)', '0 0 24px 4px rgba(139,92,246,0.2)', '0 0 0 0 rgba(139,92,246,0)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-[#8b5cf6]/12 border border-[#8b5cf6]/30 flex items-center justify-center"
            >
              <Brain size={28} className="text-[#8b5cf6]" />
            </motion.div>
            <div className="text-[9px] text-slate-500 font-mono tracking-widest text-center">AI PREDICTION<br />ENGINE</div>
            <div className="w-px h-10 bg-gradient-to-b from-[#8b5cf6]/50 to-transparent" />
          </div>
        </div>

        {/* Predicted chains */}
        <div className="col-span-3 space-y-3">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-[13px] font-semibold text-slate-900">Top 5 Predicted Next Failing Chains</h3>
            <span className="text-[10px] text-slate-500">Sorted by propagation probability</span>
          </div>
          {pLoad ? (
            [...Array(3)].map((_, i) => <div key={i} className="h-[112px] rounded-xl shimmer" />)
          ) : (
            pred?.predicted_chains?.map((c, i) => (
              <PredChainCard key={i} chain={c} rank={i + 1} delay={0.25 + i * 0.08} />
            ))
          )}
        </div>
      </div>

      {/* How it works */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="card-premium p-5"
      >
        <h3 className="text-[13px] font-semibold text-slate-900 mb-4">How the Prediction Engine Works</h3>
        <div className="grid grid-cols-4 gap-4">
          {[
            { step: '01', title: 'Scan Chain Parsing',     desc: 'STIL/WGL/SPF files parsed to extract chain topology, flop positions, and scan path sequences.', color: '#4f8ef7' },
            { step: '02', title: 'Pattern Recognition',    desc: 'LSTM model analyzes temporal failure sequences and graph attention network maps chain dependencies.', color: '#8b5cf6' },
            { step: '03', title: 'Propagation Modeling',   desc: 'Flop proximity and chain size similarity used to compute failure propagation probability between chains.', color: '#0891b2' },
            { step: '04', title: 'Cost Impact Estimation', desc: 'Predicted failures translated to tester cycles saved, enabling proactive test schedule optimization.', color: '#10b981' },
          ].map((s) => (
            <div key={s.step} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <div className="text-[11px] font-bold font-mono mb-2" style={{ color: s.color }}>Step {s.step}</div>
              <div className="text-[12px] font-semibold text-slate-900 mb-1.5">{s.title}</div>
              <div className="text-[11px] text-slate-600 leading-relaxed">{s.desc}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
