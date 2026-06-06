'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanding } from '@/components/landing/LandingProvider';
import { submitInquiry } from '@/lib/firebase/queries';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactForm() {
  const { locale, messages } = useLanding();
  const [status, setStatus] = useState<FormStatus>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      await submitInquiry({
        name: String(formData.get('name') ?? ''),
        email: String(formData.get('email') ?? ''),
        company: String(formData.get('company') ?? ''),
        message: String(formData.get('message') ?? ''),
        locale,
      });
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name">{messages.contact.form.name}</Label>
        <Input id="name" name="name" required maxLength={100} disabled={status === 'submitting'} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">{messages.contact.form.email}</Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          maxLength={200}
          disabled={status === 'submitting'}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="company">{messages.contact.form.company}</Label>
        <Input id="company" name="company" maxLength={200} disabled={status === 'submitting'} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">{messages.contact.form.message}</Label>
        <Textarea
          id="message"
          name="message"
          required
          maxLength={2000}
          disabled={status === 'submitting'}
        />
      </div>
      <Button type="submit" disabled={status === 'submitting'} className="w-full sm:w-auto">
        {status === 'submitting' ? messages.contact.form.submitting : messages.contact.form.submit}
      </Button>
      {status === 'success' && (
        <p className="text-sm text-accent-green">{messages.contact.form.success}</p>
      )}
      {status === 'error' && (
        <p className="text-sm text-accent-orange">{messages.contact.form.error}</p>
      )}
    </form>
  );
}
