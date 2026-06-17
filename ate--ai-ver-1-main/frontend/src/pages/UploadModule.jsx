/**
 * UploadModule — Professional STIL / WGL / SPF file upload with drag & drop,
 * upload progress, parsing status, and AI analysis status.
 */
import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, FileText, CheckCircle2, AlertTriangle, X, CloudUpload,
  Zap, Brain, Activity, Clock
} from 'lucide-react'
import api from '../api/index'

const FILE_TYPES = {
  stil: { label: 'STIL', color: '#4f8ef7', desc: 'Scan Test Interchange Language — scan test vectors & patterns' },
  wgl:  { label: 'WGL',  color: '#10b981', desc: 'Waveform Generation Language — ATE waveform definitions' },
  spf:  { label: 'SPF',  color: '#8b5cf6', desc: 'Scan Program File — scan chain and flip-flop mappings' },
}

const PARSE_STEPS = [
  { id: 'upload',  label: 'File Uploaded',       icon: Upload },
  { id: 'parse',   label: 'Parsing Structure',   icon: FileText },
  { id: 'extract', label: 'Extracting Features', icon: Zap },
  { id: 'ai',      label: 'AI Analysis',         icon: Brain },
  { id: 'done',    label: 'Complete',             icon: CheckCircle2 },
]

