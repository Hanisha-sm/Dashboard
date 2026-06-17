/**
 * PageHeader — gradient title + subtitle for each dashboard page.
 */
import { motion } from 'framer-motion'

export default function PageHeader({ title, subtitle, icon: Icon, accent = 'cyan' }) {
  const accentClass = accent === 'violet' ? 'from-[#8b5cf6] to-[#3b82f6]' : 'from-[#00f5ff] to-[#8b5cf6]'

  return (
    <motion.div
      className="mb-8"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-3 mb-2">
        {Icon && (
          <div className="p-2 rounded-lg bg-[rgba(0,245,255,0.08)] border border-[rgba(0,245,255,0.15)]">
            <Icon size={20} className="text-[#00f5ff]" />
          </div>
        )}
        <h1 className={`text-2xl font-bold text-white`}>
          {title}
        </h1>
      </div>
      {subtitle && (
        <p className="text-white/80 text-sm ml-1">{subtitle}</p>
      )}
    </motion.div>
  )
}
