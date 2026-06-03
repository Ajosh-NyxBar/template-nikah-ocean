import { motion } from 'framer-motion'
import SectionWrapper from '../components/SectionWrapper'
import OrnamentDivider from '../components/OrnamentDivider'
import WaveDivider from '../components/WaveDivider'

export default function Couple() {
  return (
    <div id="couple">
      <WaveDivider color="#EAF9FF" />
      <section
        className="py-24 px-4 sm:px-6"
        style={{ background: 'linear-gradient(180deg, #EAF9FF 0%, #BBE1FA 50%, #EAF9FF 100%)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-ocean-deep text-xs tracking-[0.3em] uppercase font-sans mb-2">Bismillahirrahmanirrahim</p>
          <p className="text-ocean-deep/60 text-sm font-sans max-w-lg mx-auto leading-relaxed mb-12">
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk hadir menyaksikan pernikahan kami:
          </p>

          <OrnamentDivider />

          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="mb-16"
          >
            <div className="relative w-40 h-40 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full animate-float"
                style={{ background: 'radial-gradient(circle, rgba(50,130,184,0.15) 0%, transparent 70%)' }}
              />
              <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-ocean-blue/20 ocean-shadow-lg p-1">
                <img
                  src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&h=300&fit=crop&crop=face"
                  alt="Mempelai Wanita"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-ocean-deep mb-2">Amara Putri Lautan</h2>
            <p className="text-ocean-deep/50 text-sm font-sans">Putri pertama dari</p>
            <p className="text-ocean-deep/80 text-sm font-sans font-medium">
              Bpk. H. Samudera Wijaya & Ibu Hj. Mutiara Indah
            </p>
          </motion.div>

          {/* Divider */}
          <div className="flex items-center justify-center my-10">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-ocean-blue/20" />
            <div className="mx-6 w-14 h-14 rounded-full flex items-center justify-center" style={{
              background: 'rgba(50,130,184,0.08)',
              border: '1px solid rgba(212,175,55,0.3)',
            }}>
              <span className="text-ocean-gold text-2xl font-display italic">&</span>
            </div>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-ocean-blue/20" />
          </div>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="mt-16"
          >
            <div className="relative w-40 h-40 mx-auto mb-6">
              <div className="absolute inset-0 rounded-full animate-float"
                style={{ background: 'radial-gradient(circle, rgba(50,130,184,0.15) 0%, transparent 70%)', animationDelay: '1s' }}
              />
              <div className="w-40 h-40 rounded-full overflow-hidden border-2 border-ocean-blue/20 ocean-shadow-lg p-1">
                <img
                  src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=300&h=300&fit=crop&crop=face"
                  alt="Mempelai Pria"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl text-ocean-deep mb-2">Rehan Bahari Samudra</h2>
            <p className="text-ocean-deep/50 text-sm font-sans">Putra kedua dari</p>
            <p className="text-ocean-deep/80 text-sm font-sans font-medium">
              Bpk. H. Bahari Kusuma & Ibu Hj. Coral Sari
            </p>
          </motion.div>

          <div className="mt-12"><OrnamentDivider /></div>
        </div>
      </section>
      <WaveDivider flip color="#0F4C75" />
    </div>
  )
}
