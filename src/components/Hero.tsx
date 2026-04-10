import { motion } from 'motion/react';
import { Smartphone } from 'lucide-react';
import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-[#fcfcfd]">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-tufix-purple/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tufix-orange/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600 text-[10px] font-bold tracking-widest mb-8">
            <Smartphone className="w-3.5 h-3.5 text-tufix-purple" />
            {t.hero.available}
          </div>
          
          <h1 className="font-display font-bold text-6xl md:text-9xl tracking-tight leading-[1.05] text-slate-900 mb-8">
            {t.hero.title.split('{highlight}')[0]}
            <span className="tufix-text-gradient">{t.hero.highlight}</span>
            {t.hero.title.split('{highlight}')[1]}
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a href="https://github.com/pampaalex123-art/TUFIX/archive/refs/heads/main.zip" className="transition-transform hover:scale-105">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" 
                className="h-16 w-auto" 
                alt="Download on the App Store" 
                referrerPolicy="no-referrer" 
              />
            </a>
            <a href="https://github.com/pampaalex123-art/TUFIX/archive/refs/heads/main.zip" className="transition-transform hover:scale-105">
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
                className="h-16 w-auto" 
                alt="Get it on Google Play" 
                referrerPolicy="no-referrer" 
              />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

