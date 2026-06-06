export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6">
      <h1 className="text-[32px] font-light text-text-dark">404</h1>
      <p className="mt-2 text-sm text-text-muted">Page not found.</p>
      <a href="/en/" className="mt-6 text-sm text-brand-primary hover:underline">
        Go to homepage
      </a>
    </main>
  );
}
