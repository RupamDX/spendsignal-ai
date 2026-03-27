import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Solution from '@/components/Solution'
import HowItWorks from '@/components/HowItWorks'
import Demo from '@/components/Demo'
import About from '@/components/About'
import Testimonial from '@/components/Testimonial'
import Contact from '@/components/Contact'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-space">
      <Navigation />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Demo />
      <About />
      <Testimonial />
      <Contact />
      <CTA />
      <Footer />
    </main>
  )
}
