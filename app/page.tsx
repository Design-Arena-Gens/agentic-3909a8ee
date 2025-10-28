"use client";

import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Globe, Server, Smartphone, ChevronDown } from 'lucide-react';

export default function Home() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="#" className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Portfolio
            </a>
            <div className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('about')} className="hover:text-blue-600 transition-colors">About</button>
              <button onClick={() => scrollToSection('skills')} className="hover:text-blue-600 transition-colors">Skills</button>
              <button onClick={() => scrollToSection('projects')} className="hover:text-blue-600 transition-colors">Projects</button>
              <button onClick={() => scrollToSection('contact')} className="hover:text-blue-600 transition-colors">Contact</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Full Stack Developer
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8">
            Building scalable web applications with modern technologies
          </p>
          <div className="flex justify-center space-x-4 mb-12">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow">
              <Github className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
               className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow">
              <Linkedin className="w-6 h-6" />
            </a>
            <a href="mailto:contact@example.com"
               className="p-3 bg-white dark:bg-gray-800 rounded-full shadow-lg hover:shadow-xl transition-shadow">
              <Mail className="w-6 h-6" />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('about')}
            className="animate-bounce"
          >
            <ChevronDown className="w-8 h-8 text-gray-400" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">About Me</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
            I'm a passionate full stack developer with expertise in building modern web applications.
            I specialize in creating responsive, user-friendly interfaces and robust backend systems
            that scale. With a strong foundation in both frontend and backend technologies, I bring
            ideas to life through clean, efficient code.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            I'm constantly learning and staying up-to-date with the latest industry trends and best
            practices. I believe in writing maintainable code, following design patterns, and building
            applications that provide real value to users.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCard
              icon={<Code2 className="w-8 h-8" />}
              title="Frontend Development"
              skills={["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"]}
            />
            <SkillCard
              icon={<Server className="w-8 h-8" />}
              title="Backend Development"
              skills={["Node.js", "Express", "Python", "Django", "REST APIs"]}
            />
            <SkillCard
              icon={<Database className="w-8 h-8" />}
              title="Database & Cloud"
              skills={["PostgreSQL", "MongoDB", "Redis", "AWS", "Docker"]}
            />
            <SkillCard
              icon={<Globe className="w-8 h-8" />}
              title="Web Technologies"
              skills={["HTML5", "CSS3", "JavaScript", "WebSocket", "GraphQL"]}
            />
            <SkillCard
              icon={<Smartphone className="w-8 h-8" />}
              title="Mobile & Responsive"
              skills={["React Native", "PWA", "Mobile-First", "Responsive Design"]}
            />
            <SkillCard
              icon={<Code2 className="w-8 h-8" />}
              title="Tools & Practices"
              skills={["Git", "CI/CD", "Testing", "Agile", "DevOps"]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-white dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="E-Commerce Platform"
              description="Full-featured online store with payment integration, inventory management, and admin dashboard."
              tech={["Next.js", "Node.js", "PostgreSQL", "Stripe"]}
              githubUrl="#"
              liveUrl="#"
            />
            <ProjectCard
              title="Task Management App"
              description="Collaborative project management tool with real-time updates and team collaboration features."
              tech={["React", "Express", "MongoDB", "Socket.io"]}
              githubUrl="#"
              liveUrl="#"
            />
            <ProjectCard
              title="Analytics Dashboard"
              description="Data visualization platform with interactive charts and real-time metrics tracking."
              tech={["Vue.js", "Python", "Redis", "Chart.js"]}
              githubUrl="#"
              liveUrl="#"
            />
            <ProjectCard
              title="Social Media API"
              description="RESTful API for a social networking platform with authentication and file uploads."
              tech={["Node.js", "Express", "JWT", "AWS S3"]}
              githubUrl="#"
              liveUrl="#"
            />
            <ProjectCard
              title="Weather Forecast App"
              description="Beautiful weather application with location-based forecasts and interactive maps."
              tech={["React", "TypeScript", "API Integration"]}
              githubUrl="#"
              liveUrl="#"
            />
            <ProjectCard
              title="Portfolio CMS"
              description="Content management system for portfolio websites with drag-and-drop builder."
              tech={["Next.js", "Tailwind", "Prisma", "PostgreSQL"]}
              githubUrl="#"
              liveUrl="#"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Get In Touch</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:contact@example.com"
              className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              Send Email
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg hover:shadow-lg transition-shadow font-semibold border border-gray-200 dark:border-gray-700"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-600 dark:text-gray-400">
          <p>&copy; 2025 Full Stack Developer Portfolio. Built with Next.js & Tailwind CSS.</p>
        </div>
      </footer>
    </div>
  );
}

function SkillCard({ icon, title, skills }: { icon: React.ReactNode; title: string; skills: string[] }) {
  return (
    <div className="bg-white dark:bg-gray-900 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow">
      <div className="text-blue-600 mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <ul className="space-y-2">
        {skills.map((skill, index) => (
          <li key={index} className="text-gray-600 dark:text-gray-300">{skill}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ title, description, tech, githubUrl, liveUrl }: {
  title: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
      <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600"></div>
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tech.map((item, index) => (
            <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full text-sm">
              {item}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <a href={githubUrl} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">
            <Github className="w-5 h-5" />
            Code
          </a>
          <a href={liveUrl} className="flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-blue-600 transition-colors">
            <ExternalLink className="w-5 h-5" />
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}
