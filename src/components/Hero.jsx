import { Link } from 'react-scroll'
import { FiArrowDown } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-secondary mb-6">
          Hi, I'm <span className="text-primary">Your Name</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Full-Stack Web Developer | UI/UX Designer | Problem Solver
        </p>
        <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
          I build beautiful, responsive websites and applications that help businesses grow and succeed online.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Link
            to="portfolio"
            smooth={true}
            duration={500}
            className="btn btn-primary cursor-pointer text-center"
          >
            View My Work
          </Link>
          <Link
            to="contact"
            smooth={true}
            duration={500}
            className="btn btn-secondary cursor-pointer text-center"
          >
            Get In Touch
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-bounce">
          <Link
            to="about"
            smooth={true}
            duration={500}
            className="inline-block cursor-pointer"
          >
            <FiArrowDown size={32} className="text-primary" />
          </Link>
        </div>
      </div>
    </section>
  )
}
