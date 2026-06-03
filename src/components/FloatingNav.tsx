import { Heart, BookOpen, Calendar, Image, Gift, Send } from 'lucide-react'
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
      style={{
        position: 'fixed',
        bottom: 'max(16px, env(safe-area-inset-bottom, 16px))',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 'fit-content',
        maxWidth: 'calc(100vw - 32px)',
        zIndex: 9999,
      }}
    >
      <div
        className="flex items-center"
        style={{
          gap: '4px',
          paddingLeft: '20px',
          paddingRight: '20px',
          paddingTop: '12px',
          paddingBottom: '12px',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.08)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.20), 0 2px 8px rgba(15, 76, 117, 0.3)',
          whiteSpace: 'nowrap',
        }}
      >
        {navItems.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              aria-label={item.label}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: isActive ? '48px' : '40px',
                height: isActive ? '48px' : '40px',
                borderRadius: '999px',
                background: isActive ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                flexShrink: 0,
              }}
            >
              <item.icon
                style={{
                  width: isActive ? '20px' : '16px',
                  height: isActive ? '20px' : '16px',
                  color: isActive ? '#D4AF37' : 'rgba(187, 225, 250, 0.6)',
                  transition: 'all 0.3s ease',
                }}
              />
              {isActive && (
                <motion.div
                  layoutId="nav-indicator"
                  style={{
                    position: 'absolute',
                    bottom: '6px',
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: '#D4AF37',
                  }}
                />
              )}
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
