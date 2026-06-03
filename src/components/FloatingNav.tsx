import { Home, Heart, BookOpen, Calendar, Image, Gift, Send } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { id: 'couple', icon: Heart, label: 'Couple' },
  { id: 'story', icon: BookOpen, label: 'Story' },
  { id: 'event', icon: Calendar, label: 'Event' },
  { id: 'gallery', icon: Image, label: 'Gallery' },
  { id: 'gift', icon: Gift, label: 'Gift' },
  { id: 'rsvp', icon: Send, label: 'RSVP' },
]

export default function FloatingNav({ active }: { active: string }) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className="flex items-center space-x-1 px-4 py-3 rounded-full glass-dark ocean-shadow-lg">
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative flex flex-col items-center justify-center transition-all duration-300 rounded-full ${
                isActive ? 'w-12 h-12 bg-ocean-gold/20' : 'w-10 h-10'
              }`}
              aria-label={item.label}
            >
              <item.icon
                className={`transition-all duration-300 ${
                  isActive
                    ? 'w-5 h-5 text-ocean-gold'
                    : 'w-4 h-4 text-ocean-aqua/60'
                }`}
              />
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  className="absolute bottom-1 w-1 h-1 rounded-full bg-ocean-gold"
                />
              )}
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
