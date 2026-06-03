export default function WaveDivider({ flip = false, color = '#0F4C75' }: { flip?: boolean; color?: string }) {
  return (
    <div className={`w-full overflow-hidden leading-none ${flip ? 'rotate-180' : ''}`} style={{ marginBottom: '-2px' }}>
      <svg
        viewBox="0 0 1440 80"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full h-12 sm:h-16 wave-animate"
      >
        <path
          d="M0,40 C180,70 360,10 540,40 C720,70 900,10 1080,40 C1260,70 1350,30 1440,40 L1440,80 L0,80 Z"
          fill={color}
          opacity="0.8"
        />
        <path
          d="M0,50 C200,20 400,70 600,50 C800,30 1000,70 1200,50 C1300,38 1380,55 1440,50 L1440,80 L0,80 Z"
          fill={color}
          opacity="0.5"
        />
      </svg>
    </div>
  )
}
