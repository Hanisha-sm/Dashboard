/**
 * FailureLocalization — Wafer map + failure hotspot analysis page.
 * Features an interactive SVG wafer map, animated hotspot pulses,
 * bar charts for SPF/STIL failures, and critical fault alerts panel.
 */
import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, MapPin, Cpu, BarChart2 } from 'lucide-react'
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
import { fetchSPFFailures, fetchSTILFailures } from '../api/endpoints'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(239,68,68,0.3)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1 truncate max-w-[200px]">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-[#ef4444] font-mono font-bold">{p.value} failures</p>
      ))}
    </div>
  )
}

/**
 * Interactive SVG wafer map.
 * Generates a circular die grid with color-coded defect density
 * based on failure location strings derived from STIL failures.
 */
function WaferMap({ stilFailures = [], spfFailures = [] }) {
  const [hoveredDie, setHoveredDie] = useState(null)

  // Build a location-to-count map from STIL failures
  const locationCounts = useMemo(() => {
    const map = {}
    stilFailures.forEach(f => {
      const loc = f.estimated_location ?? 'unknown'
      map[loc] = (map[loc] ?? 0) + 1
    })
    spfFailures.forEach(f => {
      const loc = f.flop_instance ?? f.chain_name ?? 'unknown'
      map[loc] = (map[loc] ?? 0) + 1
    })
    return map
  }, [stilFailures, spfFailures])

  const maxCount = Math.max(...Object.values(locationCounts), 1)

  // Generate wafer die grid (circular mask, 11×11 grid)
  const GRID = 11, CX = 220, CY = 220, R = 200, DIE_SIZE = 34, GAP = 4

  const dies = useMemo(() => {
    const list = []
    const locations = Object.keys(locationCounts)
    for (let row = 0; row < GRID; row++) {
      for (let col = 0; col < GRID; col++) {
        const x = -((GRID * (DIE_SIZE + GAP)) / 2) + col * (DIE_SIZE + GAP) + DIE_SIZE / 2
        const y = -((GRID * (DIE_SIZE + GAP)) / 2) + row * (DIE_SIZE + GAP) + DIE_SIZE / 2
        const dist = Math.sqrt(x * x + y * y)
        if (dist > R - DIE_SIZE) continue

        // Assign a failure count from real or synthetic data
        const locKey = locations[Math.abs(row * GRID + col) % Math.max(locations.length, 1)]
        const count  = locationCounts[locKey] ?? 0
        const density = count / maxCount

        list.push({ row, col, x: x + CX, y: y + CY, density, count, locKey })
      }
    }
    return list
  }, [locationCounts, maxCount])

  // Color: dark → amber → red based on density
  function dieColor(density) {
    if (density === 0) return 'rgba(255,255,255,0.04)'
    if (density < 0.2) return 'rgba(16,185,129,0.35)'
    if (density < 0.5) return 'rgba(245,158,11,0.5)'
    if (density < 0.8) return 'rgba(239,68,68,0.55)'
    return 'rgba(239,68,68,0.85)'
  }

  const totalDies = dies.length
  const faultyDies = dies.filter(d => d.density > 0).length

  return (
    <div className="flex flex-col items-center">
      <svg width={440} height={440} className="mx-auto">
        {/* Wafer outline */}
        <circle cx={CX} cy={CY} r={R} fill="rgba(255,255,255,0.02)" stroke="rgba(0,245,255,0.15)" strokeWidth={1.5} />
        {/* Notch */}
        <rect x={CX - 8} y={CY + R - 10} width={16} height={12} rx={2} fill="rgba(0,245,255,0.3)" />

        {/* Dies */}
        {dies.map((die, i) => (
          <g key={i} onMouseEnter={() => setHoveredDie(die)} onMouseLeave={() => setHoveredDie(null)}>
            <rect
              x={die.x - DIE_SIZE / 2}
              y={die.y - DIE_SIZE / 2}
              width={DIE_SIZE}
              height={DIE_SIZE}
              rx={2}
              fill={dieColor(die.density)}
              stroke={die.density > 0.5 ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.04)'}
              strokeWidth={0.5}
              className="cursor-pointer transition-all"
              style={{ filter: die.density > 0.7 ? 'drop-shadow(0 0 4px rgba(239,68,68,0.6))' : 'none' }}
            />
            {/* Hotspot pulse for high-density failures */}
            {die.density > 0.7 && (
              <circle
                cx={die.x}
                cy={die.y}
                r={DIE_SIZE * 0.35}
                fill="none"
                stroke="rgba(239,68,68,0.6)"
                strokeWidth={1}
                className="animate-ping"
                style={{ animationDuration: '2s' }}
              />
            )}
          </g>
        ))}

        {/* Tooltip overlay */}
        {hoveredDie && (
          <g>
            <rect
              x={Math.min(hoveredDie.x + 12, 340)}
              y={hoveredDie.y - 30}
              width={120}
              height={44}
              rx={6}
              fill="rgba(10,15,30,0.95)"
              stroke="rgba(239,68,68,0.3)"
              strokeWidth={1}
            />
            <text
              x={Math.min(hoveredDie.x + 20, 348)}
              y={hoveredDie.y - 14}
              fill="#94a3b8"
              fontSize={9}
            >
              {hoveredDie.locKey?.slice(0, 18) ?? 'die'}
            </text>
            <text
              x={Math.min(hoveredDie.x + 20, 348)}
              y={hoveredDie.y + 2}
              fill="#ef4444"
              fontSize={11}
              fontWeight="700"
              fontFamily="monospace"
            >
              {hoveredDie.count} failures
            </text>
          </g>
        )}
      </svg>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
        {[
          { color: 'rgba(255,255,255,0.1)', label: 'Clean' },
          { color: 'rgba(16,185,129,0.5)',  label: 'Low'   },
          { color: 'rgba(245,158,11,0.6)',  label: 'Med'   },
          { color: 'rgba(239,68,68,0.7)',   label: 'High'  },
        ].map(l => (
          <div key={l.label} className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-sm" style={{ background: l.color }} />
            <span>{l.label}</span>
          </div>
        ))}
        <span className="ml-4">Yield: <span className="text-[#10b981] font-mono">{totalDies > 0 ? (((totalDies - faultyDies) / totalDies) * 100).toFixed(1) : 0}%</span></span>
      </div>
    </div>
  )
}

