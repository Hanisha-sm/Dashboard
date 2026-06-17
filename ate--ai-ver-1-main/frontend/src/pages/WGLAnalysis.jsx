/**
 * WGLAnalysis — WGL Tester Vector / MBIST-IJTAG analysis page.
 */
import { Cpu, Hash, BarChart2 } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell
} from 'recharts'
import PageHeader from '../components/Layout/PageHeader'
import MetricCard from '../components/Layout/MetricCard'
import GlassCard from '../components/Layout/GlassCard'
import DataTable from '../components/Layout/DataTable'
import { CardSkeleton } from '../components/Layout/LoadingSkeleton'
import useApiData from '../hooks/useApiData'
import { fetchWGLVectors, fetchWGLAIPatterns } from '../api/endpoints'

const BAR_COLORS = ['#3b82f6', '#8b5cf6', '#00f5ff', '#10b981', '#f59e0b', '#ec4899', '#ef4444']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(59,130,246,0.2)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1 truncate max-w-[180px]">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color ?? '#3b82f6' }} className="font-mono font-bold">{p.name}: {p.value}</p>
      ))}
    </div>
  )
}

export default function WGLAnalysis() {
  const { data: vectorData, loading } = useApiData(() => fetchWGLVectors(1000, 0))
  const { data: aiPatterns }          = useApiData(fetchWGLAIPatterns)

  const vectors    = vectorData?.data          ?? []
  const patCounts  = vectorData?.pattern_counts ?? []
  const lenDist    = vectorData?.length_distribution ?? []
  const aiPats     = aiPatterns?.data          ?? []

  const uniquePatterns = patCounts.length
  const uniqueLengths  = lenDist.length

  return (
    <div className="space-y-6">
      <PageHeader
        title="WGL Analysis"
        subtitle="WGL Tester Vector / MBIST-IJTAG analysis and pattern intelligence"
        icon={Cpu}
        accent="blue"
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="WGL Vector Rows"   value={vectorData?.total ?? 0} icon={Cpu}       accent="blue"   />
        <MetricCard label="Unique Patterns"   value={uniquePatterns}          icon={Hash}      accent="cyan"   />
        <MetricCard label="Vector Lengths"    value={uniqueLengths}           icon={BarChart2} accent="violet" />
        <MetricCard label="AI Pattern Rows"   value={aiPats.length}           icon={BarChart2} accent="green"  />
      </div>

      {/* Top patterns bar */}
      <GlassCard glow="blue" padding>
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 size={15} className="text-[#3b82f6]" />
          <span className="text-sm font-semibold text-slate-200">Top 25 Patterns by Vector Count</span>
        </div>
        {loading ? <CardSkeleton /> : patCounts.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={patCounts.slice(0, 25)} margin={{ top: 4, right: 16, left: -10, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="pattern_label" tick={{ fill: '#64748b', fontSize: 9 }} angle={-45} textAnchor="end" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {patCounts.slice(0, 25).map((_, i) => (
                  <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} fillOpacity={0.8} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No pattern data</div>}
      </GlassCard>

      {/* Vector length distribution */}
      <GlassCard glow="violet" padding>
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 size={15} className="text-[#8b5cf6]" />
          <span className="text-sm font-semibold text-slate-200">Vector Value Length Distribution</span>
        </div>
        {loading ? <CardSkeleton /> : lenDist.length > 0 ? (
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={lenDist} margin={{ top: 4, right: 16, left: -10, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="num_values" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="count" fill="#8b5cf6" fillOpacity={0.8} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="h-48 flex items-center justify-center text-slate-600 text-sm">No length data</div>}
      </GlassCard>

      {/* Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="blue" padding>
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={15} className="text-[#3b82f6]" />
            <span className="text-sm font-semibold text-slate-200">WGL Vector Records (sample)</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{vectors.length} shown</span>
          </div>
          <DataTable data={vectors} pageSize={15} compact />
        </GlassCard>

        <GlassCard glow="violet" padding>
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#8b5cf6]" />
            <span className="text-sm font-semibold text-slate-200">WGL AI Pattern Summary</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{aiPats.length} rows</span>
          </div>
          <DataTable data={aiPats} pageSize={15} compact />
        </GlassCard>
      </div>
    </div>
  )
}
