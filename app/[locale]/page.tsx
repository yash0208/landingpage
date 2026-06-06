import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LandingPageClient } from '@/components/landing/LandingPageClient';
import { locales, type Locale, isValidLocale } from '@/lib/i18n/config';
import { getMessages } from '@/lib/i18n/get-messages';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isValidLocale(localeParam)) return {};

  const messages = getMessages(localeParam);
  return {
    title: messages.meta.title,
    description: messages.meta.description,
    alternates: {
      languages: {
        en: '/en/',
        fr: '/fr/',
      },
    },
  };
}

export default async function LocalePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;

  if (!isValidLocale(localeParam)) {
    notFound();
  }

  const locale: Locale = localeParam;
  const messages = getMessages(locale);

  return <LandingPageClient locale={locale} messages={messages} />;
}
