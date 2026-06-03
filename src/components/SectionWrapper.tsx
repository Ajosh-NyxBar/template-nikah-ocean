import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function SectionWrapper({
  children,
  className = '',
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section ref={ref} id={id} className={`py-24 px-4 sm:px-6 ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="max-w-4xl mx-auto"
      >
        {children}
      </motion.div>
    </section>
  )
}
