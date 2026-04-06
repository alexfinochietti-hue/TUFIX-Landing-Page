import { motion } from "motion/react";
import { MessageSquare, Image, Phone, Mic } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function Communication() {
  const { t } = useLanguage();

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-tufix-purple text-[10px] font-bold tracking-widest mb-8">
              <MessageSquare className="w-3.5 h-3.5" />
              {t.communication.tag}
            </div>
            
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1] text-slate-900 mb-8">
              {t.communication.title.split('{highlight}')[0]}
              <span className="tufix-text-gradient">{t.communication.highlight}</span>
              {t.communication.title.split('{highlight}')[1]}
            </h2>
            
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl">
              {t.communication.subtitle}
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Image className="w-6 h-6 text-tufix-purple" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.communication.photoUpdates}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.communication.photoUpdatesDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Phone className="w-6 h-6 text-tufix-pink" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.communication.inAppCalling}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.communication.inAppCallingDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Mic className="w-6 h-6 text-tufix-orange" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.communication.voiceNotes}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.communication.voiceNotesDesc}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex items-center justify-center min-h-[600px]"
          >
            {/* Floating Elements to fill space */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tufix-purple/10 flex items-center justify-center">
                  <Image className="w-4 h-4 text-tufix-purple" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.communication.photoSent}</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tufix-pink/10 flex items-center justify-center">
                  <Mic className="w-4 h-4 text-tufix-pink" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.communication.voiceNote}</div>
              </div>
            </motion.div>

            {/* Chat Mockup - Smaller */}
            <div className="relative w-[260px] h-[520px] bg-slate-900 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden mockup-shadow flex flex-col z-10">
              <div className="p-5 pt-10 border-b border-white/5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-slate-700" />
                <div>
                  <div className="text-white text-[10px] font-bold">John - Master Tech</div>
                  <div className="flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    <span className="text-[8px] text-green-500 font-bold uppercase">{t.communication.activeNow}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 p-3 space-y-3 overflow-hidden">
                <div className="bg-slate-800/50 rounded-xl p-3 max-w-[85%]">
                  <p className="text-slate-300 text-[9px] leading-relaxed">
                    {t.communication.chatMessage1}
                  </p>
                </div>
                
                <div className="w-full aspect-square bg-slate-800/50 rounded-xl flex items-center justify-center">
                  <Image className="w-10 h-10 text-slate-700" />
                </div>

                <div className="bg-tufix-pink rounded-xl p-3 max-w-[85%] ml-auto">
                  <p className="text-white text-[9px] font-medium">
                    {t.communication.chatMessage2}
                  </p>
                </div>
              </div>

              <div className="p-3 border-t border-white/5 flex items-center gap-2">
                <div className="flex-1 bg-slate-800/50 rounded-lg py-1.5 px-3 text-[8px] text-slate-500">
                  {t.communication.chatPlaceholder}
                </div>
                <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center">
                  <Mic className="w-3 h-3 text-slate-600" />
                </div>
              </div>
            </div>
            
            {/* Decorative Background for Mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-tufix-purple/5 blur-[100px] -z-10 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
