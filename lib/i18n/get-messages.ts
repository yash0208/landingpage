import type { Locale } from './config';
import en from '@/messages/en.json';
import fr from '@/messages/fr.json';

const messages = { en, fr } as const;

export type Messages = typeof en;

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}

export function t(messages: Messages, key: string): string {
  const parts = key.split('.');
  let current: unknown = messages;

  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }

  return typeof current === 'string' ? current : key;
}
