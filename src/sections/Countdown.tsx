import { useEffect, useState } from 'react'
import OrnamentDivider from '../components/OrnamentDivider'
import WaveDivider from '../components/WaveDivider'

const targetDate = new Date('2026-12-27T08:00:00+07:00').getTime()

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft())

  function getTimeLeft() {
    const diff = Math.max(0, targetDate - Date.now())
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(t)
  }, [])

  const units = [
    { label: 'Hari', value: timeLeft.days },
    { label: 'Jam', value: timeLeft.hours },
    { label: 'Menit', value: timeLeft.minutes },
    { label: 'Detik', value: timeLeft.seconds },
  ]

  return (
    <div>
      <section
        className="py-24 px-4 sm:px-6"
        style={{ background: 'linear-gradient(180deg, #091e34 0%, #0F2744 50%, #091e34 100%)' }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-ocean-gold text-xs tracking-[0.3em] uppercase font-sans mb-3">Counting Down</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-4">Menuju Hari Bahagia</h2>
          <OrnamentDivider light />

          {/* Stars on water reflection */}
          <div className="relative mt-10">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="absolute w-1 h-1 rounded-full bg-white"
                style={{
                  left: `${5 + i * 13}%`, top: `${Math.sin(i) * 30 + 50}%`,
                  opacity: 0.4,
                  animation: `star-twinkle ${1.5 + i * 0.3}s ease-in-out ${i * 0.4}s infinite`,
                }}
              />
            ))}

            <div className="grid grid-cols-4 gap-3 sm:gap-5 max-w-xl mx-auto">
              {units.map((unit) => (
                <div key={unit.label} className="glass-ocean rounded-2xl p-4 sm:p-6 ocean-shadow">
                  <span className="block font-display text-4xl sm:text-6xl text-ocean-aqua animate-glow">
                    {String(unit.value).padStart(2, '0')}
                  </span>
                  <span className="block text-[10px] sm:text-xs text-ocean-aqua/40 uppercase tracking-widest mt-2 font-sans">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
