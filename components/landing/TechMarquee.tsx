'use client';

import { flattenTechnologies } from '@/lib/firebase/technologies';
import { cn } from '@/lib/utils';
import { useLanding } from '@/components/landing/LandingProvider';
import { SectionLabel } from '@/components/landing/SiteHeader';

function MarqueeRow({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items];

  return (
    <div
      className="flex overflow-hidden [--gap:2rem] [--duration:35s]"
      style={{ gap: 'var(--gap)' }}
    >
      <div
        className={cn(
          'flex shrink-0 items-center',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
        )}
        style={{ gap: 'var(--gap)' }}
      >
        {doubled.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="whitespace-nowrap rounded-lg border border-border-light bg-surface-canvas-light px-5 py-3 text-sm font-normal text-text-secondary"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee() {
  const { messages, data } = useLanding();
  const technologies = flattenTechnologies(data.portfolio?.technologies);

  if (technologies.length === 0) return null;

  const half = Math.ceil(technologies.length / 2);
  const rowA = technologies.slice(0, half);
  const rowB = technologies.slice(half);

  return (
    <section className="border-b border-border-light bg-surface-canvas-light py-12">
      <div className="container-narrow mb-8 px-6 md:px-12 lg:px-16">
        <SectionLabel>{messages.marquee.label}</SectionLabel>
      </div>
      <div className="flex flex-col gap-4">
        <MarqueeRow items={rowA.length > 0 ? rowA : technologies} />
        {rowB.length > 0 && <MarqueeRow items={rowB} reverse />}
      </div>
    </section>
  );
}
