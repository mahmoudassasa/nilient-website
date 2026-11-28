import { useEffect, useRef } from 'react';
import { useLang } from '../contexts/LanguageContext';

type SocialLink = {
  icon: string;
  label: string;
  href: string;
  external?: boolean;
};

export default function Social() {
  const { t } = useLang();
  const { social } = t;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll('.reveal').forEach((node, i) => {
            setTimeout(() => node.classList.add('visible'), i * 80);
          });
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const links: SocialLink[] = [
    { icon: '📞', label: social.phone, href: 'tel:+201271935551' },
    { icon: '💬', label: social.whatsapp, href: 'https://wa.me/message/UXT4D7SRDLADG1', external: true },
    { icon: '📧', label: social.support, href: 'mailto:support@nilient.com' },
    { icon: 'ℹ️', label: social.info, href: 'mailto:info@nilient.com' },
    { icon: '📸', label: social.instagram, href: 'https://www.instagram.com/nilient_software', external: true },
    { icon: '👍', label: social.facebook, href: 'https://www.facebook.com/nilient.software', external: true },
    { icon: '🎮', label: social.discord, href: 'https://discord.com/users/1540628628252139530', external: true },
    { icon: '✈️', label: social.telegram, href: 'https://t.me/nilient', external: true },
    { icon: '👽', label: social.reddit, href: 'https://www.reddit.com/user/nilient_software/', external: true },
    { icon: '▶️', label: social.youtube, href: 'https://www.youtube.com/@nilient_software_solutions', external: true },
  ];

  return (
    <section id="social" className="py-28 bg-[#0a0f1d] relative overflow-hidden text-white">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div ref={ref} className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14 reveal">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-300 border border-teal-500/30 mb-4">
            {social.sectionBadge}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2 mb-4">
            {social.title}{' '}
            <span className="text-teal-400">{social.titleAccent}</span>
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto leading-relaxed text-base">{social.subtitle}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="reveal flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#12192e] hover:bg-[#1a233b] border border-white/10 hover:border-teal-500/40 text-slate-200 hover:text-white text-sm font-medium transition-all duration-200 shadow-md"
            >
              <span className="text-lg leading-none">{link.icon}</span>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}