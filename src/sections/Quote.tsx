import SectionWrapper from '../components/SectionWrapper'

export default function Quote() {
  return (
    <section
      className="py-28 px-4 sm:px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FF9A56 0%, #FF6B6B 40%, #C45BAA 70%, #0F4C75 100%)' }}
    >
      {/* Seagulls silhouette */}
      <div className="absolute top-12 right-0 opacity-15">
        <svg viewBox="0 0 300 60" className="w-72 h-16 text-ocean-dark" fill="currentColor">
          <path d="M20 30 Q30 20, 40 30 Q50 20, 60 30" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M80 20 Q90 10, 100 20 Q110 10, 120 20" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M150 35 Q158 26, 166 35 Q174 26, 182 35" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M210 18 Q216 12, 222 18 Q228 12, 234 18" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="glass-ocean rounded-3xl px-8 py-12 sm:px-16 sm:py-16">
          <span className="text-ocean-gold/40 text-7xl font-display leading-none">&ldquo;</span>
          <blockquote className="font-display text-2xl sm:text-3xl text-white/90 leading-relaxed italic -mt-8">
            Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.
          </blockquote>
          <p className="text-ocean-gold text-sm font-sans mt-8 tracking-wider">— QS. Ar-Rum: 21</p>
        </div>
      </div>
    </section>
  )
}
