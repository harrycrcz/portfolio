import Navbar from '@/components/Navbar'
import ProjectCard from '@/components/ProjectCard'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Home() {
  const projects = [
    {
      title: 'Cognitive Science Blog',
      description: 'Modern blogging platform with real-time comments, Firebase integration, and optimized SEO. Built with Next.js App Router demonstrating server-side rendering and static generation.',
      tech: ['Next.js', 'React', 'Firebase', 'Tailwind CSS', 'API Routes'],
      github: 'github.com/harrycrcz/cognitive-science-blog',
      live: 'cognitive-science-blog-owqb.vercel.app/',
      featured: false,
    },
    {
      title: 'Personal Finance Tracker',
      description: 'Comprehensive financial management app with transaction tracking, budget management, and advanced data visualization. Features complex state management and responsive design.',
      tech: ['React', 'Recharts', 'Tailwind CSS', 'Vite', 'LocalStorage'],
      github: 'github.com/harrycrcz/personal-finance-tracker',
      live: 'personal-finance-tracker-iota-sand.vercel.app/',
      featured: false,
    },
    {
      title: 'Task Manager Application',
      description: 'Feature-complete todo list with filtering, persistent storage, and polished UI/UX. Demonstrates React hooks mastery, event handling, and localStorage API integration.',
      tech: ['React', 'JavaScript', 'Tailwind CSS', 'Vite', 'LocalStorage'],
      github: 'github.com/harrycrcz/todo-list-app',
      live: 'todo-list-app-sage-theta.vercel.app/',
      featured: false,
    },
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
          <div className="max-w-4xl mx-auto text-center animate-fadeInUp">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="px-4 py-2 bg-blue-600/10 border border-blue-500/50 rounded-full text-sm text-blue-400">
                Welcome to my portfolio
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Hi, I'm
              <span className="block gradient-text mt-2">Renato Cristaldo</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-2xl mx-auto">
              Full-stack JavaScript developer building modern, scalable web applications with <span className="text-blue-400">React</span> and <span className="text-blue-400">Next.js</span>
            </p>

            {/* Description */}
            <p className="text-slate-500 mb-10 max-w-2xl mx-auto">
              I create responsive, user-centered applications with clean code and modern best practices. 
              Specialized in component architecture, state management, and performance optimization.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a
                href="#projects"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors glow-effect"
              >
                View My Work
              </a>
              <a
                href="https://linkedin.com/in/renato-cristaldo-096023247"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-blue-500/50 hover:border-blue-400 rounded-lg font-semibold transition-colors"
              >
                LinkedIn Profile
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="animate-bounce text-slate-500">
              <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-20 px-6 bg-slate-900/50">
          <div className="max-w-6xl mx-auto">
            {/* Section header */}
            <div className="mb-16 text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
              <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                A showcase of my recent work demonstrating modern web development practices, 
                clean code, and user-centered design.
              </p>
            </div>

            {/* Projects grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <div key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                  <ProjectCard {...project} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-20 px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">About Me</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Left side */}
              <div>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  I'm a full-stack developer with a unique background in psychology and organizational management. 
                  This combination gives me a distinctive perspective on problem-solving and user-centered design.
                </p>

                <p className="text-slate-400 mb-6 leading-relaxed">
                  My journey into technology has equipped me with both technical expertise and strong soft skills. 
                  I excel at building scalable applications, collaborating with teams, and delivering results under pressure.
                </p>

                <p className="text-slate-400 leading-relaxed">
                  I'm passionate about writing clean, maintainable code and staying current with modern web development trends.
                </p>
              </div>

              {/* Right side - Skills */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Skills & Expertise</h3>

                <div className="space-y-6">
                  {/* Skill group 1 */}
                  <div>
                    <h4 className="font-semibold text-blue-400 mb-3">Languages & Frameworks</h4>
                    <div className="flex flex-wrap gap-2">
                      {['JavaScript', 'React', 'Next.js', 'HTML5', 'CSS3'].map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-slate-800 rounded-full text-sm text-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skill group 2 */}
                  <div>
                    <h4 className="font-semibold text-blue-400 mb-3">Backend & Tools</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Node.js', 'Firebase', 'REST APIs', 'Git', 'Vercel'].map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-slate-800 rounded-full text-sm text-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Skill group 3 */}
                  <div>
                    <h4 className="font-semibold text-blue-400 mb-3">Core Competencies</h4>
                    <div className="flex flex-wrap gap-2">
                      {['Component Architecture', 'State Management', 'API Design', 'Responsive Design', 'Performance'].map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-slate-800 rounded-full text-sm text-slate-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-20 px-6 bg-slate-900/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Let's Work Together</h2>
            <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto">
              I'm always interested in hearing about new projects and opportunities. 
              Feel free to reach out if you'd like to collaborate!
            </p>

            {/* Contact links */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
              <a
                href="https://github.com/harrycrcz"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors glow-effect"
              >
                GitHub Profile
              </a>
              <a
                href="https://portfolio-renato.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-slate-600 hover:border-blue-400 rounded-lg font-semibold transition-colors"
              >
                My Portfolio
              </a>
            </div>

            {/* Email as text */}
            <p className="text-slate-400">
              Or reach me at: 
              <span className="text-blue-400 font-semibold ml-2">cristaldomarcelo25@gmail.com</span>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}