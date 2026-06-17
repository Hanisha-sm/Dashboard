/**
 * PrivacyLearning — Privacy-safe customer learning modes page.
 * Shows same-design vs cross-design recommendation comparison.
 */
import { Shield, Lock, Users, BarChart2 } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, Cell
} from 'recharts'
import { useMemo } from 'react'
import PageHeader from '../components/Layout/PageHeader'
import GlassCard from '../components/Layout/GlassCard'
import DataTable from '../components/Layout/DataTable'
import { CardSkeleton } from '../components/Layout/LoadingSkeleton'
import useApiData from '../hooks/useApiData'
import { fetchAIRecommSame, fetchAIRecommCross } from '../api/endpoints'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(16,185,129,0.2)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1 truncate max-w-[200px]">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="font-mono font-bold">{p.name}: {typeof p.value === 'number' ? p.value.toFixed(4) : p.value}</p>
      ))}
    </div>
  )
}

const MODES = [
  {
    key: 'same',
    label: 'Same-Design Learning',
    icon: Lock,
    accent: '#00f5ff',
    glow: 'cyan',
    description: 'Uses only historical data from the same customer and same design. Maximum privacy — no cross-design data leakage.',
    badge: 'STRICT MODE',
  },
  {
    key: 'cross',
    label: 'Cross-Design Learning',
    icon: Users,
    accent: '#10b981',
    glow: 'green',
    description: 'Uses other designs from the same customer only when explicitly enabled. Improves model coverage while maintaining customer isolation.',
    badge: 'EXTENDED MODE',
  },
]

export default function PrivacyLearning() {
  const { data: sameData, loading: sameLoading } = useApiData(fetchAIRecommSame)
  const { data: crossData, loading: crossLoading } = useApiData(fetchAIRecommCross)

  const sameRows  = sameData?.data  ?? []
  const crossRows = crossData?.data ?? []

  // Combined comparison chart data — merge on pattern_label
  const comparisonData = useMemo(() => {
    const map = {}
    sameRows.forEach(r => {
      map[r.pattern_label] = {
        pattern_label: r.pattern_label,
        same_score: r.ai_enhanced_priority_score ?? 0,
        cross_score: 0,
      }
    })
    crossRows.forEach(r => {
      if (map[r.pattern_label]) {
        map[r.pattern_label].cross_score = r.ai_enhanced_priority_score ?? 0
      } else {
        map[r.pattern_label] = {
          pattern_label: r.pattern_label,
          same_score: 0,
          cross_score: r.ai_enhanced_priority_score ?? 0,
        }
      }
    })
    return Object.values(map)
  }, [sameRows, crossRows])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Privacy & Learning"
        subtitle="Privacy-safe customer learning boundaries — same-design vs cross-design modes"
        icon={Shield}
        accent="cyan"
      />

      {/* Mode explainer cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MODES.map(mode => (
          <GlassCard key={mode.key} glow={mode.glow} padding>
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ background: `${mode.accent}15`, border: `1px solid ${mode.accent}30` }}
              >
                <mode.icon size={18} style={{ color: mode.accent }} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-semibold text-slate-100">{mode.label}</h3>
                  <span
                    className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full"
                    style={{ background: `${mode.accent}15`, color: mode.accent, border: `1px solid ${mode.accent}30` }}
                  >
                    {mode.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{mode.description}</p>
              </div>
            </div>

            {/* Metric row */}
            <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.06)] grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-slate-500 mb-0.5">Patterns Covered</p>
                <p className="font-mono font-bold" style={{ color: mode.accent }}>
                  {mode.key === 'same' ? sameRows.length : crossRows.length}
                </p>
              </div>
              <div>
                <p className="text-slate-500 mb-0.5">Data Isolation</p>
                <p className="font-mono font-bold text-[#10b981]">
                  {mode.key === 'same' ? 'Full' : 'Customer-level'}
                </p>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Comparison bar chart */}
      <GlassCard glow="cyan" padding>
        <div className="flex items-center gap-2 mb-4">
          <BarChart2 size={15} className="text-[#00f5ff]" />
          <span className="text-sm font-semibold text-slate-200">Priority Score Comparison: Same vs Cross Design</span>
        </div>
        {sameLoading || crossLoading ? <CardSkeleton /> : comparisonData.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={comparisonData} margin={{ top: 4, right: 16, left: -10, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="pattern_label" tick={{ fill: '#64748b', fontSize: 9 }} angle={-45} textAnchor="end" />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend formatter={v => <span className="text-xs text-slate-400">{v}</span>} iconSize={8} />
              <Bar dataKey="same_score"  name="Same Design"  fill="#00f5ff" fillOpacity={0.75} radius={[3, 3, 0, 0]} />
              <Bar dataKey="cross_score" name="Cross Design" fill="#10b981" fillOpacity={0.75} radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No comparison data</div>}
      </GlassCard>

      {/* Side-by-side tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="cyan" padding>
          <div className="flex items-center gap-2 mb-4">
            <Lock size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">Same-Design Recommendations</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{sameRows.length} rows</span>
          </div>
          {sameLoading ? <CardSkeleton /> : <DataTable data={sameRows} pageSize={15} compact />}
        </GlassCard>

        <GlassCard glow="green" padding>
          <div className="flex items-center gap-2 mb-4">
            <Users size={15} className="text-[#10b981]" />
            <span className="text-sm font-semibold text-slate-200">Cross-Design Recommendations</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{crossRows.length} rows</span>
          </div>
          {crossLoading ? <CardSkeleton /> : <DataTable data={crossRows} pageSize={15} compact />}
        </GlassCard>
      </div>
    </div>
  )
}
