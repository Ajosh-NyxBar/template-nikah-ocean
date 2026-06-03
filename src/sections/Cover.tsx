import { motion } from 'framer-motion'
import WaveDivider from '../components/WaveDivider'

interface CoverProps { onOpen: () => void }

export default function Cover({ onOpen }: CoverProps) {
  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
    >
      {/* Ocean gradient background */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, #FF9A56 0%, #FF6B6B 15%, #C45BAA 30%, #0F4C75 55%, #3282B8 75%, #0F4C75 100%)'
      }} />

      {/* Sun glow */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 w-40 h-40 rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,214,90,0.6) 0%, rgba(255,154,86,0.3) 40%, transparent 70%)' }}
      />

      {/* Ocean shimmer reflection */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2" style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(50,130,184,0.3) 40%, rgba(15,76,117,0.8) 100%)'
      }} />

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" className="w-full wave-animate" fill="#0F4C75" preserveAspectRatio="none">
          <path d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z" opacity="0.7" />
          <path d="M0,80 C200,40 400,100 600,80 C800,60 1100,110 1440,80 L1440,120 L0,120 Z" opacity="0.4" />
        </svg>
      </div>

      {/* Floating light particles */}
      {Array.from({ length: 12 }, (_, i) => (
        <div key={i} className="absolute rounded-full bg-ocean-gold"
          style={{
            left: `${10 + i * 8}%`, top: `${30 + Math.sin(i) * 20}%`,
            width: `${2 + (i % 3)}px`, height: `${2 + (i % 3)}px`,
            opacity: 0.3,
            animation: `glow ${2 + (i % 3)}s ease-in-out ${i * 0.4}s infinite`,
          }}
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          {/* Glass card */}
          <div className="glass-ocean rounded-3xl px-8 py-12 sm:px-14 sm:py-16 relative">
            <div className="absolute top-3 left-3 w-8 h-8 border-t border-l border-ocean-gold/40 rounded-tl-2xl" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t border-r border-ocean-gold/40 rounded-tr-2xl" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b border-l border-ocean-gold/40 rounded-bl-2xl" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b border-r border-ocean-gold/40 rounded-br-2xl" />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-ocean-aqua/70 text-xs tracking-[0.4em] uppercase font-sans mb-8"
            >
              The Wedding Of
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 1 }}
              className="font-display text-6xl sm:text-7xl text-white leading-[0.9] mb-3"
            >
              Amara
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              className="flex items-center justify-center my-5"
            >
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-ocean-gold/50" />
              <span className="mx-5 text-ocean-gold text-3xl font-display italic">&</span>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-ocean-gold/50" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.4, delay: 1.5 }}
              className="font-display text-6xl sm:text-7xl text-white leading-[0.9] mb-8"
            >
              Rehan
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="text-ocean-aqua/70 text-sm font-sans tracking-wider mb-10"
            >
              Sabtu, 27 Desember 2026
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2 }}
            >
              <p className="text-white/40 text-xs tracking-widest uppercase mb-3 font-sans">Kepada Yth.</p>
              <p className="text-white/80 font-serif text-lg mb-10">Tamu Undangan</p>

              <button
                onClick={onOpen}
                className="group px-12 py-4 glass-ocean border border-ocean-gold/50 text-ocean-gold text-xs tracking-[0.2em] uppercase rounded-full transition-all duration-700 hover:bg-ocean-gold/20 hover:border-ocean-gold gold-glow"
              >
                Open Invitation
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
