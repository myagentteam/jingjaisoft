import React, { useState, useEffect, useRef } from 'react'

const testimonials = [
  {
    id: 1,
    name: 'Somsak P.',
    position: 'CEO, TechCorp Thailand',
    content: 'Jingjai Soft transformed our business with their innovative solutions. Their team delivered a robust e-commerce platform that exceeded our expectations.',
    avatar: 'SP',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 2,
    name: 'Kannika L.',
    position: 'Director, DataFlow Inc.',
    content: 'Professional, knowledgeable, and delivers on time. The data analytics dashboard they built helped us make better business decisions.',
    avatar: 'KL',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 3,
    name: 'Pinit S.',
    position: 'CTO, StartupHub',
    content: 'Outstanding technical expertise! They understood our vision and turned it into reality. Highly recommend for any software project.',
    avatar: 'PS',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: 4,
    name: 'Waraporn K.',
    position: 'Manager, Retail Plus',
    content: 'The team at Jingjai Soft is exceptional. They provided excellent consultation and delivered a scalable solution for our retail business.',
    avatar: 'WK',
    color: 'from-orange-500 to-red-500',
  },
]

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <div 
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            What Clients Say
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say 
            about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`relative p-8 bg-white/5 border border-white/10 rounded-2xl transition-all duration-500 hover:border-primary/30 hover:bg-white/10 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                transitionDelay: `${index * 100}ms`,
                transform: activeIndex === index ? 'scale(1.02)' : 'scale(1)'
              }}
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-6 text-6xl text-primary/10 font-serif">"</div>

              {/* Content */}
              <div className="relative z-10">
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {testimonial.content}
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold`}>
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.position}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeIndex === index 
                  ? 'bg-primary w-8' 
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        {/* Stats Section */}
        <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {[
            { number: '50+', label: 'Projects Completed' },
            { number: '30+', label: 'Happy Clients' },
            { number: '98%', label: 'On-Time Delivery' },
            { number: '5+', label: 'Years Experience' },
          ].map((stat, index) => (
            <div key={index} className="text-center p-6 bg-white/5 border border-white/10 rounded-xl">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
