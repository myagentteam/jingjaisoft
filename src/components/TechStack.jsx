import React, { useRef, useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const technologies = [
  { name: 'React', category: 'frontend', color: '#61DAFB' },
  { name: 'Vue', category: 'frontend', color: '#4FC08D' },
  { name: 'Angular', category: 'frontend', color: '#DD0031' },
  { name: 'Next.js', category: 'frontend', color: '#ffffff' },
  { name: 'Tailwind', category: 'frontend', color: '#06B6D4' },
  { name: 'Bootstrap', category: 'frontend', color: '#7952B3' },
  { name: 'Node.js', category: 'backend', color: '#339933' },
  { name: 'Python', category: 'backend', color: '#3776AB' },
  { name: 'Go', category: 'backend', color: '#00ADD8' },
  { name: 'Rust', category: 'backend', color: '#DEA584' },
  { name: 'Express', category: 'backend', color: '#ffffff' },
  { name: 'FastAPI', category: 'backend', color: '#009688' },
  { name: 'PostgreSQL', category: 'database', color: '#336791' },
  { name: 'MongoDB', category: 'database', color: '#47A248' },
  { name: 'Redis', category: 'database', color: '#DC382D' },
  { name: 'MySQL', category: 'database', color: '#4479A1' },
  { name: 'AWS', category: 'cloud', color: '#FF9900' },
  { name: 'GCP', category: 'cloud', color: '#4285F4' },
  { name: 'Azure', category: 'cloud', color: '#0078D4' },
  { name: 'Docker', category: 'cloud', color: '#2496ED' },
  { name: 'Kubernetes', category: 'cloud', color: '#326CE5' },
]

const categories = [
  { id: 'frontend', label: 'Frontend', icon: '🎨' },
  { id: 'backend', label: 'Backend', icon: '⚡' },
  { id: 'database', label: 'Database', icon: '🗄️' },
  { id: 'cloud', label: 'Cloud & DevOps', icon: '☁️' },
]

// Floating text messages
const greetingMessages = [
  { text: 'HELLO', color: '#0ea5e9' },
  { text: 'สวัสดี', color: '#6366f1' },
  { text: 'HI THERE', color: '#10b981' },
  { text: 'WELCOME', color: '#f59e0b' },
  { text: '✨ MAGIC', color: '#ec4899' },
  { text: 'CODE', color: '#8b5cf6' },
  { text: 'BUILD', color: '#14b8a6' },
  { text: 'CREATE', color: '#f97316' },
  { text: 'INNOVATE', color: '#06b6d4' },
]

// Particle class for floating text
class FloatingText {
  constructor(x, y, text, color, canvasWidth, canvasHeight) {
    this.x = x
    this.y = y
    this.text = text
    this.color = color
    this.canvasWidth = canvasWidth
    this.canvasHeight = canvasHeight
    this.vx = (Math.random() - 0.5) * 1.5
    this.vy = -Math.random() * 0.5 - 0.2 // Move upward
    this.opacity = 0
    this.fadeIn = true
    this.life = 0
    this.maxLife = 300 + Math.random() * 200
    this.size = 14 + Math.random() * 8
    this.rotation = (Math.random() - 0.5) * 0.02
    this.rotationSpeed = (Math.random() - 0.5) * 0.01
  }

  update() {
    this.x += this.vx
    this.y += this.vy
    this.vx += (Math.random() - 0.5) * 0.1
    this.rotation += this.rotationSpeed
    
    // Fade in/out
    if (this.fadeIn && this.opacity < 1) {
      this.opacity += 0.02
      if (this.opacity >= 1) this.fadeIn = false
    } else if (!this.fadeIn) {
      this.life++
      if (this.life > this.maxLife - 50) {
        this.opacity -= 0.02
      }
    }
    
    // Wrap around screen
    if (this.y < -50) {
      this.y = this.canvasHeight + 50
      this.x = Math.random() * this.canvasWidth
    }
    if (this.x < -100) this.x = this.canvasWidth + 100
    if (this.x > this.canvasWidth + 100) this.x = -100
  }

  draw(ctx) {
    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rotation)
    ctx.font = `bold ${this.size}px "Fira Code", monospace`
    ctx.fillStyle = this.color + Math.floor(this.opacity * 255).toString(16).padStart(2, '0')
    ctx.textAlign = 'center'
    ctx.shadowColor = this.color
    ctx.shadowBlur = 15
    ctx.fillText(this.text, 0, 0)
    ctx.restore()
  }

  isDead() {
    return this.opacity <= 0 && this.life > this.maxLife - 50
  }
}

// Tech badge particle
class TechParticle {
  constructor(x, y, tech, canvasWidth, canvasHeight) {
    this.x = x
    this.y = y
    this.tech = tech
    this.canvasWidth = canvasWidth
    this.canvasHeight = canvasHeight
    this.vx = (Math.random() - 0.5) * 2
    this.vy = (Math.random() - 0.5) * 2
    this.size = 0
    this.targetSize = 35 + Math.random() * 15
    this.opacity = 0
    this.rotation = Math.random() * Math.PI * 2
    this.rotationSpeed = (Math.random() - 0.5) * 0.02
    this.hovered = false
    this.driftOffset = Math.random() * Math.PI * 2
  }

