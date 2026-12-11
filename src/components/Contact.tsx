import { useState, useEffect, useRef, FormEvent } from 'react';
import { Send, Mail, CheckCircle } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';

const CONTACT_ENDPOINT = 'https://gvqgliulacfmhscswyid.supabase.co/functions/v1/contact-form';

type Status = 'idle' | 'sending' | 'success' | 'error';
type ErrorKind = '429' | '400' | 'generic';

export default function Contact() {
  const { t, lang } = useLang();
  const { contact } = t;

  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [errorKind, setErrorKind] = useState<ErrorKind>('generic');

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 100);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);

    try {
      const res = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          website: form.website,
          language: lang,
        }),
        signal: controller.signal,
      });

      if (res.status === 429) {
        setErrorKind('429');
        setStatus('error');
        return;
      }
      if (res.status === 400) {
        setErrorKind('400');
        setStatus('error');
        return;
      }
      if (res.status !== 200) {
        setErrorKind('generic');
        setStatus('error');
        return;
      }

      let data: { ok?: unknown } | null = null;
      try {
        data = await res.json();
      } catch {
        setErrorKind('generic');
        setStatus('error');
        return;
      }

      if (data && data.ok === true) {
        setStatus('success');
      } else {
        setErrorKind('generic');
        setStatus('error');
      }
    } catch {
      setErrorKind('generic');
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  };

  const errorMessage =
    errorKind === '429'
      ? contact.error429
      : errorKind === '400'
        ? contact.error400
        : contact.errorGeneric;

  return (
    <section id="contact" className="py-28 bg-[#0a0f1d] relative overflow-hidden text-white">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl" />
      </div>

      <div ref={sectionRef} className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-300 border border-teal-500/30 mb-4">
            <Mail size={14} />
            {contact.sectionBadge}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2 mb-4">
            {contact.title}{' '}
            <span className="text-teal-400">{contact.titleAccent}</span>
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto leading-relaxed text-base">{contact.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-2 lg:items-start gap-10 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="reveal">
            <div className="bg-[#12192e] rounded-3xl p-8 border border-teal-500/20 shadow-xl">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center gap-5 py-8" role="status" aria-live="polite">
                  <div className="w-20 h-20 rounded-2xl bg-teal-500/20 flex items-center justify-center border border-teal-500/30">
                    <CheckCircle size={40} className="text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-white mb-2">{contact.successTitle}</h3>
                    <p className="text-slate-300 leading-relaxed">{contact.successMsg}</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Honeypot (hidden from users and assistive tech) */}
                  <input
                    type="text"
                    name="website"
                    value={form.website}
                    onChange={e => setForm(f => ({ ...f, website: e.target.value }))}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="sr-only"
                  />

                  <div>
                    <label htmlFor="contact-name" className="sr-only">{contact.nameLabel}</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder={contact.namePlaceholder}
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      maxLength={100}
                      autoComplete="name"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a0f1d] border border-white/10 text-white placeholder-slate-400 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all duration-200 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">{contact.emailLabel}</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder={contact.emailPlaceholder}
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      maxLength={254}
                      autoComplete="email"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a0f1d] border border-white/10 text-white placeholder-slate-400 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all duration-200 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="sr-only">{contact.messageLabel}</label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      placeholder={contact.messagePlaceholder}
                      value={form.message}
                      onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                      maxLength={2000}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0a0f1d] border border-white/10 text-white placeholder-slate-400 outline-none focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-all duration-200 text-sm resize-none"
                      required
                    />
                    <div className="mt-1.5 text-end text-xs text-slate-400" dir="ltr">
                      {form.message.length}/2000
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="text-sm text-red-400" role="alert" aria-live="assertive">
                      {errorKind === 'generic' ? (
                        <>
                          {contact.errorGenericPrefix}{' '}
                          <a
                            href="mailto:support@nilient.com"
                            dir="ltr"
                            className="underline hover:text-red-300 transition-colors"
                          >
                            support@nilient.com
                          </a>
                        </>
                      ) : (
                        errorMessage
                      )}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn-primary justify-center w-full py-3.5 rounded-xl bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-600 hover:to-teal-700 text-white font-semibold flex items-center gap-2 transition-all shadow-lg shadow-teal-500/20 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'sending' ? (
                      <>
                        <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        {contact.sending}
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        {contact.send}
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Contact */}
          <div className="reveal">
            <div className="bg-[#12192e] rounded-3xl p-8 border border-white/10 shadow-xl">
              <h3 className="text-lg font-display font-bold text-white mb-5">{contact.quickTitle}</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 text-sm">
                  <span className="p-2 rounded-xl bg-[#0a0f1d] border border-white/5 text-slate-300 flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">{contact.emailLabel}</p>
                    <a
                      href="mailto:support@nilient.com"
                      dir="ltr"
                      aria-label={contact.emailAria}
                      className="text-slate-200 font-medium hover:text-teal-400 transition-colors duration-200"
                    >
                      support@nilient.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="p-2 rounded-xl bg-[#0a0f1d] border border-white/5 text-slate-300 flex items-center justify-center">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider">{contact.locationLabel}</p>
                    <p className="text-slate-200 font-medium">{contact.locationValue}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}