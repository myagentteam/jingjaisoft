import { useState, useEffect, useRef } from 'react'

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('')
  const [showCursor, setShowCursor] = useState(true)
  const [showPrompt, setShowPrompt] = useState(false)
  const [typingComplete, setTypingComplete] = useState(false)
  
  const fullText = `Welcome to Jingjai Soft

We Create Meaningful Impact

Jingjai Soft is a software design, data analysis, and technology company.
We bring meaningful innovations with excellence to society.

Type 'start' to begin or 'services' to view our services.`

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    // Cursor blink effect
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 530)

    // Show prompt first
    setTimeout(() => setShowPrompt(true), 500)

    return () => clearInterval(cursorInterval)
  }, [])

  useEffect(() => {
    if (!showPrompt) return

    let index = 0
    const typingInterval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(typingInterval)
        setTypingComplete(true)
      }
    }, 35)

    return () => clearInterval(typingInterval)
  }, [showPrompt])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-20">
      {/* Terminal Window */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
        {/* Terminal Header */}
        <div className="flex items-center gap-2 bg-terminal-header px-4 py-3 rounded-t-lg border-b border-terminal-border">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <div className="ml-4 text-terminal-dim text-sm">jingjai@portfolio: ~</div>
        </div>

        {/* Terminal Body */}
        <div className="bg-terminal-bg p-6 md:p-8 rounded-b-lg font-mono text-sm md:text-base min-h-[500px] overflow-hidden">
          {/* Command Prompt Line */}
          <div className="mb-4">
            {showPrompt && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-terminal-prompt">jingjai@portfolio:~$</span>
                <span className="text-terminal-command">cat welcome.txt</span>
              </div>
            )}
          </div>

          {/* Typed Content */}
          <div className="whitespace-pre-wrap leading-relaxed">
            <span className="text-terminal-text">{displayedText}</span>
            <span className={`inline-block w-2.5 h-5 bg-terminal-cursor align-middle ml-0.5 ${showCursor ? 'opacity-100' : 'opacity-0'}`} />
          </div>

          {/* Commands after typing complete */}
          {typingComplete && (
            <div className="mt-6 pt-4 border-t border-terminal-border">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-terminal-prompt">jingjai@portfolio:~$</span>
                <span className="text-terminal-dim">_</span>
              </div>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-5 py-2 bg-terminal-button text-terminal-text rounded font-mono text-sm hover:bg-terminal-button-hover transition-colors border border-terminal-border"
                >
                  ./start-project.sh
                </button>
                <button
                  onClick={() => scrollToSection('services')}
                  className="px-5 py-2 bg-terminal-button text-terminal-text rounded font-mono text-sm hover:bg-terminal-button-hover transition-colors border border-terminal-border"
                >
                  ./view-services.sh
                </button>
              </div>

              {/* Stats in terminal style */}
              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { number: '10+', label: 'Years Experience' },
                  { number: '50+', label: 'Projects Completed' },
                  { number: '20+', label: 'Team Members' },
                  { number: '100%', label: 'Client Satisfaction' },
                ].map((stat, index) => (
                  <div key={index} className="bg-terminal-border/30 p-3 rounded border border-terminal-border">
                    <div className="text-terminal-accent text-xl md:text-2xl font-bold">
                      {stat.number}
                    </div>
                    <div className="text-terminal-dim text-xs mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Background Effects - Subtle Matrix-like rain */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 to-black" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,0,0.03)_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="w-full h-full bg-scanline" />
      </div>
    </div>
  )
}