  update(mouseX, mouseY, time) {
    // Gentle floating movement
    this.x += this.vx + Math.sin(time * 0.001 + this.driftOffset) * 0.3
    this.y += this.vy + Math.cos(time * 0.001 + this.driftOffset) * 0.3
    
    // Wrap around
    if (this.x < -50) this.x = this.canvasWidth + 50
    if (this.x > this.canvasWidth + 50) this.x = -50
    if (this.y < -50) this.y = this.canvasHeight + 50
    if (this.y > this.canvasHeight + 50) this.y = -50
    
    // Mouse interaction
    const dx = mouseX - this.x
    const dy = mouseY - this.y
    const dist = Math.sqrt(dx * dx + dy * dy)
    
    if (dist < 100) {
      this.hovered = true
      this.size = Math.min(this.size + 2, this.targetSize * 1.3)
      this.x -= dx * 0.02
      this.y -= dy * 0.02
    } else {
      this.hovered = false
      this.size = Math.max(this.size - 1, this.targetSize)
    }
    
    this.opacity = Math.min(this.opacity + 0.02, 0.9)
    this.rotation += this.rotationSpeed
  }

  draw(ctx) {
    ctx.save()
    ctx.translate(this.x, this.y)
    ctx.rotate(this.rotation)
    
    // Badge background
    ctx.beginPath()
    const r = this.size / 2
    ctx.roundRect(-r, -r, this.size, this.size, 8)
    ctx.fillStyle = this.tech.color + '20'
    ctx.fill()
    ctx.strokeStyle = this.tech.color + '60'
    ctx.lineWidth = 1
    ctx.stroke()
    
    // Tech name
    ctx.font = `bold ${this.size * 0.28}px Inter, sans-serif`
    ctx.fillStyle = this.tech.color
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(this.tech.name, 0, 0)
    
    // Glow when hovered
    if (this.hovered) {
      ctx.shadowColor = this.tech.color
      ctx.shadowBlur = 20
      ctx.beginPath()
      ctx.roundRect(-r - 2, -r - 2, this.size + 4, this.size + 4, 10)
      ctx.strokeStyle = this.tech.color
      ctx.lineWidth = 2
      ctx.stroke()
    }
    
    ctx.restore()
  }
}

export default function TechStack() {
  const canvasRef = useRef(null)
  const floatingTextsRef = useRef([])
  const techParticlesRef = useRef([])
  const animationRef = useRef(null)
  const mouseRef = useRef({ x: -1000, y: -1000 })
  const [activeCategory, setActiveCategory] = useState('frontend')
  const lastSpawnRef = useRef(0)
  
  const filteredTech = technologies.filter(t => t.category === activeCategory)

  // Initialize tech particles
  const initTechParticles = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const { width, height } = canvas
    techParticlesRef.current = []
    
    // Create tech badges
    const techsToShow = [...filteredTech]
    techsToShow.forEach((tech, i) => {
      const angle = (i / techsToShow.length) * Math.PI * 2
      const radius = Math.min(width, height) * 0.3
      const x = width / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * 100
      const y = height / 2 + Math.sin(angle) * radius + (Math.random() - 0.5) * 100
      
      techParticlesRef.current.push(new TechParticle(
        x, y, tech, width, height
      ))
    })
  }, [filteredTech])

  // Spawn floating text
  const spawnFloatingText = (canvas) => {
    const { width, height } = canvas
    const msg = greetingMessages[Math.floor(Math.random() * greetingMessages.length)]
    const x = Math.random() * width
    const y = height + 30
    
    floatingTextsRef.current.push(new FloatingText(
      x, y, msg.text, msg.color, width, height
    ))
  }

  // Handle category change
  const handleCategoryChange = (category) => {
    setActiveCategory(category)
  }

  // Animation loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    
    const animate = (time) => {
      const { width, height } = canvas
      
      // Clear with trail effect
      ctx.fillStyle = 'rgba(10, 10, 15, 0.1)'
      ctx.fillRect(0, 0, width, height)
      
      // Spawn new floating text occasionally
      if (time - lastSpawnRef.current > 2000 && floatingTextsRef.current.length < 8) {
        spawnFloatingText(canvas)
        lastSpawnRef.current = time
      }
      
      // Update and draw floating texts
      floatingTextsRef.current = floatingTextsRef.current.filter(text => {
        text.update()
        text.draw(ctx)
        return !text.isDead()
      })
      
      // Update and draw tech particles
      techParticlesRef.current.forEach(particle => {
        particle.update(mouseRef.current.x, mouseRef.current.y, time)
        particle.draw(ctx)
      })
      
      // Draw connections between nearby tech particles
      techParticlesRef.current.forEach((p1, i) => {
        techParticlesRef.current.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x
          const dy = p1.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          
          if (dist < 150) {
            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p1.tech.color + Math.floor((1 - dist / 150) * 30).toString(16).padStart(2, '0')
            ctx.lineWidth = 1
            ctx.stroke()
          }
        })
      })
      
      animationRef.current = requestAnimationFrame(animate)
    }
    
    animate(0)
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  // Initialize on mount and category change
  useEffect(() => {
    initTechParticles()
  }, [activeCategory, initTechParticles])

  // Handle canvas resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current
      if (canvas) {
        const container = canvas.parentElement
        canvas.width = container.clientWidth
        canvas.height = container.clientHeight
        initTechParticles()
      }
    }
    
    handleResize()
    window.addEventListener('resize', handleResize)
    
    return () => window.removeEventListener('resize', handleResize)
  }, [initTechParticles])

  // Mouse handlers
  const handleMouseMove = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    }
  }

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000 }
  }

  return (
    <div className="py-24 bg-dark relative overflow-hidden">
      {/* Canvas Background */}
      <div className="absolute inset-0">
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full h-full"
        />
      </div>

      {/* Background blur */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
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
            We leverage the latest and most reliable technologies to build 
            scalable, high-performance applications.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-primary to-secondary text-white'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-primary'
              }`}
            >
              <span className="mr-2">{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Instruction */}
        <div className="text-center text-gray-500 text-sm">
          ✨ Move your mouse around • Watch tech badges float • Text floats by randomly
        </div>
      </div>
    </div>
  )
}
