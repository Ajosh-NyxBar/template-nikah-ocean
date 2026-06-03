export default function Bubbles() {
  const bubbles = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: 4 + Math.random() * 10,
    delay: Math.random() * 10,
    duration: 8 + Math.random() * 8,
    opacity: 0.08 + Math.random() * 0.15,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="absolute rounded-full border border-ocean-aqua/30"
          style={{
            left: `${b.left}%`,
            bottom: '-20px',
            width: `${b.size}px`,
            height: `${b.size}px`,
            opacity: b.opacity,
            animation: `bubble-rise ${b.duration}s linear ${b.delay}s infinite`,
          }}
        />
      ))}

      {/* Ocean sparkles */}
      {Array.from({ length: 20 }, (_, i) => (
        <div
          key={`spark-${i}`}
          className="absolute rounded-full bg-ocean-aqua"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${40 + Math.random() * 60}%`,
            width: '2px',
            height: '2px',
            opacity: 0.3,
            animation: `star-twinkle ${1.5 + Math.random() * 2}s ease-in-out ${Math.random() * 3}s infinite`,
          }}
        />
      ))}
    </div>
  )
}
