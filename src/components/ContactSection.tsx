import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  buildMailtoHref,
  ContactFormErrors,
  ContactFormValues,
  formatInquiryForClipboard,
  hasValidationErrors,
  validateContactForm,
} from '../utils/contactValidation';
import { GitHubIcon, LinkedInIcon } from './TechIcon';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] =
    useState<ContactFormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  const currentYear = new Date().getFullYear();

  const handleFieldChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setSubmittedValues(null);
      return;
    }

    setErrors({});
    setCopied(false);
    setCopyError(null);
    setSubmittedValues({ ...values });
  };

  const handleCopyMessage = async () => {
    if (!submittedValues) return;
    const text = formatInquiryForClipboard(PROFILE.email, submittedValues);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setCopyError(null);
    } catch {
      setCopyError(
        'Clipboard access was blocked by your browser. Please use Open Email App or copy rasulshaikh.dev@gmail.com manually.'
      );
    }
  };

  const handleReset = () => {
    setSubmittedValues(null);
    setValues(INITIAL_VALUES);
    setErrors({});
    setCopied(false);
    setCopyError(null);
  };

  const mailtoHref = submittedValues
    ? buildMailtoHref(PROFILE.email, submittedValues)
    : '#';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-slate-50 pt-16 sm:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-900">
              Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 [text-wrap:balance] sm:text-4xl"
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              I&apos;m currently looking for opportunities to grow as a Frontend
              Developer. If you have an opportunity or would like to connect,
              feel free to reach out.
            </p>

            <dl className="mt-8 space-y-5 border-t border-slate-200 pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-900">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-slate-900 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                    >
                      {PROFILE.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-900">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">Phone</dt>
                  <dd className="mt-0.5">
                    <a
                      href={PROFILE.phoneHref}
                      className="font-mono text-sm font-semibold tabular-nums text-slate-900 transition-colors hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                    >
                      {PROFILE.phone}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-900">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <dt className="text-xs font-medium text-slate-500">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-sm font-medium text-slate-800">
                    {PROFILE.location}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
              >
                <LinkedInIcon className="h-4 w-4 text-blue-900" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-100/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
              >
                <GitHubIcon className="h-4 w-4 text-slate-800" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
              {submittedValues ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-blue-900"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-950">
                        Your Message Is Ready to Send
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        Because this portfolio is a static frontend site with no
                        backend mail server, your message has not been sent
                        automatically. Open it in your email app or copy the
                        formatted message below to email{' '}
                        <span className="font-semibold text-slate-900">
                          {PROFILE.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <div className="border-y border-slate-200 py-4 text-sm text-slate-700">
                    <p>
                      <span className="font-semibold text-slate-900">
                        Subject:
                      </span>{' '}
                      {submittedValues.subject}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold text-slate-900">From:</span>{' '}
                      {submittedValues.name} ({submittedValues.email})
                    </p>
                    <p className="mt-3 whitespace-pre-line text-slate-600">
                      {submittedValues.message}
                    </p>
                  </div>

                  {copyError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-red-700"
                    >
                      {copyError}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                          <span>Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-slate-600" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                    >
                      Write Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {hasValidationErrors(errors) && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                        aria-hidden="true"
                      />
                      <span>
                        Please review the highlighted fields before preparing your
                        message.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Your full name"
                        className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 ${
                          errors.name
                            ? 'border-red-400 bg-red-50/40 focus:outline-red-600'
                            : 'border-slate-300 bg-white focus:border-blue-900 focus:outline-blue-900'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-800"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value)
                        }
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="you@company.com"
                        className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 ${
                          errors.email
                            ? 'border-red-400 bg-red-50/40 focus:outline-red-600'
                            : 'border-slate-300 bg-white focus:border-blue-900 focus:outline-blue-900'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) =>
                        handleFieldChange('subject', e.target.value)
                      }
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      placeholder="Frontend Developer Opportunity"
                      className={`mt-1.5 block w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 ${
                        errors.subject
                          ? 'border-red-400 bg-red-50/40 focus:outline-red-600'
                          : 'border-slate-300 bg-white focus:border-blue-900 focus:outline-blue-900'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-800"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value)
                      }
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Share details about your role, project, or how we can connect..."
                      className={`mt-1.5 block w-full resize-y rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-2 focus:outline-offset-0 ${
                        errors.message
                          ? 'border-red-400 bg-red-50/40 focus:outline-red-600'
                          : 'border-slate-300 bg-white focus:border-blue-900 focus:outline-blue-900'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Prepares a formatted email to {PROFILE.email}.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Email</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            Designed &amp; Built by Rasul Shaikh ·{' '}
            <span className="font-mono tabular-nums">{currentYear}</span>
          </p>
          <p>{PROFILE.location}</p>
        </div>
      </footer>
    </section>
  );
}