function UploadZone({ onFiles, dragging, setDragging }) {
  const inputRef = useRef()

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const files = Array.from(e.dataTransfer.files)
    if (files.length) onFiles(files)
  }

  return (
    <motion.div
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      animate={{
        borderColor: dragging ? 'rgba(79,142,247,0.5)' : 'rgba(255,255,255,0.08)',
        background: dragging ? 'rgba(79,142,247,0.06)' : 'rgba(255,255,255,0.02)',
      }}
      className="border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all hover:border-[#4f8ef7]/30 hover:bg-[#4f8ef7]/03"
    >
      <input
        ref={inputRef}
        type="file"
        multiple
        className="hidden"
        accept=".stil,.wgl,.spf,.csv,.gz,.zip,.txt"
        onChange={(e) => onFiles(Array.from(e.target.files))}
      />
      <motion.div
        animate={{ scale: dragging ? 1.12 : 1 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="w-14 h-14 rounded-2xl bg-[#4f8ef7]/10 border border-[#4f8ef7]/20 flex items-center justify-center">
          <CloudUpload size={26} className="text-[#4f8ef7]" />
        </div>
        <div>
          <p className="text-[15px] font-semibold text-slate-200">
            {dragging ? 'Drop files here' : 'Drag & drop test files'}
          </p>
          <p className="text-[12px] text-slate-500 mt-1">
            Supports STIL, WGL, SPF, CSV, ZIP, GZ — or click to browse
          </p>
        </div>
        <div className="flex gap-2 mt-1">
          {Object.entries(FILE_TYPES).map(([ext, cfg]) => (
            <span
              key={ext}
              className="text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold"
              style={{ background: `${cfg.color}14`, color: cfg.color, border: `1px solid ${cfg.color}25` }}
            >
              .{ext}
            </span>
          ))}
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold bg-white/[0.06] text-slate-400 border border-white/[0.08]">
            .zip .gz
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ProgressStep({ step, status, delay }) {
  const Icon = step.icon
  const done = status === 'done'
  const active = status === 'active'
  const pending = status === 'pending'

  return (
    <div className="flex items-center gap-3">
      <motion.div
        initial={{ scale: 0.8, opacity: 0.4 }}
        animate={{
          scale: active ? 1.1 : 1,
          opacity: pending ? 0.3 : 1,
        }}
        className="w-8 h-8 rounded-full flex items-center justify-center border"
        style={{
          background: done ? '#10b981' + '20' : active ? '#4f8ef7' + '15' : 'rgba(255,255,255,0.04)',
          borderColor: done ? '#10b981' + '40' : active ? '#4f8ef7' + '35' : 'rgba(255,255,255,0.06)',
        }}
      >
        {active ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <Activity size={14} className="text-[#4f8ef7]" />
          </motion.div>
        ) : (
          <Icon size={14} style={{ color: done ? '#10b981' : pending ? '#475569' : '#e2e8f0' }} />
        )}
      </motion.div>
      <span
        className="text-[12px] font-medium"
        style={{ color: done ? '#10b981' : active ? '#e2e8f0' : '#475569' }}
      >
        {step.label}
      </span>
      {done && <CheckCircle2 size={13} className="text-[#10b981] ml-auto" />}
      {active && <span className="text-[10px] text-[#4f8ef7] ml-auto font-mono animate-pulse">Processing…</span>}
    </div>
  )
}

function UploadCard({ file, result, error, progress, stepIdx, onRemove }) {
  const ext = file.name.split('.').pop().toLowerCase()
  const cfg = FILE_TYPES[ext] ?? { label: ext.toUpperCase(), color: '#64748b', desc: 'Unknown file type' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="card-premium p-5"
    >
      {/* File header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${cfg.color}14`, border: `1px solid ${cfg.color}25` }}>
          <FileText size={18} style={{ color: cfg.color }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-slate-200 truncate">{file.name}</div>
          <div className="text-[11px] text-slate-500">{cfg.desc} · {(file.size / 1024).toFixed(1)} KB</div>
        </div>
        <button onClick={onRemove} className="p-1.5 rounded-lg hover:bg-white/[0.06] text-slate-600 hover:text-slate-300 transition-all">
          <X size={14} />
        </button>
      </div>

      {/* Progress bar */}
      {progress > 0 && (
        <div className="mb-4">
          <div className="flex justify-between text-[10px] mb-1.5">
            <span className="text-slate-500 font-mono">Upload Progress</span>
            <span className="font-bold" style={{ color: cfg.color }}>{Math.round(progress)}%</span>
          </div>
          <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full rounded-full"
              style={{ background: cfg.color }}
            />
          </div>
        </div>
      )}

      {/* Parse steps */}
      {progress > 0 && (
        <div className="space-y-2">
          {PARSE_STEPS.map((step, i) => (
            <ProgressStep
              key={step.id}
              step={step}
              status={i < stepIdx ? 'done' : i === stepIdx ? 'active' : 'pending'}
              delay={i * 0.05}
            />
          ))}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-[#ef4444]/08 border border-[#ef4444]/20 mt-3">
          <AlertTriangle size={14} className="text-[#ef4444] shrink-0" />
          <span className="text-[11px] text-[#ef4444]">{error}</span>
        </div>
      )}

      {/* Success result */}
      {result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 p-3.5 rounded-xl bg-[#10b981]/08 border border-[#10b981]/20"
        >
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 size={14} className="text-[#10b981]" />
            <span className="text-[12px] font-semibold text-[#10b981]">Analysis Complete</span>
            <span className="ml-auto text-[10px] text-slate-500 font-mono">ID: {result.analysis_id}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-[10px]">
            <div><span className="text-slate-500">File Type</span><div className="font-bold text-white">{result.file_type}</div></div>
            <div><span className="text-slate-500">Size</span><div className="font-bold text-white">{result.size_kb} KB</div></div>
            <div><span className="text-slate-500">Est. Analysis</span><div className="font-bold text-white">{result.estimated_sec}s</div></div>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">{result.message}</p>
        </motion.div>
      )}
    </motion.div>
  )
}

export default function UploadModule() {
  const [files, setFiles] = useState([])   // { file, progress, stepIdx, result, error }
  const [dragging, setDragging] = useState(false)

  const simulateUpload = useCallback(async (fileItem, idx) => {
    const formData = new FormData()
    formData.append('file', fileItem.file)

    // Simulate progress
    const steps = [10, 30, 55, 75, 90]
    for (let i = 0; i < steps.length; i++) {
      await new Promise(r => setTimeout(r, 400))
      setFiles(prev => prev.map((f, fi) =>
        fi === idx ? { ...f, progress: steps[i], stepIdx: i } : f
      ))
    }

    try {
      const result = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      }).then(r => r.data)

      await new Promise(r => setTimeout(r, 300))
      setFiles(prev => prev.map((f, fi) =>
        fi === idx ? { ...f, progress: 100, stepIdx: 4, result } : f
      ))
    } catch (e) {
      const msg = e?.response?.data?.detail ?? 'Upload failed. Please try again.'
      setFiles(prev => prev.map((f, fi) =>
        fi === idx ? { ...f, error: msg, progress: 100, stepIdx: -1 } : f
      ))
    }
  }, [])

  const handleFiles = useCallback((newFiles) => {
    const items = newFiles.map(file => ({ file, progress: 0, stepIdx: -1, result: null, error: null }))
    setFiles(prev => {
      const startIdx = prev.length
      const next = [...prev, ...items]
      items.forEach((_, i) => {
        setTimeout(() => simulateUpload(items[i], startIdx + i), i * 300)
      })
      return next
    })
  }, [simulateUpload])

  const removeFile = (idx) => setFiles(prev => prev.filter((_, i) => i !== idx))

  return (
    <div className="px-6 py-5 space-y-5">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-xl bg-[#10b981]/12 border border-[#10b981]/25 flex items-center justify-center">
            <Upload size={16} className="text-[#10b981]" />
          </div>
          <h1 className="text-[20px] font-bold text-white">Upload Test Files</h1>
        </div>
        <p className="text-[13px] text-slate-500">
          Upload STIL, WGL, or SPF files for automatic AI parsing, feature extraction, and anomaly analysis.
        </p>
      </motion.div>

      {/* Supported formats info */}
      <div className="grid grid-cols-3 gap-3">
        {Object.entries(FILE_TYPES).map(([ext, cfg], i) => (
          <motion.div
            key={ext}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="card-premium p-4"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: `${cfg.color}14`, border: `1px solid ${cfg.color}25` }}>
                <FileText size={15} style={{ color: cfg.color }} />
              </div>
              <span className="text-[14px] font-bold" style={{ color: cfg.color }}>.{ext.toUpperCase()}</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">{cfg.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Drop zone */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="card-premium p-4"
      >
        <UploadZone onFiles={handleFiles} dragging={dragging} setDragging={setDragging} />
      </motion.div>

      {/* Upload queue */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[13px] font-semibold text-slate-200">Upload Queue ({files.length})</h3>
              {files.every(f => f.result || f.error) && (
                <button
                  onClick={() => setFiles([])}
                  className="text-[11px] text-slate-500 hover:text-slate-300 transition-colors"
                >
                  Clear All
                </button>
              )}
            </div>
            {files.map((item, i) => (
              <UploadCard
                key={i}
                file={item.file}
                result={item.result}
                error={item.error}
                progress={item.progress}
                stepIdx={item.stepIdx}
                onRemove={() => removeFile(i)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
