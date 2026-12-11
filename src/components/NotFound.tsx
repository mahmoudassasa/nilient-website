import { Link } from 'react-router-dom';
import { useLang } from '../contexts/LanguageContext';
import Navbar from './Navbar';
import Footer from './Footer';

export default function NotFound() {
  const { t, lang } = useLang();
  const { notFound } = t;

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0f1d] text-white selection:bg-teal-500/30 selection:text-teal-200 overflow-x-clip">
      <Navbar />
      <main className="flex-grow flex items-center justify-center px-6 py-28">
        <div className="text-center max-w-xl">
          <p className="text-6xl md:text-7xl font-display font-bold text-teal-400 mb-6">404</p>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">{notFound.title}</h1>
          <p className="text-slate-300 leading-relaxed mb-10">{notFound.body}</p>
          <Link
            to={lang === 'ar' ? '/ar' : '/'}
            className="inline-flex items-center justify-center min-h-11 px-7 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-teal-700 to-teal-800 hover:from-teal-600 hover:to-teal-700 transition-all shadow-lg shadow-teal-500/20"
          >
            {notFound.home}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
