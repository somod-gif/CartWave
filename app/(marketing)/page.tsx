// src/app/(marketing)/page.tsx
import { HeroSection } from "@/app/_components/home/hero-section"
import { ArchitectureSection } from "@/app/_components/home/architecture-section"
import { PhaseSection } from "@/app/_components/home/phase-section"
import { EscrowSection } from "@/app/_components/home/escrow-section"
import { PaymentSection } from "@/app/_components/home/payment-section"
import { PricingSection } from "@/app/_components/home/pricing-section"
import { CTASection } from "@/app/_components/home/cta-section"
import { Footer } from "@/app/_components/home/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ArchitectureSection />
      <PhaseSection />
      <EscrowSection />
      <PaymentSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  )
}