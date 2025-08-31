import Navigation from '@/components/Navigation'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Contact - Aryan Kaushik',
  description: 'Get in touch with Aryan Kaushik for collaboration opportunities, project discussions, or any inquiries.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden">
      <Navigation />
      <Contact />
      <Footer />
    </main>
  )
}