export default function About() {
  return (
    <section id="about" className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src="https://via.placeholder.com/300x300?text=Your+Photo"
              alt="Your Photo"
              className="w-80 h-80 rounded-lg shadow-lg object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              I'm a passionate web developer with 5+ years of experience creating beautiful, functional websites and applications. My journey in tech started with a curiosity about how things work, and it's evolved into a mission to help businesses succeed online.
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              I specialize in building modern, responsive web applications using React, Node.js, and other cutting-edge technologies. Whether it's a startup MVP or an enterprise solution, I focus on delivering quality, scalability, and user experience.
            </p>

            {/* Skills */}
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-secondary mb-4">Key Skills</h3>
              <div className="grid grid-cols-2 gap-3">
                {['React', 'JavaScript', 'Node.js', 'Python', 'MongoDB', 'PostgreSQL', 'Tailwind CSS', 'UI/UX Design'].map((skill) => (
                  <div key={skill} className="bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-lg font-medium">
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-gray-600">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">30+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-gray-600">Years Exp.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
