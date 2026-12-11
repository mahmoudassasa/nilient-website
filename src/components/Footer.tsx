import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';

export default function Footer() {
  const { t, lang } = useLang();
  const location = useLocation();
  const { footer, nav } = t;

  const onProductPage = location.pathname.includes('/apps/routina');
  const prefix = onProductPage ? (lang === 'ar' ? '/ar/' : '/') : '';

  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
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

  const navLinks = [
    { label: nav.home, href: '#home' },
    { label: nav.apps, href: '#apps' },
    { label: nav.about, href: '#about' },
    { label: nav.contact, href: '#contact' },
  ];

  return (
    <footer ref={footerRef} className="bg-[#0a0f1d] border-t border-white/10 relative overflow-hidden text-white">
      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-amber-500/5 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        {/* Main footer content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2 reveal">
            <div className="flex items-center gap-3 mb-5">
              <img
                src="/assets/images/logo-transparent.png"
                alt="Nilient"
                width={40}
                height={40}
                loading="lazy"
                className="h-10 w-10 rounded-xl object-contain bg-[#12192e] border border-white/10 p-1"
              />
              <span className="text-white font-display font-bold text-xl tracking-wide">NILIENT</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
              {footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="reveal">
            <h4 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-5">
              {footer.links}
            </h4>
            <ul className="flex flex-col gap-1">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={`${prefix}${link.href}`}
                    className="inline-flex items-center min-h-11 text-slate-400 hover:text-teal-400 text-sm transition-colors duration-200 text-start"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="reveal">
            <h4 className="text-slate-200 text-xs font-bold uppercase tracking-widest mb-5">
              {footer.legal}
            </h4>
            <ul className="flex flex-col gap-1">
              <li>
                <a href="/pages/routina/privacy-policy.html" className="inline-flex items-center min-h-11 text-slate-400 hover:text-teal-400 text-sm transition-colors duration-200">
                  {footer.privacy}
                </a>
              </li>
              <li>
                <a href="/pages/routina/terms.html" className="inline-flex items-center min-h-11 text-slate-400 hover:text-teal-400 text-sm transition-colors duration-200">
                  {footer.terms}
                </a>
              </li>
              <li>
                <a href="mailto:support@nilient.com" dir="ltr" className="inline-flex items-center min-h-11 text-slate-400 hover:text-teal-400 text-sm transition-colors duration-200">
                  support@nilient.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom bar */}
        <div className="reveal flex items-center justify-center sm:justify-start">
          <p className="text-slate-400 text-xs">
            © {new Date().getFullYear()} {footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}