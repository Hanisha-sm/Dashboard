/**
 * STILAnalysis — STIL pattern, vector, and scan channel analysis page.
 */
import { FileText, Hash, Layers, BarChart2 } from 'lucide-react'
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
import { fetchSTILVectors, fetchSTILChannels } from '../api/endpoints'

const BAR_COLORS = ['#00f5ff', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#ef4444']
const PIE_COLORS = ['#00f5ff', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(0,245,255,0.2)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1 truncate max-w-[160px]">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-mono font-bold">{p.name}: {p.value}</p>
      ))}
    </div>
  )
}

export default function STILAnalysis() {
  const { data: vectorData, loading } = useApiData(() => fetchSTILVectors(1000, 0))
  const { data: channelData }         = useApiData(fetchSTILChannels)

  const vectors  = vectorData?.data                    ?? []
  const channels = channelData?.data                   ?? []
  const vTypeDist = vectorData?.vector_type_distribution ?? []
  const patCounts = vectorData?.pattern_counts          ?? []

  const patternLabels  = vectorData?.total ?? 0
  const vectorTypes    = vTypeDist.length

  return (
    <div className="space-y-6">
      <PageHeader
        title="STIL Analysis"
        subtitle="Standard Test Interface Language — pattern, vector, and scan channel analysis"
        icon={FileText}
        accent="blue"
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Total Vector Rows"  value={vectorData?.total ?? 0}  icon={Layers}   accent="cyan"   />
        <MetricCard label="Scan Channels"      value={channels.length}          icon={Hash}     accent="blue"   />
        <MetricCard label="Unique Patterns"    value={patCounts.length}         icon={FileText} accent="violet" />
        <MetricCard label="Vector Types"       value={vectorTypes}              icon={BarChart2} accent="green"  />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vector type bar */}
        <GlassCard glow="cyan" padding>
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">Vector Type Distribution</span>
          </div>
          {loading ? <CardSkeleton /> : vTypeDist.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={vTypeDist} margin={{ top: 4, right: 16, left: -10, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="vector_type" tick={{ fill: '#64748b', fontSize: 10 }} angle={-30} textAnchor="end" />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {vTypeDist.map((_, i) => <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} fillOpacity={0.8} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No data</div>}
        </GlassCard>

        {/* Vector type pie */}
        <GlassCard glow="violet" padding>
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#8b5cf6]" />
            <span className="text-sm font-semibold text-slate-200">Vector Type Breakdown</span>
          </div>
          {loading ? <CardSkeleton /> : vTypeDist.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={vTypeDist} dataKey="count" nameKey="vector_type" cx="50%" cy="50%" outerRadius={80} paddingAngle={3}>
                  {vTypeDist.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend formatter={v => <span className="text-xs text-slate-400">{v}</span>} iconSize={8} />
              </PieChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No data</div>}
        </GlassCard>
      </div>

      {/* Pattern counts bar */}
      <GlassCard glow="blue" padding>
        <div className="flex items-center gap-2 mb-4">
          <FileText size={15} className="text-[#3b82f6]" />
          <span className="text-sm font-semibold text-slate-200">STIL Pattern Vector Count (Top 30)</span>
        </div>
        {loading ? <CardSkeleton /> : patCounts.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={patCounts} margin={{ top: 4, right: 16, left: -10, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="pattern_label" tick={{ fill: '#64748b', fontSize: 9 }} angle={-45} textAnchor="end" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#3b82f6" fillOpacity={0.8} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No pattern data</div>}
      </GlassCard>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="cyan" padding>
          <div className="flex items-center gap-2 mb-4">
            <Hash size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">Scan Channel Map</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{channels.length} rows</span>
          </div>
          <DataTable data={channels} pageSize={15} compact />
        </GlassCard>

        <GlassCard glow="blue" padding>
          <div className="flex items-center gap-2 mb-4">
            <Layers size={15} className="text-[#3b82f6]" />
            <span className="text-sm font-semibold text-slate-200">STIL Vector Records (sample)</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{vectors.length} shown</span>
          </div>
          <DataTable data={vectors} pageSize={15} compact />
        </GlassCard>
      </div>
    </div>
  )
}
