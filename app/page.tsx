import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden relative">
      <div className="absolute top-0 left-0 right-0 z-50">
        <Navigation />
      </div>
      <Hero />
      <Footer />
    </main>
  )
}