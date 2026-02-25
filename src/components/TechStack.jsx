import React, { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const technologies = [
  // Frontend
  { name: 'React', category: 'frontend', color: '#61DAFB', text: 'REACT' },
  { name: 'Vue', category: 'frontend', color: '#4FC08D', text: 'VUE' },
  { name: 'Angular', category: 'frontend', color: '#DD0031', text: 'ANGULAR' },
  { name: 'Next.js', category: 'frontend', color: '#ffffff', text: 'NEXT' },
  { name: 'Tailwind', category: 'frontend', color: '#06B6D4', text: 'TAILWIND' },
  { name: 'Bootstrap', category: 'frontend', color: '#7952B3', text: 'BOOTSTRAP' },
  
  // Backend
  { name: 'Node.js', category: 'backend', color: '#339933', text: 'NODE' },
  { name: 'Python', category: 'backend', color: '#3776AB', text: 'PYTHON' },
  { name: 'Go', category: 'backend', color: '#00ADD8', text: 'GO' },
  { name: 'Rust', category: 'backend', color: '#DEA584', text: 'RUST' },
  { name: 'Express', category: 'backend', color: '#ffffff', text: 'EXPRESS' },
  { name: 'FastAPI', category: 'backend', color: '#009688', text: 'FASTAPI' },
  
  // Database
  { name: 'PostgreSQL', category: 'database', color: '#336791', text: 'POSTGRES' },
  { name: 'MongoDB', category: 'database', color: '#47A248', text: 'MONGODB' },
  { name: 'Redis', category: 'database', color: '#DC382D', text: 'REDIS' },
  { name: 'MySQL', category: 'database', color: '#4479A1', text: 'MYSQL' },
  
  // Cloud
  { name: 'AWS', category: 'cloud', color: '#FF9900', text: 'AWS' },
  { name: 'GCP', category: 'cloud', color: '#4285F4', text: 'GCP' },
  { name: 'Azure', category: 'cloud', color: '#0078D4', text: 'AZURE' },
  { name: 'Docker', category: 'cloud', color: '#2496ED', text: 'DOCKER' },
  { name: 'Kubernetes', category: 'cloud', color: '#326CE5', text: 'K8S' },
]

const categories = [
  { id: 'frontend', label: 'Frontend', icon: '🎨' },
  { id: 'backend', label: 'Backend', icon: '⚡' },
  { id: 'database', label: 'Database', icon: '🗄️' },
  { id: 'cloud', label: 'Cloud & DevOps', icon: '☁️' },
]

// Generate target positions for text formation
function generateTextPoints(text, canvasWidth, canvasHeight, spacing = 12) {
  const points = []
  const chars = text.split('')
  const totalWidth = chars.length * spacing
  const startX = (canvasWidth - totalWidth) / 2
  const startY = canvasHeight / 2
  
  chars.forEach((char, i) => {
    for (let dy = -8; dy <= 8; dy += 4) {
      for (let dx = -6; dx <= 6; dx += 4) {
        points.push({
          x: startX + i * spacing + dx,
          y: startY + dy,
        })
      }
    }
  })
  return points
}

// Particle class
class Particle {
  constructor(x, y, color, targetX, targetY) {
    this.x = x
    this.y = y
    this.color = color
    this.targetX = targetX
    this.targetY = targetY
    this.vx = (Math.random() - 0.5) * 2
    this.vy = (Math.random() - 0.5) * 2
    this.size = Math.random() * 3 + 2
    this.friction = 0.92
    this.ease = 0.08
    this.isFollowingMouse = false
    this.baseSize = this.size
  }

  update(mouseX, mouseY, mouseInfluence) {
    const dx = mouseX - this.x
    const dy = mouseY - this.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    
    // Mouse repulsion/attraction
    if (dist < 150) {
      this.isFollowingMouse = true
      const force = (150 - dist) / 150
      this.vx += (dx / dist) * force * mouseInfluence * 2
      this.vy += (dy / dist) * force * mouseInfluence * 2
      this.size = this.baseSize * (1 + force * 0.5)
    } else {
      this.isFollowingMouse = false
      this.size = this.baseSize
      // Return to target
      const tx = this.targetX - this.x
      const ty = this.targetY - this.y
      this.vx += tx * this.ease * 0.1
      this.vy += ty * this.ease * 0.1
    }

    this.vx *= this.friction
    this.vy *= this.friction
    this.x += this.vx
    this.y += this.vy
  }

  draw(ctx) {
    ctx.beginPath()
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
    ctx.fillStyle = this.color
    ctx.fill()
    
    // Glow effect
    if (this.size > 3) {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2)
      ctx.fillStyle = this.color + '30'
      ctx.fill()
    }
  }

  setTarget(x, y) {
    this.targetX = x
    this.targetY = y
  }
}

