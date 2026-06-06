'use client';

import Link from 'next/link';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useLanding } from '@/components/landing/LandingProvider';
import { cn } from '@/lib/utils';
import type { Locale } from '@/lib/i18n/config';

const navLinks = [
  { key: 'work', href: '#work' },
  { key: 'services', href: '#services' },
  { key: 'approach', href: '#approach' },
  { key: 'contact', href: '#contact' },
] as const;

function localeSwitchPath(locale: Locale, target: Locale) {
  return target === 'en' ? '/en/' : '/fr/';
}

export function SiteHeader() {
  const { locale, messages } = useLanding();
  const [open, setOpen] = useState(false);
  const otherLocale: Locale = locale === 'en' ? 'fr' : 'en';

  return (
    <header className="sticky top-0 z-40 border-b border-border-light bg-canvas/90 backdrop-blur-md">
      <div className="container-narrow flex h-[76px] items-center justify-between px-6 md:px-12 lg:px-16">
        <Link href={`/${locale}/`} className="text-base font-normal text-text-dark">
          Aryansh Tech
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm font-normal text-text-dark transition-colors hover:text-brand-primary"
            >
              {messages.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href={localeSwitchPath(locale, otherLocale)}
            className="text-sm text-text-muted hover:text-text-dark"
          >
            {otherLocale.toUpperCase()}
          </Link>
          <Button asChild>
            <a href="#contact">{messages.nav.cta}</a>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <button type="button" aria-label="Open menu" className="rounded-sm p-2">
              <Menu className="h-5 w-5 text-text-dark" />
            </button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Aryansh Tech</SheetTitle>
            </SheetHeader>
            <nav className="mt-8 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-text-dark"
                >
                  {messages.nav[link.key]}
                </a>
              ))}
              <Link
                href={localeSwitchPath(locale, otherLocale)}
                className="text-sm text-text-muted"
                onClick={() => setOpen(false)}
              >
                {otherLocale.toUpperCase()}
              </Link>
              <Button asChild className="mt-4">
                <a href="#contact" onClick={() => setOpen(false)}>
                  {messages.nav.cta}
                </a>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn('text-[10px] font-normal uppercase tracking-[0.1px] text-text-muted', className)}>
      {children}
    </p>
  );
}
