/**
 * TopBar — Vibrant Turquoise & Cream theme.
 * Glassmorphism teal header, breadcrumbs, yellow AI ACTIVE badge, user avatar.
 */
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { Bell, ChevronRight, ChevronLeft, User } from 'lucide-react'

const ROUTE_NAMES = {
  '/':          'Overview',
  '/wafer':     'Wafer Analysis',
  '/chains':    'Chain Analysis',
  '/failure':   'Fault Analysis',
  '/prediction':'Prediction Engine',
  '/optimize':  'Optimization',
  '/patterns':  'Pattern Analysis',
  '/algorithm': 'Algorithm Advisor',
  '/explorer':  'Data Explorer',
  '/upload':    'Upload Files',
  '/reports':   'Reports',
  '/settings':  'Settings',
  '/executive': 'Executive Summary',
  '/spf':       'SPF Structure',
  '/stil':      'STIL Analysis',
  '/wgl':       'WGL Analysis',
  '/ai':        'AI Anomaly Intelligence',
  '/privacy':   'Privacy & Learning',
}

function Clock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const fmt = (n) => String(n).padStart(2, '0')
  return (
    <span className="text-white text-sm font-mono tabular-nums">
      {fmt(time.getHours())}:{fmt(time.getMinutes())}:{fmt(time.getSeconds())}
    </span>
  )
}

export default function TopBar() {
  const location = useLocation()
  const currentPage = ROUTE_NAMES[location.pathname] ?? 'Dashboard'
  const [notifCount] = useState(3)

  return (
    <header
      className="relative z-10 flex items-center justify-between px-6 border-b flex-shrink-0"
      style={{
        height: '56px',
        background: 'rgba(10,123,140,0.75)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottomColor: 'rgba(255,255,255,0.18)',
      }}
    >
      {/* ── Left: Project + Breadcrumb ─────────────────── */}
      <div className="flex items-center gap-2 text-sm min-w-0">
        {/* Project badge */}
        <div className="flex items-center gap-1.5 bg-white/15 rounded-lg px-3 py-1 border border-white/20">
          <span className="w-2 h-2 rounded-full bg-[#FDE047]" />
          <span className="text-white font-semibold text-xs tracking-wide">Project</span>
          <span className="text-[#FDE047] font-bold text-xs">Design_XA</span>
        </div>

        <ChevronRight size={14} className="text-white/60 flex-shrink-0" />

        {/* Current page */}
        <span className="text-white font-medium text-sm truncate">{currentPage}</span>
      </div>

      {/* ── Center: Date + Time ─────────────────────────── */}
      <div className="hidden md:flex items-center gap-4 text-sm text-white absolute left-1/2 -translate-x-1/2">
        <span className="text-white text-xs font-medium">
          {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
        <Clock />
      </div>

      {/* ── Right: AI badge + Notifications + Avatar ────── */}
      <div className="flex items-center gap-3">

        {/* AI ACTIVE badge */}
        <motion.div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-slate-900 font-bold text-xs"
          style={{ background: '#FDE047', boxShadow: '0 0 16px rgba(253,224,71,0.50)' }}
          animate={{ boxShadow: [
            '0 0 12px rgba(253,224,71,0.4)',
            '0 0 24px rgba(253,224,71,0.75)',
            '0 0 12px rgba(253,224,71,0.4)',
          ]}}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="w-1.5 h-1.5 rounded-full bg-slate-900"
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
          <span className="font-mono tracking-widest text-[11px]">AI ACTIVE</span>
        </motion.div>

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-white hover:bg-white/15 transition-colors duration-200">
          <Bell size={17} />
          {notifCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#FDE047] text-slate-900 text-[9px] font-bold flex items-center justify-center leading-none">
              {notifCount}
            </span>
          )}
        </button>

        {/* User Avatar */}
        <button className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-white/15 transition-colors duration-200">
          <div className="w-7 h-7 rounded-full flex items-center justify-center text-slate-900 font-bold text-xs"
               style={{ background: '#FDE047' }}>
            E
          </div>
          <div className="hidden sm:block text-left">
            <div className="text-white text-xs font-semibold leading-tight">Engineer</div>
            <div className="text-white/80 text-[10px] leading-tight">Admin</div>
          </div>
        </button>
      </div>
    </header>
  )
}
