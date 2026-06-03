import { motion } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'

export default function Closing() {
  return (
    <footer
      className="py-20 px-4 text-center relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0F4C75 0%, #091e34 50%, #060e1a 100%)' }}
    >
      {/* Stars */}
      {Array.from({ length: 30 }, (_, i) => (
        <div key={i} className="absolute w-0.5 h-0.5 rounded-full bg-white"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 60}%`,
            opacity: 0.3 + Math.random() * 0.5,
            animation: `star-twinkle ${1 + Math.random() * 3}s ease-in-out ${Math.random() * 4}s infinite`,
          }}
        />
      ))}

      {/* Moon reflection on water */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-32"
        style={{ background: 'linear-gradient(180deg, rgba(212,175,55,0.15) 0%, transparent 100%)' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-md mx-auto relative z-10"
      >
        {/* Moon */}
        <div className="w-16 h-16 rounded-full mx-auto mb-8 animate-float"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #E8C96E, #D4AF37)',
            boxShadow: '0 0 30px rgba(212,175,55,0.3), 0 0 60px rgba(212,175,55,0.1)',
          }}
        />

        <p className="text-ocean-aqua/60 text-sm font-sans leading-relaxed mb-6">
          Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>

        <p className="font-display text-3xl text-ocean-gold mb-2">Terima Kasih</p>
        <p className="text-ocean-aqua/40 text-xs font-sans tracking-wider mb-2">With Ocean of Love</p>

        <OrnamentDivider light />

        <p className="font-display text-2xl text-white mb-2">Amara & Rehan</p>
        <p className="text-xs text-ocean-aqua/40 font-sans tracking-widest uppercase">27 Desember 2026 · Lombok, Indonesia</p>

        <p className="text-xs text-ocean-aqua/20 font-sans mt-12">
          Created with love by Cipta Grafika
        </p>
      </motion.div>
    </footer>
  )
}
