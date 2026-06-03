import OrnamentDivider from '../components/OrnamentDivider'
import WaveDivider from '../components/WaveDivider'
import { MapPin } from 'lucide-react'

export default function Location() {
  return (
    <div>
      <WaveDivider color="#EAF9FF" />
      <section className="py-24 px-4 sm:px-6" style={{
        background: 'linear-gradient(180deg, #EAF9FF 0%, #BBE1FA 50%, #EAF9FF 100%)'
      }}>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-ocean-deep text-xs tracking-[0.3em] uppercase font-sans mb-3">Location</p>
            <h2 className="font-display text-4xl sm:text-5xl text-ocean-deep">Lokasi Acara</h2>
            <OrnamentDivider />
          </div>

          <div className="rounded-3xl overflow-hidden ocean-shadow-lg" style={{
            border: '1px solid rgba(50,130,184,0.15)'
          }}>
            <div className="aspect-[16/9] sm:aspect-[2/1] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31706.07!2d116.0513!3d-8.6529!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dcdb34!2sSenggigi%2C+Lombok!5e0!3m2!1sen!2sid!4v1700000000000"
                width="100%" height="100%" style={{ border: 0 }}
                allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
            <div className="p-6 sm:p-8 text-center" style={{
              background: 'rgba(255,252,247,0.8)', backdropFilter: 'blur(12px)'
            }}>
              <div className="flex items-center justify-center space-x-2 mb-3">
                <MapPin className="w-5 h-5 text-ocean-blue" />
                <h3 className="font-display text-xl text-ocean-deep">The Ocean Ballroom Resort</h3>
              </div>
              <p className="text-sm text-ocean-dark/60 font-sans mb-6">
                Jl. Senggigi Beach Resort, Senggigi, Lombok Barat, Nusa Tenggara Barat
              </p>
              <a href="https://maps.app.goo.gl/example" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center px-8 py-3 rounded-full text-xs tracking-widest uppercase transition-all"
                style={{ border: '1px solid rgba(50,130,184,0.3)', color: '#3282B8' }}
              >
                <MapPin className="w-3 h-3 mr-2" /> Petunjuk Arah
              </a>
            </div>
          </div>
        </div>
      </section>
      <WaveDivider flip color="#0F4C75" />
    </div>
  )
}
