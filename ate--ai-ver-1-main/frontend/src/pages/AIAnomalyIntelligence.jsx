/**
 * AIAnomalyIntelligence — AI anomaly scoring and pattern intelligence page.
 * Shows AI model cards, STIL/WGL anomaly charts, score scatter, and enriched failure table.
 */
import { useMemo } from 'react'
import { Brain, BarChart2, AlertTriangle, Zap } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ScatterChart, Scatter,
  ZAxis, LineChart, Line, ReferenceLine
} from 'recharts'
import PageHeader from '../components/Layout/PageHeader'
import MetricCard from '../components/Layout/MetricCard'
import GlassCard from '../components/Layout/GlassCard'
import DataTable from '../components/Layout/DataTable'
import { CardSkeleton } from '../components/Layout/LoadingSkeleton'
import useApiData from '../hooks/useApiData'
import { fetchSTILAIPatterns, fetchWGLAIPatterns, fetchAIModelSummary, fetchAIEnrichedFailures } from '../api/endpoints'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(139,92,246,0.3)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1 truncate max-w-[200px]">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color ?? '#8b5cf6' }} className="font-mono font-bold">{p.name}: {typeof p.value === 'number' ? p.value.toFixed(4) : p.value}</p>
      ))}
    </div>
  )
}

/** Color cell by anomaly rate */
function anomalyColor(rate) {
  if (!rate) return '#3b82f6'
  if (rate > 0.5) return '#ef4444'
  if (rate > 0.2) return '#f59e0b'
  return '#8b5cf6'
}

