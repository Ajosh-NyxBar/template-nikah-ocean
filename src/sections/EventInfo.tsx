import { motion } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'
import WaveDivider from '../components/WaveDivider'
import { Calendar, Clock, MapPin } from 'lucide-react'

const events = [
  {
    title: 'Akad Nikah',
    date: 'Sabtu, 27 Desember 2026',
    time: '08:00 - 10:00 WIB',
    location: 'Masjid Al-Bahar',
    address: 'Jl. Pantai Indah No. 1, Lombok, NTB',
    emoji: '🕌',
  },
  {
    title: 'Resepsi',
    date: 'Sabtu, 27 Desember 2026',
    time: '11:00 - 15:00 WIB',
    location: 'The Ocean Ballroom Resort',
    address: 'Jl. Senggigi Beach Resort, Lombok, NTB',
    emoji: '🏖️',
  },
]

export default function EventInfo() {
  return (
    <div id="event">
      <WaveDivider color="#EAF9FF" />
      <section
        className="py-24 px-4 sm:px-6"
        style={{ background: 'linear-gradient(180deg, #EAF9FF 0%, #BBE1FA 50%, #EAF9FF 100%)' }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-ocean-deep text-xs tracking-[0.3em] uppercase font-sans mb-3">Save The Date</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ocean-deep">Waktu & Tempat</h2>
            <OrnamentDivider />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                className="rounded-3xl p-8 text-center ocean-shadow-lg"
                style={{
                  background: 'rgba(255,252,247,0.7)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(50,130,184,0.15)',
                }}
              >
                <div className="text-4xl mb-4">{event.emoji}</div>
                <h3 className="font-display text-2xl text-ocean-deep mb-6">{event.title}</h3>

                <div className="space-y-3">
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(50,130,184,0.1)' }}>
                      <Calendar className="w-4 h-4 text-ocean-blue" />
                    </div>
                    <span className="text-sm text-ocean-dark/80 font-sans">{event.date}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(50,130,184,0.1)' }}>
                      <Clock className="w-4 h-4 text-ocean-blue" />
                    </div>
                    <span className="text-sm text-ocean-dark/80 font-sans">{event.time}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: 'rgba(50,130,184,0.1)' }}>
                      <MapPin className="w-4 h-4 text-ocean-blue" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ocean-dark font-sans">{event.location}</p>
                      <p className="text-xs text-ocean-dark/50 font-sans">{event.address}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center px-6 py-2.5 rounded-full text-xs tracking-widest uppercase transition-all"
                    style={{ border: '1px solid rgba(50,130,184,0.3)', color: '#3282B8' }}
                  >
                    <MapPin className="w-3 h-3 mr-2" /> Lihat Lokasi
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <WaveDivider flip color="#0F4C75" />
    </div>
  )
}
