import { FiCode, FiDesign, FiTrendingUp, FiSmartphone, FiRefreshCw, FiHeadphones } from 'react-icons/fi'

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies like React, Node.js, and more.',
      icon: FiCode,
    },
    {
      id: 2,
      title: 'UI/UX Design',
      description: 'Beautiful, user-centered designs that engage visitors and drive conversions.',
      icon: FiDesign,
    },
    {
      id: 3,
      title: 'Performance Optimization',
      description: 'Fast-loading websites optimized for search engines and user experience.',
      icon: FiTrendingUp,
    },
    {
      id: 4,
      title: 'Responsive Design',
      description: 'Mobile-first, fully responsive designs that work perfectly on all devices.',
      icon: FiSmartphone,
    },
    {
      id: 5,
      title: 'Maintenance & Support',
      description: 'Ongoing support, updates, and maintenance to keep your site running smoothly.',
      icon: FiRefreshCw,
    },
    {
      id: 6,
      title: 'Consulting',
      description: 'Expert advice on web strategy, technology stack, and best practices.',
      icon: FiHeadphones,
    },
  ]

  return (
    <section id="services" className="section">
      <div className="container">
        <h2 className="section-title">Services</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div key={service.id} className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300">
                <div className="text-primary mb-4 text-4xl">
                  <Icon />
                </div>
                <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
