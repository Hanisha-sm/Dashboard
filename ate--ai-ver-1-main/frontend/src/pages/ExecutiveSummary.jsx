/**
 * ExecutiveSummary — Main dashboard overview page.
 * Shows KPI metrics, file processing summary, parser capabilities,
 * AI model summary, vector type donut chart, and AI-generated insights.
 */
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Layers, Cpu, GitBranch,
  AlertTriangle, Brain, FileCheck, Zap, TrendingUp
} from 'lucide-react'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import PageHeader from '../components/Layout/PageHeader'
import MetricCard from '../components/Layout/MetricCard'
import GlassCard from '../components/Layout/GlassCard'
import DataTable from '../components/Layout/DataTable'
import { CardSkeleton } from '../components/Layout/LoadingSkeleton'
import useApiData from '../hooks/useApiData'
import {
  fetchSummary, fetchInputFiles, fetchParserCapabilities,
  fetchAIModelSummary, fetchSTILVectors
} from '../api/endpoints'

// Recharts custom tooltip
const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(0,245,255,0.2)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-300">{payload[0].name}</p>
      <p className="text-[#00f5ff] font-mono font-bold">{payload[0].value}</p>
    </div>
  )
}

const PIE_COLORS = ['#00f5ff', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b']

/** Generate AI insights from live summary data */
function generateInsights(summary, stilData) {
  if (!summary) return []
  const insights = []

  const anomRate = summary.anomaly_rate_pct ?? 0
  if (anomRate > 5) {
    insights.push({ level: 'critical', text: `High anomaly rate detected: ${anomRate.toFixed(1)}% of vectors flagged as anomalous.` })
  } else if (anomRate > 0) {
    insights.push({ level: 'warning', text: `Anomaly rate at ${anomRate.toFixed(1)}% — within acceptable threshold.` })
  }

  if (summary.total_failures > 0) {
    insights.push({ level: 'warning', text: `${summary.total_failures} failure events localized across SPF and STIL scan channels.` })
  }

  if (summary.ai_recommendations > 0) {
    insights.push({ level: 'info', text: `AI engine generated ${summary.ai_recommendations} priority-scored test optimization recommendations.` })
  }

  if (summary.spf_chains > 0) {
    const avg = summary.spf_flops > 0 ? (summary.spf_flops / summary.spf_chains).toFixed(1) : 0
    insights.push({ level: 'info', text: `${summary.spf_chains} scan chains with avg ${avg} flops/chain. Monitor for chain imbalance.` })
  }

  if (stilData?.vector_type_distribution?.length > 0) {
    const top = stilData.vector_type_distribution[0]
    insights.push({ level: 'info', text: `Dominant STIL vector type: "${top.vector_type}" (${top.count} vectors). Pattern diversity looks nominal.` })
  }

  return insights.slice(0, 4)
}

const insightColors = {
  critical: { border: 'border-[rgba(239,68,68,0.3)]', bg: 'bg-[rgba(239,68,68,0.05)]', dot: 'bg-[#ef4444]', text: 'text-[#ef4444]' },
  warning:  { border: 'border-[rgba(245,158,11,0.3)]', bg: 'bg-[rgba(245,158,11,0.05)]', dot: 'bg-[#f59e0b]', text: 'text-[#f59e0b]' },
  info:     { border: 'border-[rgba(0,245,255,0.2)]',  bg: 'bg-[rgba(0,245,255,0.03)]',  dot: 'bg-[#00f5ff]', text: 'text-[#00f5ff]' },
}

export default function ExecutiveSummary() {
  const { data: summary, loading: sumLoading } = useApiData(fetchSummary)
  const { data: inputFiles }                   = useApiData(fetchInputFiles)
  const { data: parserCaps }                   = useApiData(fetchParserCapabilities)
  const { data: aiModel }                      = useApiData(fetchAIModelSummary)
  const { data: stilData }                     = useApiData(() => fetchSTILVectors(1000, 0))

  const insights = generateInsights(summary, stilData)

  const metrics = [
    { label: 'STIL Vectors',       value: summary?.stil_vectors     ?? 0, icon: Layers,       accent: 'cyan'   },
    { label: 'WGL Vectors',        value: summary?.wgl_vectors      ?? 0, icon: Cpu,          accent: 'blue'   },
    { label: 'SPF Flops',          value: summary?.spf_flops        ?? 0, icon: GitBranch,    accent: 'violet' },
    { label: 'Scan Chains',        value: summary?.spf_chains       ?? 0, icon: GitBranch,    accent: 'cyan'   },
    { label: 'AI Recommendations', value: summary?.ai_recommendations ?? 0, icon: Brain,      accent: 'violet' },
    { label: 'Total Anomalies',    value: summary?.total_anomalies  ?? 0, icon: AlertTriangle,accent: 'red'    },
    { label: 'Total Failures',     value: summary?.total_failures   ?? 0, icon: AlertTriangle,accent: 'amber'  },
    { label: 'Enriched Failures',  value: summary?.ai_enriched_failures ?? 0, icon: FileCheck,accent: 'green'  },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Executive Summary"
        subtitle="Semiconductor ATE AI Failure Intelligence Platform · Milestone-1"
        icon={LayoutDashboard}
      />

      {/* Metric cards */}
      {sumLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array(8).fill(0).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div key={m.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
              <MetricCard {...m} />
            </motion.div>
          ))}
        </div>
      )}

      {/* AI Insights banner */}
      {insights.length > 0 && (
        <GlassCard glow="cyan" padding={true}>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={16} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">AI Insights</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">GENERATED FROM LIVE DATA</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {insights.map((ins, i) => {
              const c = insightColors[ins.level]
              return (
                <motion.div
                  key={i}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${c.border} ${c.bg}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${c.dot}`} />
                  <span className="text-xs text-slate-300 leading-relaxed">{ins.text}</span>
                </motion.div>
              )
            })}
          </div>
        </GlassCard>
      )}

      {/* Bottom row: 3 data tables + donut chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Donut chart — vector type distribution */}
        <GlassCard glow="cyan" padding={true}>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">STIL Vector Types</span>
          </div>
          {stilData?.vector_type_distribution?.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={stilData.vector_type_distribution}
                  dataKey="count"
                  nameKey="vector_type"
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {stilData.vector_type_distribution.map((_, idx) => (
                    <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  formatter={v => <span className="text-xs text-slate-400">{v}</span>}
                  iconSize={8}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[200px] flex items-center justify-center text-slate-600 text-sm">Loading chart…</div>
          )}
        </GlassCard>

        {/* Input file summary */}
        <GlassCard glow="blue" padding={true} className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <FileCheck size={15} className="text-[#3b82f6]" />
            <span className="text-sm font-semibold text-slate-200">Input File Processing</span>
          </div>
          {inputFiles ? (
            <DataTable data={inputFiles.data} pageSize={10} compact />
          ) : (
            <CardSkeleton />
          )}
        </GlassCard>
      </div>

      {/* Parser & AI model summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="violet" padding={true}>
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={15} className="text-[#8b5cf6]" />
            <span className="text-sm font-semibold text-slate-200">Parser Capabilities</span>
          </div>
          {parserCaps ? (
            <DataTable data={parserCaps.data} pageSize={15} compact />
          ) : (
            <CardSkeleton />
          )}
        </GlassCard>

        <GlassCard glow="cyan" padding={true}>
          <div className="flex items-center gap-2 mb-4">
            <Brain size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">AI Model Summary</span>
          </div>
          {aiModel ? (
            <DataTable data={aiModel.data} pageSize={10} compact />
          ) : (
            <CardSkeleton />
          )}
        </GlassCard>
      </div>
    </div>
  )
}
