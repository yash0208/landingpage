'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FadeIn } from '@/components/landing/FadeIn';
import { SectionLabel } from '@/components/landing/SiteHeader';
import { Button } from '@/components/ui/button';
import { useLanding } from '@/components/landing/LandingProvider';

export function TestimonialsSection() {
  const { locale, messages, data } = useLanding();
  const testimonials = data.testimonials;
  const [index, setIndex] = useState(0);

  if (testimonials.length === 0) return null;

  const current = testimonials[index];
  const quote =
    locale === 'fr' && current.quoteFr ? current.quoteFr : current.quote;

  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="section-padding border-b border-border-light bg-surface-dark text-canvas">
      <div className="container-narrow">
        <FadeIn>
          <SectionLabel className="text-canvas/60">{messages.testimonials.label}</SectionLabel>
        </FadeIn>

        <FadeIn delay={0.1}>
          <blockquote className="mt-8 max-w-3xl text-[24px] font-light leading-relaxed md:text-[32px] md:leading-[1.3]">
            &ldquo;{quote}&rdquo;
          </blockquote>
          <footer className="mt-8">
            <p className="text-base font-normal">{current.author}</p>
            <p className="text-sm font-light text-canvas/70">
              {current.role}, {current.company}
            </p>
          </footer>

          {testimonials.length > 1 && (
            <div className="mt-8 flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={prev}
                className="border-canvas/20 bg-transparent text-canvas hover:bg-canvas/10"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm text-canvas/60">
                {index + 1} / {testimonials.length}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={next}
                className="border-canvas/20 bg-transparent text-canvas hover:bg-canvas/10"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
