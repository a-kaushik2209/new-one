'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Play } from 'lucide-react'
import Link from 'next/link'

const Projects = () => {
  const projects = [
    {
      title: 'EcoTrack - Sustainability Platform',
      description: 'A comprehensive platform for tracking and reducing carbon footprint with AI-powered recommendations and community challenges.',
      image: '/api/placeholder/600/400',
      tags: ['React', 'Node.js', 'MongoDB', 'AI/ML', 'Chart.js'],
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'CryptoVault - Portfolio Tracker',
      description: 'Real-time cryptocurrency portfolio tracker with advanced analytics, price alerts, and market insights.',
      image: '/api/placeholder/600/400',
      tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'WebSocket', 'TradingView'],
      github: '#',
      live: '#',
      featured: true
    },
    {
      title: 'StudySync - Collaborative Learning',
      description: 'A collaborative study platform with video calls, shared whiteboards, and progress tracking for students.',
      image: '/api/placeholder/600/400',
      tags: ['React', 'WebRTC', 'Socket.io', 'Express', 'Canvas API'],
      github: '#',
      live: '#',
      featured: false
    },
    {
      title: 'TaskFlow - Project Management',
      description: 'Intuitive project management tool with Kanban boards, time tracking, and team collaboration features.',
      image: '/api/placeholder/600/400',
      tags: ['Vue.js', 'Python', 'Django', 'PostgreSQL', 'Redis'],
      github: '#',
      live: '#',
      featured: false
    },
    {
      title: 'WeatherWise - Smart Weather App',
      description: 'AI-powered weather application with personalized recommendations and severe weather alerts.',
      image: '/api/placeholder/600/400',
      tags: ['React Native', 'OpenWeather API', 'Machine Learning', 'Push Notifications'],
      github: '#',
      live: '#',
      featured: false
    },
    {
      title: 'CodeShare - Developer Community',
      description: 'A platform for developers to share code snippets, collaborate on projects, and learn from each other.',
      image: '/api/placeholder/600/400',
      tags: ['Next.js', 'Prisma', 'Supabase', 'Monaco Editor', 'Tailwind'],
      github: '#',
      live: '#',
      featured: false
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  }

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
          Featured Projects
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          A showcase of my latest work and creative solutions
        </p>
      </motion.div>

      {/* Featured Projects */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mb-16"
      >
        <h3 className="text-2xl font-semibold text-white mb-8 text-center">
          🌟 Featured Work
        </h3>
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.filter(p => p.featured).map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-effect rounded-2xl overflow-hidden hover-lift group"
            >
              <div className="relative h-64 bg-gradient-to-br from-emerald-600/20 to-emerald-800/20 flex items-center justify-center">
                <div className="text-6xl opacity-20">🚀</div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
              </div>
              
              <div className="p-8">
                <h4 className="text-2xl font-semibold text-white mb-3 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-emerald-600/20 text-emerald-300 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center px-4 py-2 glass-effect rounded-lg text-gray-300 hover:text-emerald-400 transition-colors"
                  >
                    <Github size={18} className="mr-2" />
                    Code
                  </motion.a>
                  <motion.a
                    href={project.live}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
                  >
                    <ExternalLink size={18} className="mr-2" />
                    Live Demo
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Other Projects */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-semibold text-white mb-8 text-center">
          More Projects
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.filter(p => !p.featured).map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-effect rounded-xl overflow-hidden hover-lift group"
            >
              <div className="relative h-48 bg-gradient-to-br from-emerald-600/10 to-emerald-800/10 flex items-center justify-center">
                <div className="text-4xl opacity-20">💡</div>
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-emerald-600/20 text-emerald-300 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 text-gray-400 text-xs">
                      +{project.tags.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex space-x-3">
                  <motion.a
                    href={project.github}
                    whileHover={{ scale: 1.1 }}
                    className="p-2 glass-effect rounded-lg text-gray-300 hover:text-emerald-400 transition-colors"
                  >
                    <Github size={16} />
                  </motion.a>
                  <motion.a
                    href={project.live}
                    whileHover={{ scale: 1.1 }}
                    className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition-colors"
                  >
                    <ExternalLink size={16} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mt-16"
      >
        <p className="text-gray-400 mb-6">
          Want to see more of my work or collaborate on a project?
        </p>
        <Link href="/contact">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-full transition-all duration-300 emerald-glow hover-lift cursor-pointer"
          >
            <Play size={20} className="mr-2" />
            Let's Work Together
          </motion.div>
        </Link>
      </motion.div>
    </section>
  )
}

export default Projects