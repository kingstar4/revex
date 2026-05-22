import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import ProblemBand from '@/components/sections/ProblemBand'
import HowItWorks from '@/components/sections/HowItWorks'
import SelectYourPath from '@/components/sections/SelectYourPath'
import IndustriesGrid from '@/components/sections/IndustriesGrid'
import ZeroWasteBand from '@/components/sections/ZeroWasteBand'
import SocialProof from '@/components/sections/SocialProof'
import AssessmentCTA from '@/components/sections/AssessmentCTA'
import ContactSection from '@/components/sections/ContactSection'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <main className="w-full overflow-hidden">
      <Navbar />
      <Hero />
      <ProblemBand />
      <HowItWorks />
      <SelectYourPath />
      <IndustriesGrid />
      <ZeroWasteBand />
      <SocialProof />
      <AssessmentCTA />
      <ContactSection />
      <Footer />
    </main>
  )
}
