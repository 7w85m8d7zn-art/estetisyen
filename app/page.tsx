'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { SeoSync } from '@/components/providers/SeoSync'
import { HeroSection } from '@/components/sections/Hero'
import { TrustSection } from '@/components/sections/Trust'
import { ServicesSection } from '@/components/sections/Services'
import { TimelineSection } from '@/components/sections/Timeline'
import { ResultsSection } from '@/components/sections/Results'
import { VideosSection } from '@/components/sections/Videos'
import { ContactBandSection } from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <SeoSync page="home" />
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <ServicesSection />
        <TimelineSection />
        <ResultsSection />
        <VideosSection />
        <ContactBandSection />
      </main>
      <Footer />
    </>
  )
}
