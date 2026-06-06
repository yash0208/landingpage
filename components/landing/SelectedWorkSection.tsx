'use client';

import { FadeIn } from '@/components/landing/FadeIn';
import { SectionLabel } from '@/components/landing/SiteHeader';
import { useLanding } from '@/components/landing/LandingProvider';
import { cn } from '@/lib/utils';

const gradientMap: Record<string, string> = {
  startup_product_engineering: 'from-brand-primary/20 via-accent-blue/10 to-surface-subtle',
  fractional_cto: 'from-surface-dark/20 via-brand-hover/30 to-surface-subtle',
  local_business_digitalization: 'from-accent-orange/20 via-surface-accent-orange-light to-surface-subtle',
  ai_innovation: 'from-accent-green/20 via-brand-primary/10 to-surface-subtle',
};

function getClientTypeLabel(
  clientType: string | undefined,
  messages: ReturnType<typeof useLanding>['messages'],
) {
  if (!clientType) return '';
  const key = clientType as keyof typeof messages.clientTypes;
  return messages.clientTypes[key] ?? clientType;
}

export function SelectedWorkSection() {
  const { messages, data } = useLanding();
  const projects = data.featuredWork;

  if (projects.length === 0) return null;

  return (
    <section id="work" className="section-padding border-b border-border-light">
      <div className="container-narrow">
        <FadeIn>
          <SectionLabel>{messages.work.label}</SectionLabel>
          <h2 className="mt-4 text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark">
            {messages.work.title}
          </h2>
        </FadeIn>

        <div className="mt-12 flex gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-2 md:overflow-visible lg:grid-cols-3">
          {projects.map((project, index) => {
            const pillar = project.initiative?.servicePillar ?? 'startup_product_engineering';
            const gradient = gradientMap[pillar] ?? gradientMap.startup_product_engineering;

            return (
              <FadeIn key={project.id} delay={index * 0.05}>
                <article className="group min-w-[280px] flex-shrink-0 overflow-hidden rounded-xl border border-border-light bg-canvas shadow-sm transition-shadow hover:shadow-md md:min-w-0">
                  <div
                    className={cn(
                      'flex h-40 items-end bg-gradient-to-br p-6',
                      gradient,
                    )}
                  >
                    <span className="text-[10px] font-normal uppercase tracking-[0.1px] text-text-muted">
                      {getClientTypeLabel(project.initiative?.clientType, messages)}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-[26px] font-normal leading-[29.9px] tracking-[-0.78px] text-text-dark">
                      {project.name}
                    </h3>
                    <p className="mt-3 text-sm font-light text-text-secondary">
                      {project.initiative?.summary ?? project.reason}
                    </p>
                    {project.initiative?.highlights && project.initiative.highlights.length > 0 && (
                      <ul className="mt-4 space-y-1">
                        {project.initiative.highlights.slice(0, 3).map((highlight) => (
                          <li key={highlight} className="text-xs text-text-muted">
                            · {highlight}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
