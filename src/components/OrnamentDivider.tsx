export default function OrnamentDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center justify-center py-6">
      <svg viewBox="0 0 240 20" className="w-48 h-5" fill="none">
        <line x1="0" y1="10" x2="90" y2="10" stroke={light ? 'rgba(255,252,247,0.2)' : 'rgba(50,130,184,0.3)'} strokeWidth="0.5" />
        <circle cx="100" cy="10" r="2" fill={light ? 'rgba(212,175,55,0.6)' : '#D4AF37'} opacity="0.6" />
        <circle cx="112" cy="10" r="3.5" fill={light ? '#D4AF37' : '#D4AF37'} opacity="0.8" />
        <circle cx="124" cy="10" r="2" fill={light ? 'rgba(212,175,55,0.6)' : '#D4AF37'} opacity="0.6" />
        <line x1="134" y1="10" x2="240" y2="10" stroke={light ? 'rgba(255,252,247,0.2)' : 'rgba(50,130,184,0.3)'} strokeWidth="0.5" />
        {/* Pearl drops */}
        <circle cx="60" cy="10" r="1.2" fill={light ? 'rgba(187,225,250,0.4)' : 'rgba(50,130,184,0.4)'} />
        <circle cx="176" cy="10" r="1.2" fill={light ? 'rgba(187,225,250,0.4)' : 'rgba(50,130,184,0.4)'} />
      </svg>
    </div>
  )
}
