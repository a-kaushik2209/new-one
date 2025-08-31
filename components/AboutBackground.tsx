'use client'

import React from 'react';
import Lightning from './Lightning';
import Particles from './Particles';

const AboutBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black" />
      
      {/* Particles Layer - Always visible */}
      <div className="absolute inset-0 opacity-80">
        <Particles
          particleColors={['#10b981', '#34d399', '#6ee7b7', '#ffffff']}
          particleCount={120}
          particleSpread={8}
          speed={0.3}
          particleBaseSize={60}
          moveParticlesOnHover={false}
          alphaParticles={true}
          disableRotation={false}
          sizeRandomness={1.2}
          className="w-full h-full"
        />
      </div>
      
      {/* Lightning Layer - Periodic flashes */}
      <div className="absolute inset-0 mix-blend-screen">
        <Lightning
          hue={180}
          xOffset={0}
          speed={1.0}
          intensity={1.5}
          size={1.4}
          flashInterval={10}
          flashDuration={1.2}
        />
      </div>
      
      {/* Overlay gradient for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
    </div>
  );
};

export default AboutBackground;