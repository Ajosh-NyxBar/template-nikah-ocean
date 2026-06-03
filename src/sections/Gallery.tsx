import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import OrnamentDivider from '../components/OrnamentDivider'

const images = [
  { id: 1, aspect: 'aspect-[3/4]', src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=530&fit=crop' },
  { id: 2, aspect: 'aspect-square', src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=400&h=400&fit=crop' },
  { id: 3, aspect: 'aspect-[4/5]', src: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=400&h=500&fit=crop' },
  { id: 4, aspect: 'aspect-[3/4]', src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=530&fit=crop' },
  { id: 5, aspect: 'aspect-square', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=400&fit=crop' },
  { id: 6, aspect: 'aspect-[4/5]', src: 'https://images.unsplash.com/photo-1545232979-8bf68ee9b1af?w=400&h=500&fit=crop' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-4 sm:px-6" style={{
      background: 'linear-gradient(180deg, #0F4C75 0%, #1a5f8a 50%, #0F4C75 100%)'
    }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-ocean-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">Gallery</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white">Our Moments</h2>
          <OrnamentDivider light />
        </div>

        <div className="columns-2 md:columns-3 gap-4 space-y-4">
          {images.map((img, index) => (
            <GalleryItem key={img.id} image={img} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryItem({ image, index }: { image: typeof images[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="break-inside-avoid"
    >
      <div className={`${image.aspect} relative overflow-hidden rounded-2xl ocean-shadow group cursor-pointer`}
        style={{ border: '1px solid rgba(187,225,250,0.15)' }}
      >
        <img
          src={image.src}
          alt={`Gallery ${image.id}`}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-ocean-deep/0 group-hover:bg-ocean-deep/20 transition-colors duration-500" />
        {/* Shine effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
          style={{ background: 'linear-gradient(135deg, rgba(255,252,247,0.1) 0%, transparent 50%)' }}
        />
      </div>
    </motion.div>
  )
}