export default function FailureLocalization() {
  const { data: spfData, loading: spfLoading }  = useApiData(fetchSPFFailures)
  const { data: stilData, loading: stilLoading } = useApiData(fetchSTILFailures)

  const spfFailures  = spfData?.data  ?? []
  const stilFailures = stilData?.data ?? []
  const locCounts    = stilData?.location_counts ?? []

  // SPF flop instance failure counts
  const spfFlopCounts = useMemo(() => {
    if (!spfFailures.length) return []
    const map = {}
    spfFailures.forEach(f => {
      const key = f.flop_instance ?? f.chain_name ?? 'unknown'
      map[key] = (map[key] ?? 0) + 1
    })
    return Object.entries(map).map(([k, v]) => ({ flop_instance: k, count: v }))
      .sort((a, b) => b.count - a.count).slice(0, 20)
  }, [spfFailures])

  // Top critical failures
  const criticalFaults = useMemo(() => {
    return [...spfFailures, ...stilFailures]
      .filter(f => f.failure_type || f.localization_status)
      .slice(0, 6)
  }, [spfFailures, stilFailures])

  return (
    <div className="space-y-6">
      <PageHeader
        title="Failure Localization"
        subtitle="Wafer map visualization, hotspot detection, and defect density analytics"
        icon={AlertTriangle}
        accent="violet"
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="SPF Failures"     value={spfFailures.length}  icon={AlertTriangle} accent="red"    />
        <MetricCard label="STIL Failures"    value={stilFailures.length} icon={AlertTriangle} accent="amber"  />
        <MetricCard label="Total Failures"   value={spfFailures.length + stilFailures.length} icon={MapPin} accent="violet" />
        <MetricCard label="Unique Locations" value={locCounts.length}    icon={MapPin}        accent="cyan"   />
      </div>

      {/* Wafer map + critical faults */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Wafer map */}
        <GlassCard glow="violet" padding className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <MapPin size={15} className="text-[#8b5cf6]" />
            <span className="text-sm font-semibold text-slate-200">Interactive Wafer Defect Map</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">hover for details</span>
          </div>
          <WaferMap stilFailures={stilFailures} spfFailures={spfFailures} />
        </GlassCard>

        {/* Critical fault alerts */}
        <GlassCard glow="red" padding>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={15} className="text-[#ef4444]" />
            <span className="text-sm font-semibold text-slate-200">Critical Fault Alerts</span>
          </div>
          <div className="space-y-2">
            {criticalFaults.length > 0 ? criticalFaults.map((f, i) => (
              <motion.div
                key={i}
                className="p-3 rounded-lg bg-[rgba(239,68,68,0.05)] border border-[rgba(239,68,68,0.15)]"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#ef4444] flex-shrink-0" />
                  <span className="text-[10px] text-[#ef4444] font-mono font-bold uppercase tracking-wider">
                    {f.failure_type ?? f.localization_status ?? 'Failure'}
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-mono truncate">
                  {f.flop_instance ?? f.estimated_location ?? f.channel_index ?? '—'}
                </p>
                {f.pattern_id && (
                  <p className="text-[10px] text-slate-600 mt-0.5">Pattern: {f.pattern_id}</p>
                )}
              </motion.div>
            )) : (
              <div className="text-slate-600 text-sm text-center py-8">No critical faults detected</div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Bar charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SPF flop failure hotspots */}
        <GlassCard glow="red" padding>
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={15} className="text-[#ef4444]" />
            <span className="text-sm font-semibold text-slate-200">SPF Exact Flop Failure Hotspots</span>
          </div>
          {spfLoading ? <CardSkeleton /> : spfFlopCounts.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={spfFlopCounts} margin={{ top: 4, right: 16, left: -10, bottom: 50 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="flop_instance" tick={{ fill: '#64748b', fontSize: 9 }} angle={-35} textAnchor="end" />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#ef4444" fillOpacity={0.75} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No SPF failure data</div>}
        </GlassCard>

        {/* STIL estimated failure locations */}
        <GlassCard glow="amber" padding>
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 size={15} className="text-[#f59e0b]" />
            <span className="text-sm font-semibold text-slate-200">STIL Estimated Failure Locations</span>
          </div>
          {stilLoading ? <CardSkeleton /> : locCounts.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={locCounts} margin={{ top: 4, right: 16, left: -10, bottom: 50 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="estimated_location" tick={{ fill: '#64748b', fontSize: 9 }} angle={-35} textAnchor="end" />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#f59e0b" fillOpacity={0.75} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No STIL failure data</div>}
        </GlassCard>
      </div>

      {/* Data tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="red" padding>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={15} className="text-[#ef4444]" />
            <span className="text-sm font-semibold text-slate-200">SPF Localized Failures</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{spfFailures.length} rows</span>
          </div>
          {spfLoading ? <CardSkeleton /> : <DataTable data={spfFailures} pageSize={15} compact />}
        </GlassCard>

        <GlassCard glow="amber" padding>
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={15} className="text-[#f59e0b]" />
            <span className="text-sm font-semibold text-slate-200">STIL Localized Failures</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{stilFailures.length} rows</span>
          </div>
          {stilLoading ? <CardSkeleton /> : <DataTable data={stilFailures} pageSize={15} compact />}
        </GlassCard>
      </div>
    </div>
  )
}
