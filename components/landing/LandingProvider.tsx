'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { Messages } from '@/lib/i18n/get-messages';
import type { Locale } from '@/lib/i18n/config';
import type { LandingPageData } from '@/lib/firebase/types';

interface LandingContextValue {
  locale: Locale;
  messages: Messages;
  data: LandingPageData;
}

const LandingContext = createContext<LandingContextValue | null>(null);

export function LandingProvider({
  locale,
  messages,
  data,
  children,
}: LandingContextValue & { children: ReactNode }) {
  return (
    <LandingContext.Provider value={{ locale, messages, data }}>
      {children}
    </LandingContext.Provider>
  );
}

export function useLanding() {
  const ctx = useContext(LandingContext);
  if (!ctx) {
    throw new Error('useLanding must be used within LandingProvider');
  }
  return ctx;
}
