'use client'

import React, { useEffect, useRef } from "react";

interface ParticlesProps {
  particleCount?: number;
  particleSpread?: number;
  speed?: number;
  particleColors?: string[];
  moveParticlesOnHover?: boolean;
  particleHoverFactor?: number;
  alphaParticles?: boolean;
  particleBaseSize?: number;
  sizeRandomness?: number;
  cameraDistance?: number;
  disableRotation?: boolean;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  color: string;
  opacity: number;
  element: HTMLDivElement;
}

const Particles: React.FC<ParticlesProps> = ({
  particleCount = 200,
  particleSpread = 10,
  speed = 0.1,
  particleColors = ['#10b981', '#34d399', '#6ee7b7', '#ffffff'],
  moveParticlesOnHover = false,
  particleHoverFactor = 1,
  alphaParticles = true,
  particleBaseSize = 100,
  sizeRandomness = 1,
  cameraDistance = 20,
  disableRotation = false,
  className,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number>();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear existing particles
    container.innerHTML = '';
    particlesRef.current = [];

    // Initialize particles with DOM elements
    for (let i = 0; i < particleCount; i++) {
      const particle: Particle = {
        x: Math.random() * 100,
        y: Math.random() * 100,
        z: Math.random() * 100,
        vx: (Math.random() - 0.5) * speed * 2,
        vy: (Math.random() - 0.5) * speed * 2,
        vz: (Math.random() - 0.5) * speed * 0.5,
        size: particleBaseSize * (0.3 + Math.random() * sizeRandomness),
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
        opacity: alphaParticles ? 0.4 + Math.random() * 0.6 : 1,
        element: document.createElement('div'),
      };

      // Style the particle element
      particle.element.className = 'absolute rounded-full pointer-events-none';
      particle.element.style.width = `${particle.size / 15}px`;
      particle.element.style.height = `${particle.size / 15}px`;
      particle.element.style.backgroundColor = particle.color;
      particle.element.style.opacity = particle.opacity.toString();
      particle.element.style.boxShadow = `0 0 ${particle.size / 8}px ${particle.color}`;
      particle.element.style.willChange = 'transform';

      container.appendChild(particle.element);
      particlesRef.current.push(particle);
    }

    // Animation loop with direct DOM manipulation
    const animate = () => {
      particlesRef.current.forEach(particle => {
        // Update positions
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.z += particle.vz;

        // Wrap around screen edges
        if (particle.x > 100) particle.x = -5;
        if (particle.x < -5) particle.x = 100;
        if (particle.y > 100) particle.y = -5;
        if (particle.y < -5) particle.y = 100;
        if (particle.z > 100) particle.z = 0;
        if (particle.z < 0) particle.z = 100;

        // Apply transform directly to DOM element
        const scale = 0.3 + (particle.z / 100) * 0.7;
        particle.element.style.transform = `translate(${particle.x}vw, ${particle.y}vh) scale(${scale})`;
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    // Start animation
    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      // Clean up DOM elements
      container.innerHTML = '';
      particlesRef.current = [];
    };
  }, [particleCount, speed, particleColors, alphaParticles, particleBaseSize, sizeRandomness]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ background: 'transparent' }}
    />
  );
};

export default Particles;