'use client';

import { FadeIn } from '@/components/landing/FadeIn';
import { SectionLabel } from '@/components/landing/SiteHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanding } from '@/components/landing/LandingProvider';

const modelKeys = ['project', 'fractional', 'retainer', 'sprint'] as const;

export function ApproachSection() {
  const { messages } = useLanding();

  return (
    <section id="approach" className="section-padding border-b border-border-light">
      <div className="container-narrow">
        <FadeIn>
          <SectionLabel>{messages.approach.label}</SectionLabel>
          <h2 className="mt-4 max-w-2xl text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark">
            {messages.approach.title}
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {modelKeys.map((key, index) => {
            const model = messages.approach.models[key];
            return (
              <FadeIn key={key} delay={index * 0.05}>
                <Card className="h-full border-border-light">
                  <CardHeader>
                    <CardTitle className="text-xl">{model.name}</CardTitle>
                    <CardDescription>{model.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs uppercase tracking-wide text-text-muted">
                      {messages.approach.bestForLabel}
                    </p>
                    <p className="mt-1 text-sm font-light text-text-secondary">{model.bestFor}</p>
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
