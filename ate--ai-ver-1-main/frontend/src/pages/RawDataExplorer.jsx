/**
 * RawDataExplorer — Browse any of the 16 available datasets with search + sort + pagination.
 */
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, ChevronDown } from 'lucide-react'
import PageHeader from '../components/Layout/PageHeader'
import GlassCard from '../components/Layout/GlassCard'
import DataTable from '../components/Layout/DataTable'
import { CardSkeleton } from '../components/Layout/LoadingSkeleton'
import useApiData from '../hooks/useApiData'
import { fetchRawDataset, fetchDatasets } from '../api/endpoints'

export default function RawDataExplorer() {
  const { data: datasetsData } = useApiData(fetchDatasets)
  const [selectedKey, setSelectedKey] = useState('input_file_summary')
  const [open, setOpen] = useState(false)

  const { data: rawData, loading } = useApiData(
    () => fetchRawDataset(selectedKey, 500, 0),
    [selectedKey]
  )

  const datasets = datasetsData?.datasets ?? []
  const selectedDataset = datasets.find(d => d.key === selectedKey)
  const rows    = rawData?.data    ?? []
  const columns = rawData?.columns ?? []

  return (
    <div className="space-y-6">
      <PageHeader
        title="Raw Data Explorer"
        subtitle="Browse, filter, and sort any of the 16 available datasets"
        icon={Database}
        accent="blue"
      />

      {/* Dataset selector */}
      <GlassCard glow="blue" padding>
        <div className="flex items-center gap-3 mb-2">
          <Database size={15} className="text-[#3b82f6]" />
          <span className="text-sm font-semibold text-slate-200">Select Dataset</span>
        </div>

        {/* Custom dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] hover:border-[rgba(59,130,246,0.3)] transition-colors text-sm text-slate-200"
          >
            <div className="flex items-center gap-3">
              <span className="text-[#3b82f6] font-mono text-xs">{selectedKey}</span>
              {selectedDataset && (
                <span className="text-slate-500 text-xs">{selectedDataset.rows} rows · {selectedDataset.columns.length} cols</span>
              )}
            </div>
            <ChevronDown size={14} className={`text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>

          {open && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-1 rounded-lg bg-[#0d1526] border border-[rgba(255,255,255,0.08)] shadow-2xl z-50 overflow-hidden max-h-80 overflow-y-auto"
            >
              {datasets.map(ds => (
                <button
                  key={ds.key}
                  onClick={() => { setSelectedKey(ds.key); setOpen(false) }}
                  className={`w-full flex items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-[rgba(59,130,246,0.08)] transition-colors ${selectedKey === ds.key ? 'bg-[rgba(59,130,246,0.1)] text-[#3b82f6]' : 'text-slate-300'}`}
                >
                  <span className="font-mono">{ds.key}</span>
                  <span className="text-xs text-slate-500">{ds.rows}r · {ds.columns.length}c</span>
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Selected dataset info pills */}
        {selectedDataset && (
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedDataset.columns.map(col => (
              <span key={col} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[rgba(59,130,246,0.06)] border border-[rgba(59,130,246,0.12)] text-slate-400">
                {col}
              </span>
            ))}
          </div>
        )}
      </GlassCard>

      {/* Data table */}
      <GlassCard glow="blue" padding>
        <div className="flex items-center gap-2 mb-4">
          <Database size={15} className="text-[#3b82f6]" />
          <span className="text-sm font-semibold text-slate-200">{selectedKey}</span>
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-[10px] text-slate-500 font-mono">{rawData?.total ?? 0} total rows</span>
            <span className="text-[10px] text-slate-500 font-mono">{columns.length} cols</span>
          </div>
        </div>
        {loading ? <CardSkeleton rows={8} height="h-8" /> : <DataTable data={rows} columns={columns.length > 0 ? columns : undefined} pageSize={25} compact />}
      </GlassCard>
    </div>
  )
}
