import { motion } from "motion/react";
import { Smartphone } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function Impact() {
  const { t } = useLanguage();

  return (
    <section id="impact" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display font-bold text-6xl md:text-8xl tracking-tight leading-[1.05] text-slate-900 mb-8">
            {t.impact.title.split('{highlight}')[0]}
            <span className="tufix-text-gradient">{t.impact.highlight}</span>
          </h2>
          
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed">
            {t.impact.subtitle}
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

        {/* Decorative elements */}
        <div className="mt-24 relative max-w-4xl mx-auto">
          <div className="tufix-gradient w-full h-1 rounded-full opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-6">
            <Smartphone className="w-8 h-8 text-slate-200" />
          </div>
        </div>
      </div>
    </section>
  );
}

