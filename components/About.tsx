'use client'

import { motion } from 'framer-motion'
import { GraduationCap, Target, Heart } from 'lucide-react'
import MagicBento from './MagicBento'
import TiltedCard from './TiltedCard'

const About = () => {


  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl sm:text-5xl font-bold text-gradient mb-4">
          About Me
        </h2>
        <p className="text-xl text-gray-400 dark:text-gray-400 text-gray-600 max-w-2xl mx-auto">
          Passionate about creating innovative solutions and pushing the boundaries of technology
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Left Column - Text Content with Tilt Effect */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col gap-8"
        >
          {/* Education Card */}
          <div className="w-full">
            <TiltedCard
              imageSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='220' viewBox='0 0 500 220'%3E%3Crect width='500' height='220' fill='transparent'/%3E%3C/svg%3E"
              altText="Education"
              captionText=""
              containerHeight="220px"
              containerWidth="100%"
              imageHeight="220px"
              imageWidth="100%"
              scaleOnHover={1.03}
              rotateAmplitude={6}
              showMobileWarning={false}
              showTooltip={false}
              displayOverlayContent={true}
              overlayContent={
                <div className="w-full h-full glass-effect rounded-2xl p-8 hover-lift flex flex-col justify-center min-h-[220px]">
                  <div className="flex items-center mb-4">
                    <GraduationCap className="text-emerald-400 mr-3 flex-shrink-0" size={28} />
                    <h3 className="text-2xl font-semibold text-white">Education</h3>
                  </div>
                  <h4 className="text-xl font-medium text-emerald-300 mb-2">
                    Maharaja Agrasen Institute of Technology
                  </h4>
                  <p className="text-gray-300 mb-2">
                    B.Tech in Information Technology and Engineering
                  </p>
                  <p className="text-gray-400">2024 - Present • GPA: 8.48</p>
                </div>
              }
            />
          </div>

          {/* Future Plans Card */}
          <div className="w-full">
            <TiltedCard
              imageSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='220' viewBox='0 0 500 220'%3E%3Crect width='500' height='220' fill='transparent'/%3E%3C/svg%3E"
              altText="Future Plans"
              captionText=""
              containerHeight="220px"
              containerWidth="100%"
              imageHeight="220px"
              imageWidth="100%"
              scaleOnHover={1.03}
              rotateAmplitude={6}
              showMobileWarning={false}
              showTooltip={false}
              displayOverlayContent={true}
              overlayContent={
                <div className="w-full h-full glass-effect rounded-2xl p-8 hover-lift flex flex-col justify-center min-h-[220px]">
                  <div className="flex items-center mb-4">
                    <Target className="text-emerald-400 mr-3 flex-shrink-0" size={28} />
                    <h3 className="text-2xl font-semibold text-white">Future Plans</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    I'm looking forward to specializing in machine learning and contributing to 
                    projects. My goal is to work with innovative companies that are pushing 
                    the boundaries of technology.
                  </p>
                </div>
              }
            />
          </div>

          {/* Interests Card */}
          <div className="w-full">
            <TiltedCard
              imageSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='220' viewBox='0 0 500 220'%3E%3Crect width='500' height='220' fill='transparent'/%3E%3C/svg%3E"
              altText="Interests"
              captionText=""
              containerHeight="220px"
              containerWidth="100%"
              imageHeight="220px"
              imageWidth="100%"
              scaleOnHover={1.03}
              rotateAmplitude={6}
              showMobileWarning={false}
              showTooltip={false}
              displayOverlayContent={true}
              overlayContent={
                <div className="w-full h-full glass-effect rounded-2xl p-8 hover-lift flex flex-col justify-center min-h-[220px]">
                  <div className="flex items-center mb-4">
                    <Heart className="text-emerald-400 mr-3 flex-shrink-0" size={28} />
                    <h3 className="text-2xl font-semibold text-white">Interests</h3>
                  </div>
                  <p className="text-gray-300 leading-relaxed">
                    Outside of coding, I enjoy playing football, chess and watching movies. I also participate 
                    in hackathons and coding competitions to challenge myself and stay sharp.
                  </p>
                </div>
              }
            />
          </div>
        </motion.div>

        {/* Right Column - MagicBento */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <MagicBento
            textAutoHide={true}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            spotlightRadius={300}
            particleCount={12}
            glowColor="16, 185, 129"
          />
        </motion.div>
      </div>
    </section>
  )
}

export default About