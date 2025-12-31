'use client'

import { useEffect, useRef } from 'react'

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  
  useEffect(() => {
    if (!canvasRef.current) return
    
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    
    // Set canvas size
    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    
    handleResize()
    window.addEventListener('resize', handleResize)
    
    // Particle system
    const particles: Array<{
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      pulseSpeed: number
      pulsePhase: number
    }> = []
    
    // Neon blobs (larger, flowing shapes)
    const blobs: Array<{
      x: number
      y: number
      size: number
      color: string
      speedX: number
      speedY: number
      rotation: number
      rotationSpeed: number
    }> = []
    
    // Create subtle particles
    const createParticles = () => {
      particles.length = 0
      const particleCount = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 20000))
      
      const colors = [
        'rgba(57, 255, 20, 0.11)',   // Neon Green
        'rgba(0, 255, 255, 0.9)',   // Cyber Cyan
        'rgba(188, 19, 254, 0.8)',  // Plasma Purple
        'rgba(255, 47, 230, 0.10)',  // Neon Pink
        'rgba(255, 0, 0, 0.8)',  // Glowing Red
      ]
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          speedX: (Math.random() - 0.5) * 0.15,
          speedY: (Math.random() - 0.5) * 0.15,
          color: colors[Math.floor(Math.random() * colors.length)],
          pulseSpeed: Math.random() * 0.015 + 0.005,
          pulsePhase: Math.random() * Math.PI * 2
        })
      }
    }
    
    // Create neon blobs
    const createBlobs = () => {
      blobs.length = 0
      const blobCount = Math.min(5, Math.floor(window.innerWidth / 400))
      
      const colors = [
        'rgba(57, 255, 20, 0.03)',   // Neon Lime
        'rgba(0, 255, 255, 0.03)',   // Cyber Cyan
        'rgba(188, 19, 254, 0.03)',  // Plasma Purple
        'rgba(255, 47, 230, 0.03)',  // Neon Pink
        'rgba(255, 0, 0, 0.08)',  // Glowing red
      ]
      
      for (let i = 0; i < blobCount; i++) {
        blobs.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 200 + 100,
          color: colors[i % colors.length],
          speedX: (Math.random() - 0.5) * 0.10,
          speedY: (Math.random() - 0.5) * 0.10,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.002
        })
      }
    }
    
    createParticles()
    createBlobs()
    
    // Draw a smooth neon blob
    const drawBlob = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      color: string,
      rotation: number
    ) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      
      // Create smooth organic shape
      ctx.beginPath()
      for (let i = 0; i < 10; i++) {
        const angle = (i / 10) * Math.PI * 2
        const radius = size * (0.7 + Math.sin(angle * 3) * 0.3)
        const px = Math.cos(angle) * radius
        const py = Math.sin(angle) * radius
        
        if (i === 0) {
          ctx.moveTo(px, py)
        } else {
          ctx.lineTo(px, py)
        }
      }
      ctx.closePath()
      
      // Gradient fill
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size)
      gradient.addColorStop(0, color.replace('0.03', '0.10'))
      gradient.addColorStop(0.5, color.replace('0.03', '0.04'))
      gradient.addColorStop(1, 'transparent')
      
      ctx.fillStyle = gradient
      ctx.fill()
      
      // Very subtle outline
      ctx.strokeStyle = color.replace('0.03', '0.1')
      ctx.lineWidth = 1
      ctx.stroke()
      
      ctx.restore()
    }
    
    // Animation loop
    let animationFrameId: number
    let time = 0
    
    const animate = () => {
      if (!ctx) return
      
      // Clear without trail effect
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      time += 0.008
      
      // Draw and update neon blobs
      blobs.forEach(blob => {
        // Update position
        blob.x += blob.speedX + Math.sin(time * 0.5) * 0.2
        blob.y += blob.speedY + Math.cos(time * 0.3) * 0.2
        blob.rotation += blob.rotationSpeed
        
        // Wrap around edges
        if (blob.x < -blob.size) blob.x = canvas.width + blob.size
        if (blob.x > canvas.width + blob.size) blob.x = -blob.size
        if (blob.y < -blob.size) blob.y = canvas.height + blob.size
        if (blob.y > canvas.height + blob.size) blob.y = -blob.size
        
        // Draw blob
        drawBlob(ctx, blob.x, blob.y, blob.size, blob.color, blob.rotation)
      })
      
      // Draw and update particles
      particles.forEach(particle => {
        // Update position
        particle.x += particle.speedX + Math.sin(time + particle.pulsePhase) * 0.1
        particle.y += particle.speedY + Math.cos(time * 0.5 + particle.pulsePhase) * 0.1
        
        // Wrap around edges
        if (particle.x < -20) particle.x = canvas.width + 20
        if (particle.x > canvas.width + 20) particle.x = -20
        if (particle.y < -20) particle.y = canvas.height + 20
        if (particle.y > canvas.height + 20) particle.y = -20
        
        // Pulsing size and opacity
        const pulse = Math.sin(time * particle.pulseSpeed + particle.pulsePhase) * 0.5 + 0.5
        const currentSize = particle.size * (0.8 + pulse * 0.4)
        const currentOpacity = 0.10 * pulse
        
        // Draw particle with glow
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, currentSize, 0, Math.PI * 4)
        
        // Inner glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, currentSize * 3
        )
        gradient.addColorStop(0, particle.color.replace('0.10', currentOpacity.toString()))
        gradient.addColorStop(1, 'transparent')
        
        ctx.fillStyle = gradient
        ctx.fill()
      })
      
      // Draw subtle gradient overlays
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.7, canvas.height * 0.3, 0,
        canvas.width * 0.7, canvas.height * 0.3, canvas.width * 0.5
      )
      gradient1.addColorStop(0, 'rgba(204, 255, 0, 0.01)')
      gradient1.addColorStop(1, 'transparent')
      
      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.3, canvas.height * 0.7, 0,
        canvas.width * 0.3, canvas.height * 0.7, canvas.width * 0.4
      )
      gradient2.addColorStop(0, 'rgba(0, 255, 255, 0.008)')
      gradient2.addColorStop(1, 'transparent')
      
      ctx.fillStyle = gradient1
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.fillStyle = gradient2
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      animationFrameId = requestAnimationFrame(animate)
    }
    
    animate()
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])
  
  return (
    <>
      {/* Fallback for browsers that don't support canvas */}
      <div className="fixed inset-0 bg-black -z-10" />
      
      {/* CSS-only subtle gradient fallback */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0A0A0A] to-black" />
        
        {/* Subtle neon orbs (CSS fallback) */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] rounded-full bg-[#CCFF00] opacity-[0.015] blur-[80px]" />
        <div className="absolute bottom-1/3 right-1/3 w-[300px] h-[300px] rounded-full bg-[#00FFFF] opacity-[0.012] blur-[70px]" />
        <div className="absolute top-2/3 left-1/3 w-[350px] h-[350px] rounded-full bg-[#A55CFF] opacity-[0.01] blur-[75px]" />
      </div>
      
      {/* Canvas-based animated background */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-10 pointer-events-none"
        style={{
          opacity: 0.8,
          mixBlendMode: 'screen'
        }}
      />
    </>
  )
}

export default AnimatedBackground