'use client'

const SubtleMotionBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0A0A0A] to-black" />
      
      {/* Animated gradient orbs */}
      <div className="absolute inset-0">
        {/* Neon Lime orb */}
        <div 
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.03] blur-[120px]"
          style={{
            background: 'radial-gradient(circle, #CCFF00 0%, transparent 70%)',
            animation: 'float-1 20s ease-in-out infinite alternate'
          }}
        />
        
        {/* Cyber Cyan orb */}
        <div 
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full opacity-[0.03] blur-[100px]"
          style={{
            background: 'radial-gradient(circle, #00FFFF 0%, transparent 70%)',
            animation: 'float-2 25s ease-in-out infinite alternate-reverse'
          }}
        />
        
        {/* Plasma Purple orb */}
        <div 
          className="absolute top-2/3 left-2/3 w-[400px] h-[400px] rounded-full opacity-[0.025] blur-[90px]"
          style={{
            background: 'radial-gradient(circle, #A55CFF 0%, transparent 70%)',
            animation: 'float-3 30s ease-in-out infinite alternate'
          }}
        />
        
        {/* Neon Pink orb */}
        <div 
          className="absolute top-1/2 right-1/3 w-[350px] h-[350px] rounded-full opacity-[0.02] blur-[80px]"
          style={{
            background: 'radial-gradient(circle, #FF2FE6 0%, transparent 70%)',
            animation: 'float-4 22s ease-in-out infinite alternate-reverse'
          }}
        />
        
        {/* Orange orb */}
        <div 
          className="absolute bottom-1/4 left-1/2 w-[450px] h-[450px] rounded-full opacity-[0.025] blur-[95px]"
          style={{
            background: 'radial-gradient(circle, #FF6B35 0%, transparent 70%)',
            animation: 'float-5 28s ease-in-out infinite alternate'
          }}
        />
      </div>
      
      {/* Subtle moving grid */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          animation: 'grid-move 40s linear infinite'
        }}
      />
      
      {/* Subtle noise texture for depth */}
      <div 
        className="absolute inset-0 opacity-[0.01]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='1' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          mixBlendMode: 'overlay'
        }}
      />
    </div>
  )
}

export default SubtleMotionBackground