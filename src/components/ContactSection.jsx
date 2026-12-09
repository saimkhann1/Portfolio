import React, { useState } from 'react';

const EMAIL = 'dev.saimkhan@gmail.com';

const inquiryTypes = [
  'Full-Time Engineering Role',
  'Contract / Product Build',
  'UI/UX Design & Frontend',
  'Technical Consultation',
];

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: inquiryTypes[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [copiedToast, setCopiedToast] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    } catch {
      const input = document.createElement('input');
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedToast(true);
      setTimeout(() => setCopiedToast(false), 2600);
    }
  };

  const validate = (data) => {
    const nextErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    if (errors[name]) {
      const rechecked = validate(updated);
      setErrors((prev) => ({ ...prev, [name]: rechecked[name] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitState({ status: 'sending', message: '' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: `[Portfolio] ${formData.inquiryType} — ${formData.name.trim()}`,
          inquiry_type: formData.inquiryType,
          message: formData.message.trim(),
          access_key: '09d258f2-d720-415b-a983-655d6b75466a',
        }),
      });
      const resData = await res.json();

      if (resData.success) {
        setSubmitState({
          status: 'success',
          message: 'Message received. I will respond directly via email.',
        });
        setFormData({
          name: '',
          email: '',
          inquiryType: inquiryTypes[0],
          message: '',
        });
      } else {
        setSubmitState({
          status: 'error',
          message: 'Delivery failed. Please email dev.saimkhan@gmail.com directly.',
        });
      }
    } catch {
      setSubmitState({
        status: 'error',
        message: 'Network error. Please email dev.saimkhan@gmail.com directly.',
      });
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24 transition-colors duration-150">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="bg-surface border border-hairline rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent font-medium mb-2">
                05 / CONTACT
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink mb-3">
                Direct &amp; frictionless.
              </h2>
              <p className="text-sm sm:text-base text-slate leading-relaxed">
                Hiring for a full-stack Laravel/React role, or need an engineer who can
                design and ship a product end-to-end? Reach out directly by email or send a
                note here.
              </p>
            </div>

            {/* Direct Links Ledger */}
            <div className="bg-nested border border-hairline rounded-lg divide-y divide-hairline">
              {/* Copyable Email Row */}
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mb-0.5">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="font-mono text-xs sm:text-sm font-medium text-ink hover:text-accent transition-colors truncate block"
                  >
                    {EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 px-3 py-1.5 rounded-md bg-surface border border-input-border hover:border-hairline-hover font-mono text-xs font-medium text-ink transition-colors cursor-pointer"
                >
                  {copiedToast ? 'Copied' : 'Copy Email'}
                </button>
              </div>

              {/* LinkedIn Row */}
              <a
                href="https://www.linkedin.com/in/saim-khan-1ab2c3"
                target="_blank"
                rel="noreferrer"
                className="p-4 flex items-center justify-between gap-3 hover:bg-surface transition-colors group"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mb-0.5">
                    LinkedIn
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-ink truncate">
                    linkedin.com/in/saim-khan-1ab2c3
                  </div>
                </div>
                <span className="font-mono text-xs text-muted group-hover:text-accent transition-colors">
                  &nearr;
                </span>
              </a>

              {/* GitHub Row */}
              <a
                href="https://github.com/saimkhann1"
                target="_blank"
                rel="noreferrer"
                className="p-4 flex items-center justify-between gap-3 hover:bg-surface transition-colors group"
              >
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted mb-0.5">
                    GitHub
                  </div>
                  <div className="font-mono text-xs sm:text-sm text-ink truncate">
                    github.com/saimkhann1
                  </div>
                </div>
                <span className="font-mono text-xs text-muted group-hover:text-accent transition-colors">
                  &nearr;
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Message Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-[0.05em] text-slate mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className={`w-full px-3.5 py-2.5 rounded-md bg-nested border text-sm text-ink placeholder:text-muted focus:outline-none transition-colors ${
                      errors.name
                        ? 'border-error-border focus:border-error-border'
                        : 'border-input-border focus:border-accent'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1 font-mono text-[11px] text-error-text">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-[0.05em] text-slate mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-md bg-nested border text-sm text-ink placeholder:text-muted focus:outline-none transition-colors ${
                      errors.email
                        ? 'border-error-border focus:border-error-border'
                        : 'border-input-border focus:border-accent'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 font-mono text-[11px] text-error-text">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-inquiry-type"
                  className="block font-mono text-xs uppercase tracking-[0.05em] text-slate mb-1.5"
                >
                  Inquiry Type
                </label>
                <select
                  id="contact-inquiry-type"
                  name="inquiryType"
                  value={formData.inquiryType}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 rounded-md bg-nested border border-input-border focus:border-accent focus:outline-none text-sm text-ink transition-colors"
                >
                  {inquiryTypes.map((type) => (
                    <option key={type} value={type} className="bg-surface text-ink">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-[0.05em] text-slate mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share context on the role, system scope, or timeline..."
                  className={`w-full px-3.5 py-2.5 rounded-md bg-nested border text-sm text-ink placeholder:text-muted focus:outline-none transition-colors resize-none ${
                    errors.message
                      ? 'border-error-border focus:border-error-border'
                      : 'border-input-border focus:border-accent'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1 font-mono text-[11px] text-error-text">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.status === 'sending'}
                  className="px-5 py-2.5 rounded-md bg-cta-bg hover:bg-cta-hover-bg disabled:opacity-50 text-cta-text hover:text-cta-hover-text text-sm font-semibold transition-colors duration-150 cursor-pointer"
                >
                  {submitState.status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {submitState.status === 'success' && (
                  <p className="font-mono text-xs text-accent" role="status">
                    {submitState.message}
                  </p>
                )}
                {submitState.status === 'error' && (
                  <p className="font-mono text-xs text-error-text" role="alert">
                    {submitState.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* One-Click Copy Toast */}
      {copiedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-md bg-surface text-ink border border-hairline font-mono text-xs flex items-center gap-2"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span>Copied {EMAIL} to clipboard</span>
        </div>
      )}
    </section>
  );
};

export default ContactSection;
