/**
 * Sidebar — Vibrant Turquoise & Cream theme.
 * #0A7B8C background, white text, #FDE047 active state with scale.
 */
import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Cpu, Layers, GitBranch, AlertTriangle,
  TrendingUp, Zap, Brain, Database, Upload, FileText,
  Settings, ChevronLeft, ChevronRight, Activity, Waves,
  Shield, BarChart3
} from 'lucide-react'

const NAV = [
  {
    section: 'OVERVIEW',
    items: [
      { to: '/',          label: 'Overview',          icon: LayoutDashboard },
    ],
  },
  {
    section: 'ANALYSIS',
    items: [
      { to: '/wafer',     label: 'Wafer Analysis',    icon: Waves },
      { to: '/chains',    label: 'Chain Analysis',    icon: GitBranch },
      { to: '/failure',   label: 'Fault Analysis',    icon: AlertTriangle },
      { to: '/prediction',label: 'Prediction Engine', icon: Brain },
      { to: '/optimize',  label: 'Optimization',      icon: Zap },
      { to: '/patterns',  label: 'Pattern Analysis',  icon: Layers },
      { to: '/algorithm', label: 'Algorithm Advisor', icon: Activity },
    ],
  },
  {
    section: 'DATA',
    items: [
      { to: '/explorer',  label: 'Data Explorer',     icon: Database },
      { to: '/upload',    label: 'Upload Files',       icon: Upload },
      { to: '/reports',   label: 'Reports',            icon: FileText },
    ],
  },
  {
    section: 'SYSTEM',
    items: [
      { to: '/settings',  label: 'Settings',          icon: Settings },
    ],
  },
]

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 288 }}
      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
      className="relative z-20 flex flex-col h-full flex-shrink-0 overflow-hidden"
      style={{ background: '#0A7B8C', borderRight: '1px solid rgba(255,255,255,0.15)' }}
    >
      {/* ── Logo ──────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 h-14 border-b border-white/15 flex-shrink-0">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
             style={{ background: '#FDE047', boxShadow: '0 0 16px rgba(253,224,71,0.4)' }}>
          <Brain size={17} className="text-slate-900" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
            >
              <div className="text-white font-bold text-base leading-tight tracking-wide">ATE AI</div>
              <div className="text-white/55 text-[10px] font-medium tracking-widest uppercase">Failure Intelligence Suite</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Nav Items ─────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5 overflow-x-hidden">
        {NAV.map(({ section, items }) => (
          <div key={section} className="mb-2">
            {/* Section header */}
            <AnimatePresence>
              {!collapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="px-3 py-1.5 text-[10px] font-bold text-white/70 tracking-[0.22em] uppercase"
                >
                  {section}
                </motion.div>
              )}
            </AnimatePresence>

            {items.map(({ to, label, icon: Icon }) => {
              const isActive = to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(to)

              return (
                <NavLink
                  key={to}
                  to={to}
                  title={collapsed ? label : undefined}
                >
                  <motion.div
                    whileHover={{ scale: isActive ? 1.02 : 1.015 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-colors duration-200 ${
                      isActive
                        ? 'text-slate-900'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                    style={isActive ? {
                      background: '#FDE047',
                      boxShadow: '0 4px 16px rgba(253,224,71,0.35)',
                    } : {}}
                  >
                    <div className={`flex-shrink-0 ${isActive ? 'text-slate-900' : 'text-white/70'}`}>
                      <Icon size={17} />
                    </div>
                    <AnimatePresence>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -6 }}
                          transition={{ duration: 0.15 }}
                          className={`text-sm font-medium truncate ${isActive ? 'font-bold text-slate-900' : ''}`}
                        >
                          {label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </NavLink>
              )
            })}
          </div>
        ))}
      </nav>

      {/* ── Status Footer ─────────────────────────────────── */}
      <div className="border-t border-white/15 px-3 py-3 flex-shrink-0">
        <AnimatePresence>
          {!collapsed ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-1 mb-2"
            >
              <div className="text-[10px] font-bold text-white/70 tracking-widest uppercase mb-2">System Status</div>
              {[
                { label: 'API Server',   status: 'Online',     color: '#FDE047' },
                { label: 'ML Engine',    status: 'Active',     color: '#FDE047' },
                { label: 'Last Updated', status: 'just now',   color: 'rgba(255,255,255,0.5)' },
              ].map(({ label, status, color }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-[11px] text-white/55">{label}</span>
                  <span className="text-[11px] font-semibold" style={{ color }}>{status}</span>
                </div>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(c => !c)}
          className="w-full flex items-center justify-center p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/15 transition-colors duration-200"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </motion.aside>
  )
}
