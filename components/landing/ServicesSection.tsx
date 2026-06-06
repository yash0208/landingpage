'use client';

import { FadeIn } from '@/components/landing/FadeIn';
import { SectionLabel } from '@/components/landing/SiteHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanding } from '@/components/landing/LandingProvider';

const pillarOrder = [
  'startup_product_engineering',
  'fractional_cto',
  'local_business_digitalization',
  'ai_innovation',
] as const;

export function ServicesSection() {
  const { messages } = useLanding();

  return (
    <section id="services" className="section-padding border-b border-border-light bg-surface-canvas-light">
      <div className="container-narrow">
        <FadeIn>
          <SectionLabel>{messages.services.label}</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark">
            {messages.services.title}
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {pillarOrder.map((pillarId, index) => {
            const pillar = messages.services.pillars[pillarId];
            return (
              <FadeIn key={pillarId} delay={index * 0.05}>
                <Card className="h-full border-border-light bg-canvas">
                  <CardHeader>
                    <CardTitle>{pillar.name}</CardTitle>
                    <CardDescription>{pillar.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {pillar.bullets.map((bullet) => (
                        <li key={bullet} className="text-sm font-light text-text-secondary">
                          · {bullet}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
