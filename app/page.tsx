'use client';

import { useEffect } from 'react';

export default function RootPage() {
  useEffect(() => {
    window.location.replace('/en/');
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas">
      <p className="text-sm text-text-muted">Redirecting…</p>
    </main>
  );
}
