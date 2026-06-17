/**
 * GlassCard — Teal glassmorphism container card.
 * Props:
 *   className  — additional Tailwind classes
 *   children   — card content
 *   variant    — 'glass' | 'teal' | 'yellow' | 'white' (default 'glass')
 *   hover      — bool, enable hover lift effect (default true)
 *   padding    — bool, add default padding (default true)
 */
import { motion } from 'framer-motion'

const variantMap = {
  glass: {
    base:  'bg-white border border-slate-200 shadow-lg',
    hover: 'hover:-translate-y-1 hover:shadow-xl',
  },
  teal: {
    base:  'border-2 border-white/20',
    hover: 'hover:-translate-y-1 hover:border-white/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.15)]',
    style: { background: '#1BA4B6' },
  },
  yellow: {
    base:  'bg-[#FDE047] border-2 border-[#FDE047]',
    hover: 'hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(253,224,71,0.4)]',
  },
  white: {
    base:  'bg-white border border-slate-200 shadow-lg',
    hover: 'hover:-translate-y-1 hover:shadow-xl',
  },
}

export default function GlassCard({
  children,
  className = '',
  variant = 'glass',
  hover = true,
  padding = true,
  as: Tag = motion.div,
  style,
  ...rest
}) {
  const v = variantMap[variant] ?? variantMap.glass
  return (
    <Tag
      className={[
        'rounded-2xl shadow-card transition-all duration-300',
        v.base,
        hover ? v.hover : '',
        padding ? 'p-6' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ ...v.style, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
