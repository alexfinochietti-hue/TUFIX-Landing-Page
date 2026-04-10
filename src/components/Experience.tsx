import { motion } from "motion/react";
import { Search, Zap, Layout, Clock } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-tufix-orange text-[10px] font-bold tracking-widest mb-8">
              <Search className="w-3.5 h-3.5" />
              {t.experience.tag}
            </div>
            
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1] text-slate-900 mb-8">
              {t.experience.title.split('{highlight}')[0]}
              <span className="tufix-text-gradient">{t.experience.highlight}</span>
            </h2>
            
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl">
              {t.experience.subtitle}
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Zap className="w-6 h-6 text-tufix-orange" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.experience.smartFilters}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.experience.smartFiltersDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Layout className="w-6 h-6 text-tufix-yellow" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.experience.portfolioAccess}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.experience.portfolioAccessDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Clock className="w-6 h-6 text-tufix-pink" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.experience.liveAvailability}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.experience.liveAvailabilityDesc}</p>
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
            {/* Floating UI Elements to fill space */}
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 right-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tufix-orange/10 flex items-center justify-center">
                  <Search className="w-4 h-4 text-tufix-orange" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.experience.aiMatching}</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tufix-yellow/10 flex items-center justify-center">
                  <Layout className="w-4 h-4 text-tufix-yellow" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.experience.portfoliosLoaded}</div>
              </div>
            </motion.div>

            {/* Phone Mockup - Smaller */}
            <div className="relative w-[260px] h-[520px] bg-slate-900 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden mockup-shadow z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-800 rounded-b-2xl z-20" />
              
              <motion.div 
                animate={{ y: [0, -100, -100, 0] }}
                transition={{ duration: 8, repeat: Infinity, times: [0, 0.4, 0.6, 1], ease: "easeInOut" }}
                className="p-5 pt-10"
              >
                <div className="relative mb-6">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-slate-500" />
                  <div className="w-full bg-slate-800/50 border border-white/5 rounded-lg py-2 pl-10 pr-3 text-[10px] text-slate-400">
                    {t.experience.searchPlaceholder}
                  </div>
                </div>

                <div className="space-y-3">
                  {t.experience.professionals.map((prof, i) => (
                    <motion.div 
                      key={i} 
                      whileHover={{ scale: 0.98 }}
                      className="bg-slate-800/30 border border-white/5 rounded-xl p-3 flex gap-3 relative overflow-hidden"
                    >
                      <img 
                        src={`https://i.pravatar.cc/150?u=tufix-pro-${i}`}
                        className="w-10 h-10 rounded-lg object-cover shrink-0 transition-all border border-white/10"
                        alt={prof.name}
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <h4 className="text-white text-[10px] font-bold truncate">{prof.name}</h4>
                          <div className="flex gap-0.5">
                            {Array.from({ length: 5 }).map((_, s) => (
                              <div 
                                key={s} 
                                className={`w-1 h-1 rounded-full ${s < prof.rating ? 'bg-tufix-orange' : 'bg-slate-700'}`} 
                              />
                            ))}
                          </div>
                        </div>
                        <p className="text-tufix-orange text-[8px] font-bold mb-1 uppercase tracking-wider">{prof.role}</p>
                        <p className="text-slate-400 text-[7px] leading-tight line-clamp-2">{prof.desc}</p>
                      </div>
                      {i === 1 && (
                        <motion.div 
                          animate={{ opacity: [0, 1, 1, 0] }}
                          transition={{ duration: 8, repeat: Infinity, times: [0.35, 0.4, 0.5, 0.55] }}
                          className="absolute inset-0 bg-white/5"
                        />
                      )}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Finger Animation */}
              <motion.div
                variants={{
                  hidden: { opacity: 0, x: 180, y: 400 },
                  visible: { 
                    x: [180, 130, 130, 180],
                    y: [400, 220, 220, 400],
                    scale: [1, 0.9, 0.9, 1],
                    opacity: [0, 1, 1, 0],
                    transition: { 
                      duration: 8, 
                      repeat: Infinity, 
                      times: [0, 0.35, 0.5, 0.6],
                      ease: "easeInOut"
                    }
                  }
                }}
                className="absolute w-10 h-10 bg-white/20 border border-white/40 rounded-full blur-[2px] z-30 pointer-events-none flex items-center justify-center"
              >
                <div className="w-6 h-6 bg-white/30 rounded-full" />
              </motion.div>
            </div>
            
            {/* Decorative Background for Mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-tufix-orange/5 blur-[100px] -z-10 rounded-full" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

