/**
 * AIInsightsPanel — Slide-in overlay panel showing AI-generated insights from live data.
 * Triggered by clicking the "AI Insights" button in the sidebar footer area.
 * Auto-generates insights from summary + anomaly data.
 */
import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, X, AlertTriangle, Info, CheckCircle, Zap, TrendingUp } from 'lucide-react'
import useApiData from '../hooks/useApiData'
import { fetchSummary, fetchSTILAIPatterns, fetchFinalRecommendations } from '../api/endpoints'

const SEVERITY = {
  critical: {
    icon: AlertTriangle,
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.08)',
    border: 'rgba(239,68,68,0.2)',
    badge: 'CRITICAL',
  },
  warning: {
    icon: AlertTriangle,
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.2)',
    badge: 'WARNING',
  },
  info: {
    icon: Info,
    color: '#3b82f6',
    bg: 'rgba(59,130,246,0.08)',
    border: 'rgba(59,130,246,0.15)',
    badge: 'INFO',
  },
  success: {
    icon: CheckCircle,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.08)',
    border: 'rgba(16,185,129,0.15)',
    badge: 'NOMINAL',
  },
}

function buildInsights(summary, stilPatterns, recommendations) {
  const insights = []
  if (!summary) return insights

  // Anomaly rate
  const rate = summary.anomaly_rate_pct ?? 0
  if (rate > 10) {
    insights.push({ level: 'critical', title: 'High Anomaly Rate', text: `${rate.toFixed(1)}% of test vectors flagged as anomalous — exceeds 10% threshold. Immediate review recommended.` })
  } else if (rate > 3) {
    insights.push({ level: 'warning', title: 'Elevated Anomaly Rate', text: `Anomaly rate at ${rate.toFixed(1)}%. Monitor for further increases across test sessions.` })
  } else if (rate > 0) {
    insights.push({ level: 'success', title: 'Anomaly Rate Normal', text: `Current anomaly rate ${rate.toFixed(1)}% is within acceptable operational bounds.` })
  }

  // Chain imbalance
  if (summary.spf_chains > 1 && summary.spf_flops > 0) {
    const avg = summary.spf_flops / summary.spf_chains
    insights.push({ level: 'info', title: 'Scan Chain Distribution', text: `${summary.spf_chains} chains · avg ${avg.toFixed(1)} flops/chain. Verify chain balance to avoid timing violations.` })
  }

  // Failure localization
  if (summary.total_failures > 0) {
    insights.push({ level: 'warning', title: 'Failures Localized', text: `${summary.total_failures} failure events identified. SPF: ${summary.spf_failures}, STIL: ${summary.stil_failures}. Review wafer map hotspots.` })
  }

  // Top anomalous pattern
  if (stilPatterns && stilPatterns.length > 0) {
    const top = [...stilPatterns].sort((a, b) => (b.max_anomaly_score ?? 0) - (a.max_anomaly_score ?? 0))[0]
    if (top?.max_anomaly_score > 0) {
      insights.push({ level: 'warning', title: 'Highest Anomaly Score', text: `Pattern "${top.pattern_label}" has max anomaly score ${top.max_anomaly_score?.toFixed(4)}. Prioritize for re-test.` })
    }
  }

  // Recommendation count
  if (summary.ai_recommendations > 0) {
    insights.push({ level: 'info', title: 'AI Recommendations Ready', text: `${summary.ai_recommendations} test patterns ranked by AI priority score. Apply same-design learning for maximum accuracy.` })
  }

  // Recommendation mode diversity
  if (recommendations && recommendations.length > 0) {
    const modes = [...new Set(recommendations.map(r => r.recommendation_mode).filter(Boolean))]
    insights.push({ level: 'success', title: 'Learning Mode Active', text: `Recommendations generated via ${modes.join(', ')} mode(s). Privacy boundaries enforced across all customer data.` })
  }

  return insights.slice(0, 6)
}

// ─── Trigger Button (exported separately for use in Sidebar/TopBar) ────────────
export function AIInsightsTrigger({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[rgba(139,92,246,0.08)] border border-[rgba(139,92,246,0.15)] hover:border-[rgba(139,92,246,0.4)] hover:bg-[rgba(139,92,246,0.12)] transition-all text-xs text-[#8b5cf6] font-medium"
    >
      <Brain size={13} />
      AI Insights
    </button>
  )
}

// ─── Main Panel Component ──────────────────────────────────────────────────────
export default function AIInsightsPanel({ open, onClose }) {
  const { data: summary }      = useApiData(fetchSummary)
  const { data: stilAI }       = useApiData(fetchSTILAIPatterns)
  const { data: recData }      = useApiData(fetchFinalRecommendations)

  const stilPats       = stilAI?.data   ?? []
  const recommendations= recData?.data  ?? []
  const insights       = useMemo(() => buildInsights(summary, stilPats, recommendations), [summary, stilPats, recommendations])

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed right-0 top-0 h-full w-[400px] z-50 flex flex-col bg-[#0a0f1e] border-l border-[rgba(139,92,246,0.2)] shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 200 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[rgba(139,92,246,0.12)] border border-[rgba(139,92,246,0.2)]">
                  <Brain size={16} className="text-[#8b5cf6]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-100">AI Insights</p>
                  <p className="text-[10px] text-slate-500 font-mono">GENERATED FROM LIVE DATA</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg hover:bg-[rgba(255,255,255,0.06)] text-slate-400 hover:text-slate-200 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Summary stats */}
            {summary && (
              <div className="px-5 py-4 border-b border-[rgba(255,255,255,0.06)] grid grid-cols-3 gap-3">
                {[
                  { label: 'Vectors', value: summary.total_vectors, color: '#00f5ff' },
                  { label: 'Anomalies', value: summary.total_anomalies, color: '#ef4444' },
                  { label: 'Failures', value: summary.total_failures, color: '#f59e0b' },
                ].map(s => (
                  <div key={s.label} className="text-center">
                    <p className="text-xs font-mono font-bold" style={{ color: s.color }}>{s.value?.toLocaleString() ?? 0}</p>
                    <p className="text-[10px] text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Insights list */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {insights.length > 0 ? insights.map((ins, i) => {
                const s = SEVERITY[ins.level]
                const SIcon = s.icon
                return (
                  <motion.div
                    key={i}
                    className="rounded-xl p-4 border"
                    style={{ background: s.bg, borderColor: s.border }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <SIcon size={13} style={{ color: s.color }} />
                      <span className="text-xs font-semibold" style={{ color: s.color }}>{ins.title}</span>
                      <span
                        className="ml-auto text-[9px] font-mono font-bold px-1.5 py-0.5 rounded"
                        style={{ color: s.color, background: `${s.color}18`, border: `1px solid ${s.border}` }}
                      >
                        {s.badge}
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{ins.text}</p>
                  </motion.div>
                )
              }) : (
                <div className="flex flex-col items-center justify-center h-40 text-slate-600 text-sm gap-2">
                  <Zap size={24} />
                  <span>Loading insights…</span>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-4 border-t border-[rgba(255,255,255,0.06)]">
              <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                <TrendingUp size={11} />
                <span>Insights auto-generated · Milestone-1 AI Engine</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
