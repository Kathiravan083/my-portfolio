import { useEffect, useRef } from 'react'

export default function SpaceBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationFrameId
    
    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const stars = []
    const numStars = window.innerWidth < 768 ? 200 : 500

    for (let i = 0; i < numStars; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            baseX: 0,
            baseY: 0
        })
    }

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2

    const handleMouseMove = (e) => {
        mouseX = e.clientX
        mouseY = e.clientY
    }
    window.addEventListener('mousemove', handleMouseMove)

    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        stars.forEach(star => {
            // Mouse interaction: parallax & repel
            const dx = mouseX - star.x
            const dy = mouseY - star.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            const forceDirectionX = dx / distance
            const forceDirectionY = dy / distance
            const maxDistance = 150
            const force = (maxDistance - distance) / maxDistance
            
            let directionX = (forceDirectionX * force * 2) * -1
            let directionY = (forceDirectionY * force * 2) * -1

            if (distance < maxDistance) {
                star.x += directionX
                star.y += directionY
            }

            // Normal movement
            star.x += star.vx
            star.y += star.vy

            // Wrap around
            if (star.x < 0) star.x = canvas.width
            if (star.x > canvas.width) star.x = 0
            if (star.y < 0) star.y = canvas.height
            if (star.y > canvas.height) star.y = 0

            // Draw star
            ctx.beginPath()
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.5 + 0.3})`
            ctx.fill()
            
            // Draw lines between close stars (constellations)
            stars.slice(0, 100).forEach(otherStar => {
               const dist = Math.sqrt(Math.pow(star.x - otherStar.x, 2) + Math.pow(star.y - otherStar.y, 2))
               if (dist < 80) {
                 ctx.beginPath()
                 ctx.strokeStyle = `rgba(77, 255, 255, ${0.1 - dist/800})`
                 ctx.lineWidth = 0.5
                 ctx.moveTo(star.x, star.y)
                 ctx.lineTo(otherStar.x, otherStar.y)
                 ctx.stroke()
               }
            })
        })
        
        animationFrameId = requestAnimationFrame(draw)
    }
    
    draw()

    return () => {
        cancelAnimationFrame(animationFrameId)
        window.removeEventListener('resize', resize)
        window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 z-[-1] pointer-events-none"
    />
  )
}
