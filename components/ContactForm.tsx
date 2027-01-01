'use client';
import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import saveMessage from '@/app/saveMsg';
import { limits, emailPattern, type ContactMessage } from '@/lib/contact';
import { profile } from '@/lib/content';

type Status = 'idle' | 'sent' | 'failed' | 'limited';

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactMessage>();
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit: SubmitHandler<ContactMessage> = async (data) => {
    setStatus('idle');
    try {
      const { ok, limited } = await saveMessage(data);
      setStatus(ok ? 'sent' : limited ? 'limited' : 'failed');
      if (ok) reset();
    } catch {
      setStatus('failed');
    }
  };

  // Props that tie a field to its error message for assistive technology.
  const describe = (field: keyof ContactMessage) => ({
    id: `contact-${field}`,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });

  const error = (field: keyof ContactMessage) =>
    errors[field] && (
      <p id={`contact-${field}-error`} className="font-semibold text-[#A3000B]">
        {errors[field]?.message}
      </p>
    );

  const emailLink = (
    <a href={`mailto:${profile.email}`} className="underline">
      {profile.email}
    </a>
  );

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="grid gap-[18px] sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="font-bold">
          Name
        </label>
        <input
          type="text"
          autoComplete="name"
          className="field"
          {...describe('name')}
          {...register('name', {
            validate: (v) => v.trim() !== '' || 'Enter your name.',
            maxLength: {
              value: limits.name,
              message: `Keep your name under ${limits.name} characters.`,
            },
          })}
        />
        {error('name')}
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="font-bold">
          Email
        </label>
        <input
          type="email"
          autoComplete="email"
          className="field"
          {...describe('email')}
          {...register('email', {
            required: 'Enter your email so I can reply.',
            pattern: {
              value: emailPattern,
              message: 'Enter a full email address, like name@example.com.',
            },
            maxLength: {
              value: limits.email,
              message: 'That email address is too long.',
            },
          })}
        />
        {error('email')}
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="contact-message" className="font-bold">
          Message
        </label>
        <textarea
          rows={4}
          className="field resize-y py-3"
          {...describe('message')}
          {...register('message', {
            validate: (v) => v.trim() !== '' || 'Write a message first.',
            maxLength: {
              value: limits.message,
              message: `Keep your message under ${limits.message} characters.`,
            },
          })}
        />
        {error('message')}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="min-h-[52px] rounded-lg bg-ink px-7 font-bold text-white transition-colors hover:bg-[#3A3B36] disabled:cursor-wait disabled:bg-[#3A3B36]">
          {isSubmitting ? 'Sending' : 'Send message'}
        </button>
        <p role="status" className="font-semibold">
          {status === 'sent' && 'Message sent. I’ll reply by email.'}
          {status === 'failed' && (
            <>Your message didn’t send. Try again, or write to {emailLink}.</>
          )}
          {status === 'limited' && (
            <>
              Too many messages for now. Try again later, or write to{' '}
              {emailLink}.
            </>
          )}
        </p>
      </div>
    </form>
  );
}
