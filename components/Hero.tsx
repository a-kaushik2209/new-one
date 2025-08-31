'use client'

import { motion } from 'framer-motion'
import { ChevronDown, Github, Linkedin, Mail } from 'lucide-react'
import Link from 'next/link'
import PrismaticBurst from './PrismaticBurst'
import { TypingAnimation } from './magicui/typing-animation'
import { MorphingText } from './magicui/morphing-text'
import { InteractiveHoverButton } from './magicui/interactive-hover-button'

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effect - Only show in dark mode */}
      <div className="absolute inset-0 z-0 dark:block hidden">
        <PrismaticBurst
          animationType="rotate3d"
          intensity={1.5}
          speed={0.3}
          distort={2.0}
          paused={false}
          offset={{ x: 0, y: 0 }}
          hoverDampness={0.25}
          rayCount={32}
          mixBlendMode="lighten"
          colors={['#10b981', '#34d399', '#6ee7b7', '#ffffff']}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold whitespace-nowrap"
          >
            <span className="text-white dark:text-white text-gray-900">Hi, I'm </span>
            <TypingAnimation 
              className="text-gradient inline text-6xl sm:text-7xl lg:text-8xl font-metal-mania"
              duration={120}
              delay={1000}
              startOnView={true}
              as="span"
            >
              Aryan Kaushik
            </TypingAnimation>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl sm:text-2xl text-gray-300 dark:text-gray-300 text-gray-600 max-w-2xl mx-auto leading-relaxed"
          >
            <MorphingText 
              texts={["Developer", "Designer", "Freelancer"]}
              className="h-8 sm:h-10 text-xl sm:text-2xl font-normal text-gray-300 dark:text-gray-300 text-gray-600"
            />
            <span className="block mt-2">crafting innovative digital experiences</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg text-gray-400 max-w-xl mx-auto"
          >
            B.Tech IT Student at MAIT with a strong foundation in web development and programming languages
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8"
          >
            <Link href="/projects">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <InteractiveHoverButton className="premium-button-primary text-silver font-bold px-8 py-3 text-lg shadow-2xl">
                  View My Work
                </InteractiveHoverButton>
              </motion.div>
            </Link>

            <Link href="/contact">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <InteractiveHoverButton className="premium-button-secondary text-silver font-bold px-8 py-3 text-lg shadow-2xl">
                  Get In Touch
                </InteractiveHoverButton>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="flex justify-center space-x-6 mt-8"
          >
            {[
              { icon: Github, href: '#', label: 'GitHub' },
              { icon: Linkedin, href: '#', label: 'LinkedIn' },
              { icon: Mail, href: '/contact', label: 'Email' },
            ].map(({ icon: Icon, href, label }) =>
              href.startsWith('/') ? (
                <Link key={label} href={href}>
                  <motion.div
                    whileHover={{ scale: 1.2, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 glass-effect rounded-full text-gray-400 hover:text-emerald-400 transition-all duration-300 hover-lift cursor-pointer"
                    aria-label={label}
                  >
                    <Icon size={24} />
                  </motion.div>
                </Link>
              ) : (
                <motion.a
                  key={label}
                  href={href}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 glass-effect rounded-full text-gray-400 hover:text-emerald-400 transition-all duration-300 hover-lift"
                  aria-label={label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon size={24} />
                </motion.a>
              )
            )}
          </motion.div>
        </motion.div>


      </div>
    </section>
  )
}

export default Hero