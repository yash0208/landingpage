'use client';

import Link from 'next/link';
import { useLanding } from '@/components/landing/LandingProvider';

const footerLinks = [
  { key: 'work', href: '#work' },
  { key: 'services', href: '#services' },
  { key: 'approach', href: '#approach' },
  { key: 'contact', href: '#contact' },
] as const;

export function SiteFooter() {
  const { locale, messages, data } = useLanding();
  const year = new Date().getFullYear();
  const social = data.site?.social;

  return (
    <footer className="bg-surface-canvas-light px-6 py-12 md:px-12 lg:px-16">
      <div className="container-narrow grid gap-10 md:grid-cols-3">
        <div>
          <p className="text-base font-normal text-text-dark">Aryansh Tech</p>
          <p className="mt-2 text-sm font-light text-text-secondary">
            {data.company?.tagline ?? messages.meta.description}
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wide text-text-muted">
            {messages.footer.company}
          </p>
          <nav className="mt-3 flex flex-col gap-2">
            {footerLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="text-sm text-text-secondary hover:text-brand-primary"
              >
                {messages.nav[link.key]}
              </a>
            ))}
          </nav>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-wide text-text-muted">
            {messages.footer.services}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            {social?.linkedin && (
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-brand-primary"
              >
                LinkedIn
              </a>
            )}
            {social?.github && (
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-brand-primary"
              >
                GitHub
              </a>
            )}
            <Link
              href={locale === 'en' ? '/fr/' : '/en/'}
              className="text-sm text-text-secondary hover:text-brand-primary"
            >
              {locale === 'en' ? 'Français' : 'English'}
            </Link>
          </div>
        </div>
      </div>

      <div className="container-narrow mt-10 border-t border-border-light pt-6">
        <p className="text-xs text-text-muted">
          {messages.footer.copyright.replace('{year}', String(year))}
        </p>
      </div>
    </footer>
  );
}