export default function AIAnomalyIntelligence() {
  const { data: stilAI, loading: stilLoading } = useApiData(fetchSTILAIPatterns)
  const { data: wglAI,  loading: wglLoading  } = useApiData(fetchWGLAIPatterns)
  const { data: aiModel }                      = useApiData(fetchAIModelSummary)
  const { data: enriched }                     = useApiData(() => fetchAIEnrichedFailures(500, 0))

  const stilPats   = stilAI?.data ?? []
  const wglPats    = wglAI?.data  ?? []
  const modelData  = aiModel?.data ?? []
  const enrichedData = enriched?.data ?? []

  // KPI aggregations
  const totalStilAnomalies = useMemo(() => stilPats.reduce((s, p) => s + (p.ai_anomaly_count ?? 0), 0), [stilPats])
  const totalWglAnomalies  = useMemo(() => wglPats.reduce((s, p) => s + (p.wgl_ai_anomaly_count ?? 0), 0), [wglPats])
  const avgStilRate = useMemo(() => stilPats.length > 0
    ? (stilPats.reduce((s, p) => s + (p.ai_anomaly_rate ?? 0), 0) / stilPats.length).toFixed(4)
    : 0, [stilPats])
  const avgWglRate = useMemo(() => wglPats.length > 0
    ? (wglPats.reduce((s, p) => s + (p.wgl_ai_anomaly_rate ?? 0), 0) / wglPats.length).toFixed(4)
    : 0, [wglPats])

  // Anomaly score line data from enriched failures
  const scoreTimeline = useMemo(() => {
    return enrichedData.slice(0, 60).map((r, i) => ({
      idx: i,
      score: r.max_ai_anomaly_score ?? 0,
      avg: r.avg_ai_anomaly_score ?? 0,
    }))
  }, [enrichedData])

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Anomaly Intelligence"
        subtitle="Isolation Forest anomaly scoring across STIL and WGL test vectors"
        icon={Brain}
        accent="violet"
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="STIL Anomalies"    value={totalStilAnomalies} icon={Brain}        accent="violet" />
        <MetricCard label="WGL Anomalies"     value={totalWglAnomalies}  icon={Brain}        accent="blue"   />
        <MetricCard label="STIL Anomaly Rate" value={parseFloat(avgStilRate)} icon={AlertTriangle} accent="amber" decimals={4} />
        <MetricCard label="Enriched Failures" value={enriched?.total ?? 0} icon={Zap}        accent="cyan"   />
      </div>

      {/* AI Model Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {modelData.map((m, i) => (
          <GlassCard key={i} glow="violet" padding>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[rgba(139,92,246,0.12)] border border-[rgba(139,92,246,0.2)] flex items-center justify-center">
                <Brain size={14} className="text-[#8b5cf6]" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-200">{m.ai_source ?? 'AI Source'}</p>
                <p className="text-[10px] text-slate-500 font-mono">{m.model ?? 'Isolation Forest'}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-slate-500">Rows Analyzed</p>
                <p className="text-[#00f5ff] font-mono font-bold">{m.rows_analyzed ?? '—'}</p>
              </div>
              <div>
                <p className="text-slate-500">Anomalies</p>
                <p className="text-[#ef4444] font-mono font-bold">{m.anomalies_found ?? '—'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-slate-500 mb-1">Main Insight</p>
                <p className="text-slate-300 leading-relaxed">{m.main_insight ?? '—'}</p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* STIL anomaly bar */}
      <GlassCard glow="violet" padding>
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 size={15} className="text-[#8b5cf6]" />
          <span className="text-sm font-semibold text-slate-200">STIL AI Anomaly Count by Pattern</span>
        </div>
        {stilLoading ? <CardSkeleton /> : stilPats.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={stilPats} margin={{ top: 4, right: 16, left: -10, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="pattern_label" tick={{ fill: '#64748b', fontSize: 9 }} angle={-45} textAnchor="end" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="ai_anomaly_count" radius={[4, 4, 0, 0]}>
                {stilPats.map((p, i) => (
                  <Cell key={i} fill={anomalyColor(p.ai_anomaly_rate)} fillOpacity={0.85} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No STIL anomaly data</div>}
      </GlassCard>

      {/* WGL anomaly bar + Anomaly score timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="blue" padding>
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#3b82f6]" />
            <span className="text-sm font-semibold text-slate-200">WGL AI Anomaly Count (Top 25)</span>
          </div>
          {wglLoading ? <CardSkeleton /> : wglPats.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={wglPats.slice(0, 25)} margin={{ top: 4, right: 16, left: -10, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="pattern_label" tick={{ fill: '#64748b', fontSize: 9 }} angle={-45} textAnchor="end" />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="wgl_ai_anomaly_count" radius={[4, 4, 0, 0]}>
                  {wglPats.slice(0, 25).map((p, i) => (
                    <Cell key={i} fill={anomalyColor(p.wgl_ai_anomaly_rate)} fillOpacity={0.85} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No WGL anomaly data</div>}
        </GlassCard>

        {/* Anomaly score timeline */}
        <GlassCard glow="cyan" padding>
          <div className="flex items-center gap-2 mb-4">
            <Zap size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">Anomaly Score Trend (first 60 failures)</span>
          </div>
          {scoreTimeline.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={scoreTimeline} margin={{ top: 4, right: 16, left: -10, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="idx" tick={{ fill: '#64748b', fontSize: 9 }} />
                <YAxis tick={{ fill: '#64748b', fontSize: 9 }} domain={[0, 1]} />
                <Tooltip content={<CustomTooltip />} />
                <ReferenceLine y={0.5} stroke="rgba(245,158,11,0.4)" strokeDasharray="4 4" />
                <Line type="monotone" dataKey="score" stroke="#ef4444" strokeWidth={1.5} dot={false} name="Max Score" />
                <Line type="monotone" dataKey="avg" stroke="#00f5ff" strokeWidth={1.5} dot={false} name="Avg Score" />
              </LineChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No score data</div>}
        </GlassCard>
      </div>

      {/* Enriched failures table */}
      <GlassCard glow="violet" padding>
        <div className="flex items-center gap-2 mb-4">
          <Brain size={15} className="text-[#8b5cf6]" />
          <span className="text-sm font-semibold text-slate-200">AI-Enriched Failure Records</span>
          <span className="ml-auto text-[10px] text-slate-500 font-mono">{enriched?.total ?? 0} total</span>
        </div>
        <DataTable data={enrichedData} pageSize={15} compact />
      </GlassCard>
    </div>
  )
}
