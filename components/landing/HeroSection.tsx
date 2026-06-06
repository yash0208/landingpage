'use client';

import { Button } from '@/components/ui/button';
import { FlipWords } from '@/components/landing/FlipWords';
import { FadeIn } from '@/components/landing/FadeIn';
import { useLanding } from '@/components/landing/LandingProvider';

export function HeroSection() {
  const { locale, messages, data } = useLanding();
  const rotatingWords =
    locale === 'fr'
      ? data.site?.heroRotatingWordsFr ?? data.site?.heroRotatingWords ?? []
      : data.site?.heroRotatingWords ?? [];

  const headline = messages.hero.headline;
  const subhead =
    locale === 'fr' && data.company?.oneLinerFr
      ? data.company.oneLinerFr
      : data.company?.oneLiner ?? messages.hero.subhead;

  return (
    <section className="section-padding border-b border-border-light">
      <div className="container-narrow">
        <FadeIn>
          <p className="mb-6 text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark md:text-[48px] md:leading-[55.2px] md:tracking-[-0.96px]">
            {messages.hero.prefix}{' '}
            <FlipWords words={rotatingWords} className="inline-block min-w-[8ch]" />{' '}
            {messages.hero.suffix}
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <h1 className="max-w-4xl text-balance text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark md:text-[48px] md:leading-[55.2px] md:tracking-[-0.96px]">
            {headline}
          </h1>
        </FadeIn>

        <FadeIn delay={0.15}>
          <p className="mt-6 max-w-2xl text-base font-light text-text-secondary md:text-lg">
            {subhead}
          </p>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg">
              <a href="#contact">{messages.hero.ctaPrimary}</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#work">{messages.hero.ctaSecondary}</a>
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