export default function TechStack() {
  const canvasRef = useRef(null)
  const particlesRef = useRef([])
  const animationRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000, influence: 0 })
  const [activeCategory, setActiveCategory] = useState('frontend')
  const [hoveredTech, setHoveredTech] = useState(null)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const categoryRef = useRef('frontend')
  
  const filteredTech = technologies.filter(t => t.category === activeCategory)

  // Initialize particles
  const initParticles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    const { width, height } = canvas
    
    // Clear existing
    particlesRef.current = []
    
    // Generate text points from all tech names in category
    const allTechNames = filteredTech.map(t => t.text).join(' ')
    const textPoints = generateTextPoints(allTechNames, width, height, 40)
    
    // Create particles
    const numParticles = Math.min(400, textPoints.length * 3)
    
    for (let i = 0; i < numParticles; i++) {
      const point = textPoints[i % textPoints.length]
      const tech = filteredTech[i % filteredTech.length]
      const x = Math.random() * width
      const y = Math.random() * height
      
      particlesRef.current.push(new Particle(
        x, y,
        tech.color,
        point.x + (Math.random() - 0.5) * 20,
        point.y + (Math.random() - 0.5) * 20
      ))
    }
  }, [filteredTech])

  // Handle category change
  const handleCategoryChange = (category) => {
    if (category === categoryRef.current) return
    
    setIsTransitioning(true)
    categoryRef.current = category
    setActiveCategory(category)
    
    // Reinitialize particles after short delay
    setTimeout(() => {
      initParticles()
      setIsTransitioning(false)
    }, 100)
  }

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    
    const animate = () => {
      const { width, height } = canvas
      
      // Clear with fade effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.15)'
      ctx.fillRect(0, 0, width, height)
      
      // Update and draw particles
      particlesRef.current.forEach(particle => {
        particle.update(mouseRef.current.x, mouseRef.current.y, mouseRef.current.influence)
        particle.draw(ctx)
      })
      
      // Draw connections
      particlesRef.current.forEach((p1, i) => {
        particlesRef.current.slice(i + 1, i + 10).forEach(p2 => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          
          if (dist < 60) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p1.color + Math.floor((1 - dist / 60) * 40).toString(16).padStart(2, '0')
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })
      
      animationRef.current = requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // Initialize on category change
  useEffect(() => {
    initParticles()
  }, [activeCategory, initParticles])

  // Handle canvas resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (canvas) {
        const container = canvas.parentElement
        canvas.width = container.offsetWidth
        canvas.height = 500
        initParticles()
      }
    }
    
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [initParticles])

  // Mouse handlers
  const handleMouseMove = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    mouseRef.current.x = e.clientX - rect.left
    mouseRef.current.y = e.clientY - rect.top
    mouseRef.current.influence = 1
  }

  const handleMouseLeave = () => {
    mouseRef.current.x = -1000
    mouseRef.current.y = -1000
    mouseRef.current.influence = 0
  }

  return (
    <div className="py-24 bg-dark relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-secondary text-sm font-semibold uppercase tracking-wider">
            Our Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Tech Stack
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Move your mouse to interact with the particles. They form technology names 
            and scatter when you approach them.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/25'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-primary'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Particle Canvas Container */}
        <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm">
          <canvas
            ref={canvasRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full h-[500px] cursor-crosshair"
          />
          
          {/* Overlay tech names */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-center gap-2 pointer-events-none">
            {filteredTech.map((tech) => (
              <motion.span
                key={tech.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ 
                  opacity: 0.7, 
                  scale: 1,
                  color: hoveredTech === tech.name ? tech.color : '#9CA3AF'
                }}
                whileHover={{ opacity: 1 }}
                onMouseEnter={() => setHoveredTech(tech.name)}
                onMouseLeave={() => setHoveredTech(null)}
                className="px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full text-xs font-medium cursor-default transition-colors"
                style={{ 
                  border: `1px solid ${tech.color}30`,
                  textShadow: `0 0 10px ${tech.color}50`
                }}
              >
                {tech.name}
              </motion.span>
            ))}
          </div>
          
          {/* Center indicator */}
          <div className="absolute top-4 left-4 pointer-events-none">
            <div className="flex items-center gap-2 px-3 py-1 bg-black/30 backdrop-blur-sm rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-gray-400">
                {particlesRef.current.length || 0} particles
              </span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            💡 Tip: Move your mouse across the canvas to see the particles react
          </p>
        </div>
      </div>
    </div>
  )
}
