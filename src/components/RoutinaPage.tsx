import { useEffect, useState } from 'react';
import { Flame, BarChart3, Bell, Moon, Languages, Shapes, ChevronDown } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import VideoSection from './VideoSection';
import Navbar from './Navbar';
import Footer from './Footer';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.routina.app';

const featureIcons = [Shapes, Flame, BarChart3, Bell, Moon, Languages];

const benefitShots = [
  { src: '/assets/images/app-progress.jpg' },
  { src: '/assets/images/app-analysis.jpg' },
  { src: '/assets/images/app-reminders.jpg' },
];

function PlayButton({ label, className = '' }: { label: string; className?: string }) {
  return (
    <a
      href={PLAY_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 min-h-11 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-600 hover:to-teal-700 transition-all shadow-lg shadow-teal-500/20 ${className}`}
    >
      <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M3.18 23.76c.3.17.64.24.99.2l12.5-7.22-2.72-2.72-10.77 9.74zM.5 1.39C.19 1.71 0 2.2 0 2.84v18.32c0 .64.19 1.13.5 1.45l.08.08 10.26-10.26v-.24L.58 1.31.5 1.39zM20.43 10.36l-2.91-1.68-3.07 3.07 3.07 3.07 2.94-1.7c.84-.48.84-1.28-.03-1.76zM4.17.24l12.5 7.22-2.72 2.72L3.18.44C3.52.05 3.87-.06 4.17.24z" />
      </svg>
      {label}
    </a>
  );
}

export default function RoutinaPage() {
  const { t } = useLang();
  const { routinaPage: rp } = t;
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBar(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1d] text-white selection:bg-teal-500/30 selection:text-teal-200 overflow-x-clip">
      <Navbar />
      <main className="flex-grow pb-20 lg:pb-0">
        {/* 1. Hero */}
        <section className="relative overflow-hidden" style={{ overflowX: 'clip' }}>
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(rgba(20,184,166,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.4) 1px, transparent 1px)', backgroundSize: '64px 64px' }} />
            <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
            <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl" />
          </div>

          <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-20 flex flex-col lg:flex-row items-center gap-16 z-10">
            <div className="flex-1 flex flex-col gap-8">
              <span className="inline-flex w-fit items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-teal-500/15 text-teal-300 border border-teal-500/25">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                {rp.heroBadge}
              </span>
              <h1 className="text-5xl md:text-6xl font-display font-bold leading-tight text-white">
                {rp.heroTitle}
              </h1>
              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-xl">
                {rp.heroSub}
              </p>
              <div>
                <PlayButton label={rp.ctaPlay} />
              </div>
            </div>

            <div className="flex-1 flex justify-center items-center">
              <div className="relative mx-auto w-[260px] sm:w-[300px] lg:w-[330px]">
                <div className="absolute -inset-8 rounded-[4rem] bg-cyan-500/25 blur-[60px]" aria-hidden="true" />
                <div className="relative overflow-hidden rounded-[2.5rem] border-[9px] border-[#0a0e18] bg-[#0a0e18] shadow-2xl shadow-black/70 ring-1 ring-white/10">
                  <img
                    src="/assets/images/app-home.jpg"
                    alt={rp.imgAlt}
                    width={722}
                    height={1590}
                    loading="eager"
                    fetchPriority="high"
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. See it in action */}
        <VideoSection />

        {/* 3. Benefits */}
        <section className="py-20 bg-[#0a0f1d] relative overflow-hidden text-white">
          <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col gap-20">
            {rp.benefits.map((b, i) => {
              const shot = benefitShots[i];
              const flip = i % 2 === 1;
              return (
                <div
                  key={b.title}
                  className={`flex flex-col ${flip ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-10`}
                >
                  <div className="relative shrink-0 w-[180px] sm:w-[210px]">
                    <div className="absolute -inset-8 rounded-[4rem] bg-cyan-500/25 blur-[60px]" aria-hidden="true" />
                    <div className="relative overflow-hidden rounded-[2.5rem] border-[9px] border-[#0a0e18] bg-[#0a0e18] shadow-2xl shadow-black/70 ring-1 ring-white/10">
                      <img
                        src={shot.src}
                        alt={rp.imgAlt}
                        width={722}
                        height={1590}
                        loading="lazy"
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                  <div className="max-w-md text-center lg:text-start">
                    <h2 className="text-3xl font-display font-bold text-white mb-4">{b.title}</h2>
                    <p className="text-slate-300 leading-relaxed mb-2">{b.line1}</p>
                    <p className="text-slate-300 leading-relaxed">{b.line2}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Features */}
        <section className="py-20 bg-[#0a0f1d] relative overflow-hidden text-white border-t border-white/5">
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white text-center mb-12">
              {rp.featuresTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {rp.features.map((f, i) => {
                const Icon = featureIcons[i];
                return (
                  <div
                    key={f.title}
                    className="rounded-3xl border border-white/10 bg-[#12192e]/60 p-6 shadow-xl backdrop-blur-xl"
                  >
                    <div className="inline-flex rounded-2xl bg-teal-500/15 border border-teal-500/25 p-3 text-teal-300 shadow-lg mb-5">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">{f.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-300">{f.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. FAQ */}
        <section className="py-20 bg-[#0a0f1d] relative overflow-hidden text-white border-t border-white/5">
          <div className="max-w-3xl mx-auto px-6 relative z-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white text-center mb-10">
              {rp.faqTitle}
            </h2>
            <div className="flex flex-col gap-4">
              {rp.faq.map(item => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-white/10 bg-[#12192e]/60 px-6 py-1 shadow-xl"
                >
                  <summary className="flex items-center justify-between gap-4 min-h-11 py-3 cursor-pointer list-none font-semibold text-white marker:hidden [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <ChevronDown size={18} className="shrink-0 text-teal-300 transition-transform duration-300 group-open:rotate-180" />
                  </summary>
                  <p className="pb-5 text-slate-300 leading-relaxed text-sm">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Closing CTA */}
        <section className="py-20 bg-gradient-to-b from-[#0a0f1d] to-[#12192e] relative overflow-hidden text-white border-t border-white/5">
          <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{rp.closingTitle}</h2>
            <p className="text-slate-300 leading-relaxed mb-8">{rp.closingSub}</p>
            <PlayButton label={rp.ctaPlay} />
          </div>
        </section>
      </main>

      <Footer />

      {/* 7. Sticky mobile bar */}
      <div
        className={`fixed bottom-0 inset-x-0 z-40 lg:hidden transition-transform duration-300 ${
          showBar ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        <div className="bg-[#0a0f1d]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex items-center gap-3">
          <span className="text-sm font-semibold text-white flex-1 text-start">{rp.stickyLabel}</span>
          <PlayButton label={rp.ctaPlay} className="shrink-0" />
        </div>
      </div>
    </div>
  );
}
