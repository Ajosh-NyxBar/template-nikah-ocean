import OrnamentDivider from '../components/OrnamentDivider'

export default function Video() {
  return (
    <section className="py-24 px-4 sm:px-6" style={{
      background: 'linear-gradient(180deg, #0F4C75 0%, #091e34 50%, #0F4C75 100%)'
    }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-ocean-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">Video</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Our Love Film</h2>
          <OrnamentDivider light />
        </div>

        {/* Luxury video frame */}
        <div className="relative">
          <div className="absolute -inset-3 rounded-3xl opacity-30 blur-xl"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #3282B8, #D4AF37)' }}
          />
          <div className="relative aspect-video rounded-3xl overflow-hidden ocean-shadow-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(50,130,184,0.2) 0%, rgba(15,76,117,0.8) 100%)',
              border: '1px solid rgba(212,175,55,0.2)',
            }}
          >
            {/* Placeholder */}
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3 ocean-shadow"
                  style={{ background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.3)' }}
                >
                  <svg viewBox="0 0 24 24" className="w-7 h-7 text-ocean-gold ml-1" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <p className="text-ocean-aqua/60 text-sm font-sans">Pre-Wedding Video</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
