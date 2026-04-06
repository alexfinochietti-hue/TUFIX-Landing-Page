import { motion } from "motion/react";
import { Smartphone, Globe } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function Header() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl"
    >
      <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-3 flex items-center justify-between shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="tufix-gradient w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-tufix-purple/20">
            TF
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-white">TUFIX</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#how-it-works" className="hover:text-white transition-colors">{t.nav.howItWorks}</a>
          <a href="#services" className="hover:text-white transition-colors">{t.nav.services}</a>
          <a href="#security" className="hover:text-white transition-colors">{t.nav.security}</a>
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1">
            <button 
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${language === 'en' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'}`}
            >
              EN
            </button>
            <button 
              onClick={() => setLanguage('es')}
              className={`px-2 py-1 rounded-md text-[10px] font-bold transition-all ${language === 'es' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-white'}`}
            >
              ES
            </button>
          </div>

          <button className="hidden sm:block text-sm font-semibold text-slate-400 hover:text-white transition-colors">
            {t.nav.logIn}
          </button>
          <button className="bg-white text-slate-900 px-5 py-2 rounded-xl text-sm font-bold hover:bg-slate-100 transition-all flex items-center gap-2 shadow-lg">
            <Smartphone className="w-4 h-4" />
            <span className="hidden xs:inline">{t.nav.downloadApp}</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}

