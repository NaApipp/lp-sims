import Footer from '@/components/layout/Footer'
import Hero from '@/components/landing/Hero'
import DashboardPreview from '@/components/landing/DashboardPreview'
import SchoolsBar from '@/components/landing/SchoolsBar'
import AboutSection from '@/components/landing/AboutSection'
import VisionMissionSection from '@/components/landing/VisionMissionSection'
import Features from '@/components/landing/Features'
import TestimonialsSection from '@/components/landing/TestimonialsSection'
import FaqSection from '@/components/landing/FaqSection'
import CtaBanner from '@/components/landing/CtaBanner'
import ContactSection from '@/components/contact/ContactSection'

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <main className="flex-1">
        <section className="pt-section-sm md:pt-section-lg pb-section-sm md:pb-section-lg px-gutter-md md:px-page-margin">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-gutter-lg items-center">
            <Hero />
            <DashboardPreview />
          </div>
        </section>
        <SchoolsBar />
        <AboutSection />
        <VisionMissionSection />
        <Features />
        <TestimonialsSection />
        <FaqSection />
        <CtaBanner />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}