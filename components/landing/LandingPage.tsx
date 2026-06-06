'use client';

import { SiteHeader } from '@/components/landing/SiteHeader';
import { HeroSection } from '@/components/landing/HeroSection';
import { TechMarquee } from '@/components/landing/TechMarquee';
import { IntroSection } from '@/components/landing/IntroSection';
import { SelectedWorkSection } from '@/components/landing/SelectedWorkSection';
import { ServicesSection } from '@/components/landing/ServicesSection';
import { ApproachSection } from '@/components/landing/ApproachSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { ContactSection } from '@/components/landing/ContactSection';
import { SiteFooter } from '@/components/landing/SiteFooter';

export function LandingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TechMarquee />
        <IntroSection />
        <SelectedWorkSection />
        <ServicesSection />
        <ApproachSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
