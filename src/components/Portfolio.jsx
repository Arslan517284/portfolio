import { FiExternalLink, FiGithub } from 'react-icons/fi'

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, product management, and admin dashboard.',
      image: 'https://via.placeholder.com/400x300?text=E-Commerce+Platform',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management tool with real-time updates, team features, and analytics.',
      image: 'https://via.placeholder.com/400x300?text=Task+Manager',
      tech: ['React', 'Firebase', 'Tailwind CSS'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
    },
    {
      id: 3,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for managing multiple social media accounts with insights and scheduling.',
      image: 'https://via.placeholder.com/400x300?text=Social+Dashboard',
      tech: ['Next.js', 'PostgreSQL', 'API Integration'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
    },
    {
      id: 4,
      title: 'Learning Platform',
      description: 'Online course platform with video lessons, quizzes, progress tracking, and certificates.',
      image: 'https://via.placeholder.com/400x300?text=Learning+Platform',
      tech: ['React', 'Python', 'PostgreSQL', 'Stripe'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
    },
    {
      id: 5,
      title: 'Weather App',
      description: 'Real-time weather application with forecasting, location services, and beautiful UI.',
      image: 'https://via.placeholder.com/400x300?text=Weather+App',
      tech: ['React', 'OpenWeather API', 'Geolocation'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'Modern, responsive portfolio website showcasing projects and services with smooth animations.',
      image: 'https://via.placeholder.com/400x300?text=Portfolio+Site',
      tech: ['React', 'Tailwind CSS', 'Vite'],
      liveLink: 'https://example.com',
      githubLink: 'https://github.com',
    },
  ]

  return (
    <section id="portfolio" className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              {/* Project Image */}
              <div className="overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="bg-primary bg-opacity-10 text-primary text-xs px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 pt-4 border-t border-gray-200">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:text-secondary transition-colors flex-1 justify-center"
                  >
                    <FiExternalLink size={18} />
                    <span className="text-sm font-medium">Live</span>
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-primary hover:text-secondary transition-colors flex-1 justify-center"
                  >
                    <FiGithub size={18} />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
