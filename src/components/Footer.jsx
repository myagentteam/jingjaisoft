export default function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Tech Stack', href: '#techstack' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
  ]

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="py-12 bg-darker border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <div
              className="text-2xl font-bold cursor-pointer mb-4 hover:opacity-80 transition-opacity"
              onClick={() => scrollToSection('home')}
            >
              <span className="gradient-text">Jingjai</span>
              <span className="text-white">Soft</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              We transform your business to meet a new S-curve using 
              our technologies and marketing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href.slice(1))}
                    className="text-gray-400 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>1 Empire Tower, 47th Fl.</li>
              <li>South Sathorn Road, Bangkok</li>
              <li>contact@jingjaisoft.com</li>
              <li>(+66) 2016 2843</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} Jingjai Soft. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm text-center md:text-right">
            WE TRANSFORM YOUR BUSINESS TO MEET A NEW S-CURVE USING OUR TECHNOLOGIES AND MARKETING.
          </p>
        </div>
      </div>
    </footer>
  )
}
