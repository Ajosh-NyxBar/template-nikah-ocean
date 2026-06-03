import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'

const stories = [
  {
    date: 'Juli 2021',
    title: 'First Meeting',
    description: 'Takdir mempertemukan kami di tepi pantai saat sore hari. Deburan ombak menjadi saksi pertemuan pertama yang mengubah segalanya.',
    icon: '🌊',
  },
  {
    date: 'Desember 2022',
    title: 'First Date',
    description: 'Kencan pertama di restoran tepi laut saat matahari terbenam. Langit berwarna oranye dan merah muda, seperti lukisan indah yang tak terlupakan.',
    icon: '🌅',
  },
  {
    date: 'Juni 2025',
    title: 'The Proposal',
    description: 'Di atas perahu kecil di tengah lautan biru, dengan bintang-bintang sebagai saksi, ia berlutut dan mengucapkan kata-kata yang mengubah hidup.',
    icon: '💍',
  },
  {
    date: 'Desember 2026',
    title: 'Our Wedding',
    description: 'Bersama di hadapan Allah, keluarga, dan sahabat tercinta, kami akan mengikat janji cinta selamanya di tepi lautan yang menyatukan hati kami.',
    icon: '🤍',
  },
]

export default function LoveStory() {
  return (
    <section id="story" className="py-24 px-4 sm:px-6" style={{
      background: 'linear-gradient(180deg, #0F4C75 0%, #1a5f8a 50%, #0F4C75 100%)'
    }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-ocean-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">Our Journey</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Love Story</h2>
          <OrnamentDivider light />
        </div>

        <div className="relative">
          {/* Curved wave timeline line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-px sm:-translate-x-1/2"
            style={{ background: 'linear-gradient(180deg, transparent, rgba(212,175,55,0.4), rgba(187,225,250,0.3), transparent)' }}
          />

          <div className="space-y-12">
            {stories.map((story, index) => (
              <StoryItem key={index} story={story} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StoryItem({ story, index }: { story: typeof stories[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const isEven = index % 2 === 0

  return (
    <div ref={ref} className="relative pl-14 sm:pl-0">
      {/* Dot */}
      <div className="absolute left-6 sm:left-1/2 top-8 -translate-x-1/2">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0 }}
          transition={{ delay: 0.2, duration: 0.5, type: 'spring' }}
          className="w-5 h-5 rounded-full border-2 border-ocean-gold/60 flex items-center justify-center"
          style={{ background: 'rgba(212,175,55,0.15)' }}
        >
          <div className="w-2 h-2 rounded-full bg-ocean-gold" />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: isEven ? -30 : 30, y: 15 }}
        animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className={`sm:w-5/12 ${isEven ? 'sm:mr-auto sm:pr-12' : 'sm:ml-auto sm:pl-12'}`}
      >
        <div className="glass-ocean rounded-2xl p-6 ocean-shadow">
          <div className="flex items-center space-x-3 mb-3">
            <span className="text-2xl">{story.icon}</span>
            <div>
              <span className="text-ocean-gold text-xs tracking-widest uppercase font-sans">{story.date}</span>
              <h3 className="font-display text-xl text-white mt-0.5">{story.title}</h3>
            </div>
          </div>
          <p className="text-ocean-aqua/70 text-sm leading-relaxed font-sans">{story.description}</p>
        </div>
      </motion.div>
    </div>
  )
}
