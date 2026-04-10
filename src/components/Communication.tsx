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
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, x: 50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
            }}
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
              <div className="p-5 pt-10 border-b border-white/5 flex items-center gap-3 bg-slate-900 z-20">
                <div className="w-8 h-8 rounded-full bg-slate-700 overflow-hidden">
                  <img 
                    src="https://i.pravatar.cc/150?u=tufix-pro-0" 
                    className="w-full h-full object-cover"
                    alt="Marcus"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-white text-[10px] font-bold">Marcus - {t.communication.masterTech}</div>
                  <div className="flex items-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-green-500" />
                    <span className="text-[8px] text-green-500 font-bold uppercase">{t.communication.activeNow}</span>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-hidden relative">
                <motion.div 
                  variants={{
                    hidden: { y: 0 },
                    visible: { 
                      y: [0, 0, -40, -120, -200, -280],
                      transition: { 
                        duration: 15, 
                        repeat: Infinity, 
                        times: [0, 0.1, 0.25, 0.45, 0.65, 0.85],
                        ease: "easeInOut"
                      }
                    }
                  }}
                  className="p-3 space-y-3"
                >
                  {/* Message 1 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                    className="bg-slate-800/50 rounded-xl p-3 max-w-[85%]"
                  >
                    <p className="text-slate-300 text-[9px] leading-relaxed">
                      {t.communication.chatMessage1}
                    </p>
                  </motion.div>
                  
                  {/* Image */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 2.5, duration: 0.5 }}
                    className="w-full aspect-[4/3] bg-slate-800/50 rounded-xl overflow-hidden relative group"
                  >
                    <img 
                      src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=400&q=80" 
                      className="w-full h-full object-cover opacity-80"
                      alt="Broken Sink"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
                  </motion.div>

                  {/* Message 2 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 4.5, duration: 0.5 }}
                    className="bg-tufix-pink rounded-xl p-3 max-w-[85%] ml-auto"
                  >
                    <p className="text-white text-[9px] font-medium">
                      {t.communication.chatMessage2}
                    </p>
                  </motion.div>

                  {/* Message 3 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 7.5, duration: 0.5 }}
                    className="bg-slate-800/50 rounded-xl p-3 max-w-[85%]"
                  >
                    <p className="text-slate-300 text-[9px] leading-relaxed">
                      {t.communication.chatMessage3}
                    </p>
                  </motion.div>

                  {/* Message 4 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 10.5, duration: 0.5 }}
                    className="bg-tufix-pink rounded-xl p-3 max-w-[85%] ml-auto"
                  >
                    <p className="text-white text-[9px] font-medium">
                      {t.communication.chatMessage4}
                    </p>
                  </motion.div>

                  {/* Message 5 */}
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: 13.5, duration: 0.5 }}
                    className="bg-slate-800/50 rounded-xl p-3 max-w-[85%]"
                  >
                    <p className="text-slate-300 text-[9px] leading-relaxed">
                      {t.communication.chatMessage5}
                    </p>
                  </motion.div>

                  {/* Typing Indicator - Always at bottom of conversation */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 2, times: [0, 0.1, 0.9, 1], repeat: Infinity }}
                    className="flex gap-1 ml-2 py-2"
                  >
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -3, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                        className="w-1 h-1 rounded-full bg-tufix-pink/50"
                      />
                    ))}
                  </motion.div>
                </motion.div>
              </div>

              <div className="p-3 border-t border-white/5 flex items-center gap-2 bg-slate-900 z-20">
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
