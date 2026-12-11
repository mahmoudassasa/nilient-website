import { useLang } from '../contexts/LanguageContext';

export default function VideoSection() {
  const { t } = useLang();
  const { video } = t;

  return (
    <section id="demo" className="py-20 bg-[#0a0f1d] relative overflow-hidden text-white">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-teal-500/10 text-teal-300 border border-teal-500/30 mb-4">
            {video.badge}
          </span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mt-2 mb-4">
            {video.title}
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto leading-relaxed text-base">{video.subtitle}</p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#12192e] shadow-2xl">
          <video
            className="w-full h-auto block"
            preload="none"
            playsInline
            controls
            poster="/videos/routina-demo-poster.webp"
            aria-label={video.ariaLabel}
            width={1920}
            height={1080}
          >
            <source src="/videos/routina-demo.mp4" type="video/mp4" />
          </video>
        </div>

        <div className="mt-16 flex flex-col lg:flex-row-reverse items-center gap-10">
          <div className="relative shrink-0 w-[180px] sm:w-[210px]">
            <div className="absolute -inset-8 rounded-[4rem] bg-cyan-500/25 blur-[60px]" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[2.5rem] border-[9px] border-[#0a0e18] bg-[#0a0e18] shadow-2xl shadow-black/70 ring-1 ring-white/10">
              <img
                src="/assets/images/app-home.jpg"
                alt="Routina app home screen"
                width={722}
                height={1590}
                loading="lazy"
                className="block h-auto w-full"
              />
            </div>
          </div>
          <div className="max-w-md text-center lg:text-start">
            <h2 className="text-3xl font-display font-bold text-white mb-4">{video.homeTitle}</h2>
            <p className="text-slate-300 leading-relaxed">{video.homeBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
