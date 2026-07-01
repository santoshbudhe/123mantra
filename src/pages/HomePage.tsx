import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { BenefitsSection } from '../components/BenefitsSection'
import { FAQSection } from '../components/FAQSection'
import { FinalCTASection } from '../components/FinalCTASection'
import { FirstStepFreeSection } from '../components/FirstStepFreeSection'
import { HeroSection } from '../components/HeroSection'
import { HowItWorksSection } from '../components/HowItWorksSection'
import { PortfolioSection } from '../components/PortfolioSection'
import { TestimonialsSection } from '../components/TestimonialsSection'
import { TrustStrip } from '../components/TrustStrip'
import { WhatWeCreateSection } from '../components/WhatWeCreateSection'
import { WhyWebsitesMatterSection } from '../components/WhyWebsitesMatterSection'

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <div className="relative bg-[#FFFDF7]">
          <HeroSection />
          <TrustStrip />
        </div>
        <div className="mx-auto grid min-w-0 max-w-[1376px] bg-[#FFF9F4] px-4 py-0 md:px-10 lg:grid-cols-[0.9fr_1.25fr] lg:px-0">
          <WhatWeCreateSection />
          <BenefitsSection />
        </div>
        <div className="mx-auto grid min-w-0 max-w-[1376px] bg-[#FFF9F4] px-4 py-0 md:px-10 lg:grid-cols-[1fr_1fr] lg:px-0">
          <PortfolioSection />
          <TestimonialsSection />
        </div>
        <div className="sr-only">
          <WhyWebsitesMatterSection />
          <FirstStepFreeSection />
          <HowItWorksSection />
          <FAQSection />
        </div>
        <FinalCTASection />
      </main>
      <Footer />
    </>
  )
}
