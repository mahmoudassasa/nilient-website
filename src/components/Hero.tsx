import { ArrowRight, ChevronDown } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.routina.app';

export default function Hero() {
  const { t } = useLang();
  const { hero } = t;

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0a0f1d] flex flex-col justify-center overflow-hidden"
      style={{ overflowX: 'clip' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(20, 184, 166, 0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(20, 184, 166, 0.4) 1px, transparent 1px)
            `,
            backgroundSize: '64px 64px',
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl animate-pulse-slow" />
        <div
          className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-amber-500/8 blur-3xl animate-pulse-slow"
          style={{ animationDelay: '2s' }}
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-3xl" />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-teal-500/20 to-transparent" />

        {/* Seamless bottom blend gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-[#0a0f1d]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20 flex flex-col lg:flex-row items-center gap-16 z-10">
        {/* Left: Text content */}
        <div className="flex-1 flex flex-col gap-8">
          {/* Badge */}
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-teal-500/15 text-teal-300 border border-teal-500/25">
              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              {hero.badge}
            </span>
          </div>

          {/* Headline */}
          <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-800 leading-tight text-white">
              {hero.headline1}
              <br />
              <span className="text-gradient-teal">{hero.headline2}</span>
              <br />
              {hero.headline3}
            </h1>
          </div>

          {/* Subtitle */}
          <p
            className="text-base md:text-lg text-white/60 leading-relaxed max-w-xl animate-fade-up"
            style={{ animationDelay: '0.3s' }}
          >
            {hero.sub}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: '0.4s' }}
          >
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm flex items-center gap-2"
            >
              {hero.ctaPlay}
              <ArrowRight size={16} />
            </a>
            <a href="#apps" className="btn-outline text-sm flex items-center">
              {hero.cta1}
            </a>
            <a href="#contact" className="btn-outline text-sm flex items-center">
              {hero.cta2}
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-8 pt-4 border-t border-white/10 animate-fade-up"
            style={{ animationDelay: '0.5s' }}
          >
            {[hero.stat1, hero.stat2, hero.stat3].map((stat, i) => (
              <div key={i} className="flex flex-col gap-0.5">
                <span className="text-2xl md:text-3xl font-display font-700 text-white">
                  {stat.value}
                </span>
                <span className="text-xs text-white/45 font-medium uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Floating App Mockup Visual */}
        <div
          className="flex-1 flex justify-center items-center animate-fade-in"
          style={{ animationDelay: '0.4s' }}
        >
          <div className="relative mx-auto w-[260px] sm:w-[300px] lg:w-[330px] mb-16">
            <div className="absolute -inset-8 rounded-[4rem] bg-cyan-500/25 blur-[60px]" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-[9px] border-[#0a0e18] bg-[#0a0e18] shadow-2xl shadow-black/70 ring-1 ring-white/10">
              <img
                src="/assets/images/app-home.jpg"
                alt={hero.imgAlt}
                width={722}
                height={1590}
                loading="eager"
                fetchPriority="high"
                className="block h-auto w-full"
              />
            </div>

            {/* Floating badge card - below the phone, clear of the image */}
            <div
              className="absolute left-1/2 -translate-x-1/2 -bottom-16 z-20 glass rounded-2xl p-3 sm:p-4 shadow-2xl animate-float"
              style={{ animationDelay: '1s' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/assets/images/routina_icon.png"
                  alt=""
                  aria-hidden="true"
                  width={512}
                  height={512}
                  className="w-10 h-10 rounded-xl shadow-lg shrink-0"
                />
                <div>
                  <p className="text-white text-xs font-semibold whitespace-nowrap">{hero.appName}</p>
                  <p className="text-teal-300/80 text-[11px] whitespace-nowrap">{hero.appTagline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/30 animate-bounce">
        <a
          href="#apps"
          aria-label="Scroll to Apps"
          className="min-w-11 min-h-11 flex items-center justify-center focus:outline-none cursor-pointer"
        >
          <ChevronDown size={20} />
        </a>
      </div>
    </section>
  );
}