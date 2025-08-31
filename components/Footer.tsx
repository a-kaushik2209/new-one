'use client'

import { motion } from 'framer-motion'
import { Heart, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center md:text-left mb-6 md:mb-0"
          >
            <div className="text-2xl font-bold text-gradient mb-2">
              Aryan Kaushik
            </div>
            <p className="text-gray-400 flex items-center justify-center md:justify-start">
              Made with <Heart className="text-emerald-400 mx-2" size={16} /> and lots of coffee
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center md:text-right"
          >
            <p className="text-gray-400 mb-2">
              © 2024 Aryan Kaushik. All rights reserved.
            </p>
            <p className="text-sm text-gray-500">
              Designed & Built with Next.js, TypeScript & Tailwind CSS
            </p>
          </motion.div>
        </div>

        {/* Back to Top Button */}
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 p-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg emerald-glow hover-lift z-50"
          aria-label="Back to top"
        >
          <ArrowUp size={24} />
        </motion.button>
      </div>
    </footer>
  )
}

export default Footer