/**
 * BackgroundEffect — Vibrant Turquoise ambient background.
 * Subtle white grid + soft corner glows. Pointer-events: none.
 */
import { motion } from 'framer-motion'

export default function BackgroundEffect() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Subtle white grid overlay */}
      <div className="absolute inset-0 bg-grid opacity-30" />

      {/* Top-right ambient glow — lighter teal/white */}
      <div
        className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.10) 0%, transparent 65%)',
        }}
      />

      {/* Bottom-left ambient glow — deeper teal */}
      <div
        className="absolute -bottom-60 -left-60 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(10,123,140,0.45) 0%, transparent 65%)',
        }}
      />

      {/* Soft floating yellow orb — upper left */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full"
        style={{
          background: 'radial-gradient(ellipse, rgba(253,224,71,0.06) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{ y: [-15, 15, -15] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
