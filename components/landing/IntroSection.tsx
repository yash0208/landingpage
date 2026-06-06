'use client';

import { FadeIn } from '@/components/landing/FadeIn';
import { SectionLabel } from '@/components/landing/SiteHeader';
import { useLanding } from '@/components/landing/LandingProvider';

export function IntroSection() {
  const { locale, messages, data } = useLanding();

  const body =
    locale === 'fr' && data.company?.oneLinerFr
      ? data.company.oneLinerFr
      : data.company?.oneLiner ?? '';

  const mission =
    locale === 'fr' && data.company?.missionFr
      ? data.company.missionFr
      : data.company?.mission ?? '';

  return (
    <section className="section-padding border-b border-border-light">
      <div className="container-narrow">
        <FadeIn>
          <SectionLabel>{messages.intro.label}</SectionLabel>
          <h2 className="mt-4 max-w-3xl text-balance text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark">
            {messages.intro.title}
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mt-8 max-w-3xl text-base font-light leading-relaxed text-text-secondary md:text-lg">
            {body}
          </p>
          {mission && (
            <p className="mt-4 max-w-3xl text-base font-light leading-relaxed text-text-muted">
              {mission}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
