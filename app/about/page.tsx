import Navigation from '@/components/Navigation'
import About from '@/components/About'
import Footer from '@/components/Footer'
import AboutBackground from '@/components/AboutBackground'

export const metadata = {
  title: 'About - Aryan Kaushik',
  description: 'Learn more about Aryan Kaushik - passionate developer and programmer pursuing B.Tech in Information Technology.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen text-white overflow-x-hidden relative">
      {/* Combined Background */}
      <AboutBackground />
      
      {/* Content */}
      <div className="relative z-10">
        <Navigation />
        <About />
        <Footer />
      </div>
    </main>
  )
}