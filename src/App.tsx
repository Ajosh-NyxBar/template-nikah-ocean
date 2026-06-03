import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cover from './sections/Cover'
import FloatingNav from './components/FloatingNav'
import Couple from './sections/Couple'
import LoveStory from './sections/LoveStory'
import Quote from './sections/Quote'
import Countdown from './sections/Countdown'
import EventInfo from './sections/EventInfo'
import Gallery from './sections/Gallery'
import Video from './sections/Video'
import Location from './sections/Location'
import Gift from './sections/Gift'
import RSVP from './sections/RSVP'
import Wishes from './sections/Wishes'
import Closing from './sections/Closing'
import Bubbles from './components/Bubbles'

export default function App() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    if (!isOpen) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { threshold: 0.3 }
    )
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [isOpen])

  return (
    <div className="relative min-h-screen" style={{ background: 'linear-gradient(180deg, #0F4C75 0%, #3282B8 50%, #0F4C75 100%)' }}>
      <Bubbles />
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <Cover key="cover" onOpen={() => setIsOpen(true)} />
        ) : (
          <>
            <main key="content" className="relative z-10 pb-24">
              <Couple />
              <LoveStory />
              <Quote />
              <Countdown />
              <EventInfo />
              <Gallery />
              <Video />
              <Location />
              <Gift />
              <RSVP />
              <Wishes />
              <Closing />
            </main>
            <FloatingNav active={activeSection} />
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
