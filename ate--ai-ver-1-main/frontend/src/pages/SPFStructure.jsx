/**
 * SPFStructure — Scan chain & flop analysis page.
 * Shows chain count, flop distribution, imbalance visualization, and SVG chain diagram.
 */
import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { GitBranch, Cpu, BarChart2 } from 'lucide-react'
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
import { fetchSPFFlops, fetchSPFChains } from '../api/endpoints'

const CHAIN_COLORS = ['#00f5ff', '#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ec4899']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-[rgba(10,15,30,0.95)] border border-[rgba(0,245,255,0.2)] rounded-lg px-3 py-2 text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-[#00f5ff] font-mono font-bold">{payload[0].value} flops</p>
    </div>
  )
}

/** SVG scan chain flow diagram */
function ChainFlowDiagram({ flopsPerChain = [] }) {
  const max = Math.max(...flopsPerChain.map(c => c.flop_count), 1)
  const BAR_H = 28, GAP = 8, LABEL_W = 120, MAX_BAR = 260

  return (
    <div className="overflow-x-auto">
      <svg
        width={LABEL_W + MAX_BAR + 80}
        height={flopsPerChain.length * (BAR_H + GAP) + 20}
        className="text-xs font-mono"
      >
        {flopsPerChain.map((chain, i) => {
          const barW = (chain.flop_count / max) * MAX_BAR
          const y = i * (BAR_H + GAP) + 8
          const color = CHAIN_COLORS[i % CHAIN_COLORS.length]
          return (
            <g key={chain.chain_name}>
              {/* Chain name label */}
              <text x={0} y={y + BAR_H / 2 + 4} fill="#94a3b8" fontSize={11}>
                {String(chain.chain_name).slice(0, 16)}
              </text>
              {/* Background bar */}
              <rect x={LABEL_W} y={y} width={MAX_BAR} height={BAR_H} rx={4} fill="rgba(255,255,255,0.03)" />
              {/* Data bar */}
              <rect x={LABEL_W} y={y} width={barW} height={BAR_H} rx={4} fill={color} fillOpacity={0.7} />
              {/* Glow line on top */}
              <rect x={LABEL_W} y={y} width={barW} height={2} rx={1} fill={color} />
              {/* Value */}
              <text x={LABEL_W + barW + 8} y={y + BAR_H / 2 + 4} fill={color} fontSize={11} fontWeight="600">
                {chain.flop_count}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

export default function SPFStructure() {
  const { data: flopsData, loading: flopsLoading } = useApiData(fetchSPFFlops)
  const { data: chainsData, loading: chainsLoading } = useApiData(fetchSPFChains)

  const flopsPerChain = flopsData?.flops_per_chain ?? []
  const chains        = chainsData?.data ?? []
  const flops         = flopsData?.data  ?? []

  const stats = useMemo(() => {
    if (!flopsPerChain.length) return {}
    const counts = flopsPerChain.map(c => c.flop_count)
    return {
      maxChain: flopsPerChain.reduce((a, b) => a.flop_count > b.flop_count ? a : b, {}),
      minChain: flopsPerChain.reduce((a, b) => a.flop_count < b.flop_count ? a : b, {}),
      avg: (counts.reduce((s, v) => s + v, 0) / counts.length).toFixed(1),
      imbalance: Math.max(...counts) - Math.min(...counts),
    }
  }, [flopsPerChain])

  return (
    <div className="space-y-6">
      <PageHeader
        title="SPF Scan Chain Analysis"
        subtitle="Scan path structure, flop mapping, and chain imbalance visualization"
        icon={GitBranch}
      />

      {/* Metric cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <MetricCard label="Scan Chains"     value={chains.length}       icon={GitBranch} accent="cyan"   />
        <MetricCard label="Total Flops"     value={flops.length}        icon={Cpu}       accent="violet" />
        <MetricCard label="Avg Flops/Chain" value={parseFloat(stats.avg ?? 0)} icon={BarChart2} accent="blue" decimals={1} />
        <MetricCard label="Chain Imbalance" value={stats.imbalance ?? 0} icon={BarChart2} accent="amber" subtitle="max − min flops" />
      </div>

      {/* Bar chart + chain flow */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar chart */}
        <GlassCard glow="cyan" padding={true}>
          <div className="flex items-center gap-2 mb-5">
            <BarChart2 size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">Flop Count per Scan Chain</span>
          </div>
          {flopsLoading ? (
            <CardSkeleton />
          ) : flopsPerChain.length > 0 ? (
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={flopsPerChain} margin={{ top: 4, right: 16, left: -10, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="chain_name" tick={{ fill: '#64748b', fontSize: 10 }} angle={-35} textAnchor="end" />
                <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="flop_count" radius={[4, 4, 0, 0]}>
                  {flopsPerChain.map((_, i) => (
                    <Cell key={i} fill={CHAIN_COLORS[i % CHAIN_COLORS.length]} fillOpacity={0.8} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No chain data</div>
          )}
        </GlassCard>

        {/* Chain imbalance SVG */}
        <GlassCard glow="violet" padding={true}>
          <div className="flex items-center gap-2 mb-5">
            <GitBranch size={15} className="text-[#8b5cf6]" />
            <span className="text-sm font-semibold text-slate-200">Chain Length Comparison</span>
          </div>
          {flopsPerChain.length > 0 ? (
            <ChainFlowDiagram flopsPerChain={flopsPerChain} />
          ) : (
            <div className="h-52 flex items-center justify-center text-slate-600 text-sm">No data</div>
          )}
          {stats.imbalance > 0 && (
            <div className="mt-4 p-3 rounded-lg bg-[rgba(245,158,11,0.06)] border border-[rgba(245,158,11,0.2)]">
              <p className="text-xs text-[#f59e0b]">
                Chain imbalance: <span className="font-mono font-bold">{stats.imbalance} flops</span> difference between
                longest ({stats.maxChain?.chain_name}) and shortest ({stats.minChain?.chain_name}).
              </p>
            </div>
          )}
        </GlassCard>
      </div>

      {/* Data tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard glow="cyan" padding={true}>
          <div className="flex items-center gap-2 mb-4">
            <GitBranch size={15} className="text-[#00f5ff]" />
            <span className="text-sm font-semibold text-slate-200">SPF Scan Chains</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{chains.length} rows</span>
          </div>
          {chainsLoading ? <CardSkeleton /> : <DataTable data={chains} pageSize={15} compact />}
        </GlassCard>

        <GlassCard glow="blue" padding={true}>
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={15} className="text-[#3b82f6]" />
            <span className="text-sm font-semibold text-slate-200">SPF Flop Mapping</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">{flops.length} rows</span>
          </div>
          {flopsLoading ? <CardSkeleton /> : <DataTable data={flops} pageSize={15} compact />}
        </GlassCard>
      </div>
    </div>
  )
}
