import { motion } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'
import WaveDivider from '../components/WaveDivider'

export default function Closing() {
  // Pre-generate stable random values to avoid hydration issues
  const stars = Array.from({ length: 35 }, (_, i) => ({
    left: ((i * 37 + 13) % 97),
    top: ((i * 23 + 7) % 65),
    opacity: 0.15 + (i % 5) * 0.12,
    duration: 1.2 + (i % 4) * 0.6,
    delay: (i % 7) * 0.5,
    size: i % 3 === 0 ? '1.5px' : '1px',
  }))

  const particles = Array.from({ length: 8 }, (_, i) => ({
    left: 5 + i * 12,
    opacity: 0.08 + (i % 3) * 0.04,
    duration: 6 + (i % 3) * 2,
    delay: i * 1.2,
    size: 3 + (i % 3) * 2,
  }))

  return (
    <div>
      {/* Wave separator */}
      <div className="w-full overflow-hidden leading-none" style={{ marginBottom: '-2px' }}>
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-12 sm:h-16 wave-animate"
        >
          <path
            d="M0,40 C180,70 360,10 540,40 C720,70 900,10 1080,40 C1260,70 1350,30 1440,40 L1440,80 L0,80 Z"
            fill="#0F4C75"
            opacity="0.9"
          />
          <path
            d="M0,55 C220,25 440,75 660,55 C880,35 1100,75 1440,55 L1440,80 L0,80 Z"
            fill="#0B3550"
            opacity="0.6"
          />
        </svg>
      </div>

      <footer
        className="px-4 pt-16 pb-12 text-center relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #0F4C75 0%, #0B3550 50%, #08243A 100%)',
        }}
      >
        {/* Ocean mist overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse 80% 40% at 50% 100%, rgba(50,130,184,0.12) 0%, transparent 70%)',
          }}
        />

        {/* Stars */}
        {stars.map((s, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              opacity: s.opacity,
              animation: `star-twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
            }}
          />
        ))}

        {/* Subtle floating particles */}
        {particles.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-ocean-aqua/20"
            style={{
              left: `${p.left}%`,
              bottom: '0',
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animation: `bubble-rise ${p.duration}s linear ${p.delay}s infinite`,
            }}
          />
        ))}

        {/* Moon glow */}
        <div
          className="absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none"
          style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)',
          }}
        />

        {/* Moon */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative z-10"
        >
          <div
            className="w-14 h-14 rounded-full mx-auto mb-10 animate-float"
            style={{
              background: 'radial-gradient(circle at 35% 35%, #E8C96E, #D4AF37)',
              boxShadow: '0 0 24px rgba(212,175,55,0.25), 0 0 60px rgba(212,175,55,0.08)',
            }}
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-sm mx-auto relative z-10"
        >
          <p className="text-ocean-aqua/50 text-sm font-sans leading-relaxed mb-8">
            Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.
          </p>

          <p
            className="font-display text-3xl mb-2"
            style={{ color: '#D4AF37' }}
          >
            Terima Kasih
          </p>

          <p className="text-ocean-aqua/40 text-xs font-sans tracking-wider mb-1">With Ocean of Love</p>

          <div className="my-8">
            <OrnamentDivider light />
          </div>

          <p className="font-display text-2xl text-white mb-2">Amara & Rehan</p>

          <p className="text-ocean-aqua/50 text-sm font-sans mb-1">
            Sabtu, 27 Desember 2026
          </p>

          <p className="text-ocean-aqua/40 text-xs font-sans tracking-wide">
            Lombok, Nusa Tenggara Barat, Indonesia
          </p>

          {/* Soft wave line */}
          <div className="my-10 flex items-center justify-center">
            <svg viewBox="0 0 120 12" className="w-24 h-3 opacity-20" fill="none">
              <path d="M0,6 Q15,0 30,6 Q45,12 60,6 Q75,0 90,6 Q105,12 120,6"
                stroke="#BBE1FA" strokeWidth="1" fill="none" />
            </svg>
          </div>

          {/* Social icons row */}
          <div className="flex items-center justify-center space-x-4 mb-10">
            {['IG', 'FB', 'WA'].map((s) => (
              <div
                key={s}
                className="w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                style={{
                  background: 'rgba(187,225,250,0.06)',
                  border: '1px solid rgba(187,225,250,0.12)',
                }}
              >
                <span className="text-ocean-aqua/40 text-[10px] font-sans font-medium">{s}</span>
              </div>
            ))}
          </div>

          <p className="text-ocean-aqua/20 text-xs font-sans">
            &copy; 2026 &middot; Created with love by Cipta Grafika
          </p>
        </motion.div>
      </footer>
    </div>
  )
}
