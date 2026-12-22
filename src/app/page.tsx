import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/landing/Hero'
import DashboardPreview from '@/components/landing/DashboardPreview'
import SchoolsBar from '@/components/landing/SchoolsBar'
import Features from '@/components/landing/Features'
import CtaBanner from '@/components/landing/CtaBanner'
import ContactSection from '@/components/contact/ContactSection'

export default function LandingPage() {
  return (
    <div className="min-h-[1024px] flex flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <DashboardPreview />
        <SchoolsBar />
        <Features />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
