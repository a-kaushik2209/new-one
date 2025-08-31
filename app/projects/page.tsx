import Navigation from '@/components/Navigation'
import Projects from '@/components/Projects'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Projects - Aryan Kaushik',
  description: 'Discover my latest projects and creative solutions in web development, mobile apps, and innovative digital experiences.',
}

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <Projects />
      <Footer />
    </main>
  )
}