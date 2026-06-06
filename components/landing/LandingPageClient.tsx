'use client';

import { useEffect, useState } from 'react';
import { LandingProvider } from '@/components/landing/LandingProvider';
import { LandingPage } from '@/components/landing/LandingPage';
import { fetchLandingPageData } from '@/lib/firebase/queries';
import type { LandingPageData } from '@/lib/firebase/types';
import type { Messages } from '@/lib/i18n/get-messages';
import type { Locale } from '@/lib/i18n/config';

interface LandingPageClientProps {
  locale: Locale;
  messages: Messages;
}

const emptyData: LandingPageData = {
  company: null,
  site: null,
  portfolio: null,
  featuredWork: [],
  testimonials: [],
};

export function LandingPageClient({ locale, messages }: LandingPageClientProps) {
  const [data, setData] = useState<LandingPageData>(emptyData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetchLandingPageData()
      .then((result) => {
        if (!cancelled) {
          setData(result);
          setLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) setLoaded(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <LandingProvider locale={locale} messages={messages} data={data}>
      {!loaded && (
        <div className="fixed inset-x-0 top-[76px] z-30 h-0.5 overflow-hidden bg-surface-subtle">
          <div className="h-full w-1/3 animate-pulse bg-brand-primary" />
        </div>
      )}
      <LandingPage />
    </LandingProvider>
  );
}
