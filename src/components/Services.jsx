const services = [
  {
    icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>',
    image: '/consulting.jpg',
    title: 'Consulting',
    description: 'We provide consulting services to ensure that your organization is operating at full efficiency and that all users are happy with the solutions.',
  },
  {
    icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>',
    image: '/solutions.jpg',
    title: 'Solutions',
    description: 'We offer top-notch technology that empathizes with end-users. Tailored solutions for your unique business challenges.',
  },
  {
    icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>',
    image: '/design.jpg',
    title: 'Design',
    description: 'User-centered design that combines aesthetics with functionality to create memorable digital experiences.',
  },
  {
    icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    image: '/ecommerce.jpg',
    title: 'eCommerce',
    description: 'Full-featured online stores with seamless payment integration, inventory management, and scalable architecture.',
  },
  {
    icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/></svg>',
    image: '/analytics.jpg',
    title: 'Data Analytics',
    description: 'Transform your raw data into actionable insights with our advanced analytics and visualization solutions.',
  },
  {
    icon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>',
    image: '/enterprise.jpg',
    title: 'Enterprise Solutions',
    description: 'Robust CRM, ERP, and custom enterprise systems designed to streamline your business operations.',
  },
]

const products = [
  { name: 'CMS', description: 'Content Management System' },
  { name: 'eCommerce', description: 'Online Store Platform' },
  { name: 'Realtime Booking', description: 'Booking Management' },
  { name: 'CRM', description: 'Customer Relationship' },
  { name: 'ERP', description: 'Enterprise Resource' },
  { name: 'eTax', description: 'Electronic Tax System' },
]

export default function Services() {
  return (
    <div className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeInUp">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Our Services
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We deliver cutting-edge technology solutions that empower businesses 
            to transform and thrive in the digital age.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-4 bg-white/5 border border-white/10 rounded-2xl card-glow transition-all duration-300 hover:-translate-y-2 opacity-0 animate-fadeInUp overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Service Image */}
              <div className="relative h-40 mb-4 rounded-xl overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darker/80 to-transparent" />
                <div className="absolute bottom-3 left-3 text-primary" dangerouslySetInnerHTML={{ __html: service.icon }} />
              </div>
              
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Products Section */}
        <div className="text-center opacity-0 animate-fadeInUp delay-300">
          <span className="text-secondary text-sm font-semibold uppercase tracking-wider">
            Products
          </span>
          <h3 className="text-3xl font-bold mt-4 mb-10">
            Solutions We Build
          </h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {products.map((product, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-full cursor-default hover:scale-105 transition-transform opacity-0 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="font-semibold text-white">{product.name}</span>
                <span className="text-gray-400 text-sm ml-2">
                  {product.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
