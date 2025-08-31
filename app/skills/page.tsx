import Navigation from '@/components/Navigation'
import Skills from '@/components/Skills'
import Footer from '@/components/Footer'
import Galaxy from '@/components/Galaxy'

export const metadata = {
  title: 'Skills - Aryan Kaushik',
  description: 'Explore my technical skills and expertise in web development, programming languages, and modern technologies.',
}

export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden relative">
      {/* Galaxy Background */}
      <div className="fixed inset-0 z-0">
        <Galaxy
          mouseRepulsion={true}
          mouseInteraction={true}
          density={1.2}
          glowIntensity={0.4}
          saturation={0.6}
          hueShift={160}
          speed={0.8}
          twinkleIntensity={0.4}
          rotationSpeed={0.05}
          transparent={true}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <Skills />
        <Footer />
      </div>
    </main>
  )
}