const teamMembers = [
  {
    name: 'Nattapong Prompunya',
    nickname: 'Ton',
    role: 'Co-founder',
    title: 'Founder Jingjai Soft',
    image: '/team-ton.jpg',
    description: 'Design and develop E-Tax, Digital Mortgage, and ICON REM integration with various systems.',
    experience: [
      { period: '2022 - Present', company: 'Founder, Jingjai Soft' },
      { period: '2018 - 2022', company: 'CTO, ICON Framework Co., Ltd.' },
      { period: '2012 - 2018', company: 'Director of Software Development, ICON Framework' },
    ],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    name: 'Palakorn Dokmaikhow',
    nickname: 'Korn',
    role: 'Co-founder / Fullstack Developer',
    title: 'Fullstack Developer',
    image: '/team-korn.jpg',
    description: 'Expert in full-stack development with extensive experience in building enterprise solutions.',
    experience: [
      { period: '2022 - Present', company: 'Co-founder, Jingjai Soft' },
      { period: '2018 - 2022', company: 'Senior Developer, ICON Framework' },
    ],
    color: 'from-purple-500 to-pink-500',
  },
]

const values = [
  {
    icon: '<svg class="w-10 h-10 mx-auto mb-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>',
    title: 'Purpose-Driven',
    description: 'We create technology that makes a meaningful difference in society.',
  },
  {
    icon: '<svg class="w-10 h-10 mx-auto mb-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>',
    title: 'Collaboration',
    description: 'Working together to achieve exceptional results for our clients.',
  },
  {
    icon: '<svg class="w-10 h-10 mx-auto mb-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>',
    title: 'Excellence',
    description: 'Committed to delivering the highest quality in everything we do.',
  },
  {
    icon: '<svg class="w-10 h-10 mx-auto mb-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>',
    title: 'Innovation',
    description: 'Continuously exploring new technologies and creative solutions.',
  },
]

export default function Team() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeInUp">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">
            Meet The Team
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6">
            Our Experts
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We are an interdisciplinary team of experts with skills in 
            research, strategy, design, and engineering.
          </p>
        </div>

        {/* Team Members */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="p-8 bg-white/5 border border-white/10 rounded-2xl relative overflow-hidden opacity-0 animate-fadeInUp"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Accent */}
              <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${member.color}`} />
              
              <div className="flex items-start gap-6">
                {/* Avatar */}
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden shrink-0">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-tr ${member.color} opacity-20`} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">({member.nickname})</p>
                  <p className="text-gray-400 text-sm mb-4">{member.role}</p>
                  <p className="text-gray-300 text-sm">{member.description}</p>
                </div>
              </div>

              {/* Experience Timeline */}
              <div className="mt-6 pt-6 border-t border-white/10">
                <h4 className="text-sm font-semibold text-gray-400 mb-3">Experience</h4>
                <div className="space-y-3">
                  {member.experience.map((exp, expIndex) => (
                    <div key={expIndex} className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <div className="flex-1">
                        <div className="text-sm text-gray-300">{exp.company}</div>
                        <div className="text-xs text-gray-500">{exp.period}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Values */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-10 opacity-0 animate-fadeInUp delay-200">Our Values</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-6 opacity-0 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div dangerouslySetInnerHTML={{ __html: value.icon }} />
                <h4 className="font-semibold mb-2">{value.title}</h4>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
