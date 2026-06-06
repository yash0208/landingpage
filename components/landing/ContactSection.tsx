'use client';

import { FadeIn } from '@/components/landing/FadeIn';
import { SectionLabel } from '@/components/landing/SiteHeader';
import { ContactForm } from '@/components/landing/ContactForm';
import { Button } from '@/components/ui/button';
import { useLanding } from '@/components/landing/LandingProvider';

export function ContactSection() {
  const { messages, data } = useLanding();
  const contact = data.site?.contact;

  return (
    <section id="contact" className="section-padding border-b border-border-light">
      <div className="container-narrow">
        <div className="grid gap-16 lg:grid-cols-2">
          <FadeIn>
            <SectionLabel>{messages.contact.label}</SectionLabel>
            <h2 className="mt-4 text-[32px] font-light leading-[35.2px] tracking-[-0.64px] text-text-dark">
              {messages.contact.title}
            </h2>
            <p className="mt-4 text-base font-light text-text-secondary">
              {messages.contact.subtitle}
            </p>

            <div className="mt-10 space-y-6">
              {contact?.generalEmail && (
                <div>
                  <p className="text-[10px] uppercase tracking-wide text-text-muted">
                    {messages.contact.general}
                  </p>
                  <a
                    href={`mailto:${contact.generalEmail}`}
                    className="mt-1 block text-base text-text-dark hover:text-brand-primary"
                  >
                    {contact.generalEmail}
                  </a>
                </div>
              )}
              {contact?.newBusinessEmail && contact.newBusinessEmail !== contact.generalEmail && (
                <div>
                  <p className="text-[10px] uppercase tracking-wide text-text-muted">
                    {messages.contact.newBusiness}
                  </p>
                  <a
                    href={`mailto:${contact.newBusinessEmail}`}
                    className="mt-1 block text-base text-text-dark hover:text-brand-primary"
                  >
                    {contact.newBusinessEmail}
                  </a>
                </div>
              )}
              {contact?.calendarUrl && (
                <Button asChild variant="outline">
                  <a href={contact.calendarUrl} target="_blank" rel="noopener noreferrer">
                    {messages.contact.bookCall}
                  </a>
                </Button>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="rounded-xl border border-border-light bg-surface-canvas-light p-6 md:p-8">
              <ContactForm />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
