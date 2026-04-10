import { motion } from "motion/react";
import { UserCheck, Shield, Award, CheckCircle2, XCircle } from "lucide-react";
import { useLanguage } from "../LanguageContext";

export default function Features() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
            }}
            className="order-2 lg:order-1 relative flex items-center justify-center min-h-[600px]"
          >
            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tufix-pink/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-tufix-pink" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.features.backgroundChecked}</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 right-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.features.identityVerified}</div>
              </div>
            </motion.div>

            {/* Verification Mockup - Smaller */}
            <div className="relative w-[260px] h-[520px] bg-slate-900 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden mockup-shadow p-6 flex flex-col items-center z-10">
              <div className="w-16 h-16 rounded-full border-2 border-tufix-pink/30 flex items-center justify-center mb-5 relative">
                <div className="absolute inset-0 rounded-full border-2 border-tufix-pink animate-pulse" />
                <UserCheck className="w-8 h-8 text-tufix-pink" />
              </div>
              
              <h3 className="text-white font-display font-bold text-lg mb-1 text-center">{t.features.verificationPassed}</h3>
              <p className="text-slate-500 text-[8px] mb-8 text-center uppercase tracking-widest">{t.features.verificationSubtitle}</p>

              <div className="w-full space-y-3">
                {t.features.items.map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={{
                      hidden: { opacity: 0, x: -10 },
                      visible: { 
                        opacity: 1, 
                        x: 0,
                        transition: { delay: 0.5 + i * 0.8 }
                      }
                    }}
                    className="bg-slate-800/30 border border-white/5 rounded-xl p-3 flex items-center justify-between relative overflow-hidden"
                  >
                    <span className="text-slate-300 text-[10px]">{item}</span>
                    
                    <div className="relative w-4 h-4">
                      {/* Initial Red X */}
                      <motion.div
                        variants={{
                          hidden: { opacity: 1, scale: 1 },
                          visible: { 
                            opacity: 0,
                            scale: 0,
                            transition: { delay: 2.0 + i * 0.8, duration: 0.2 }
                          }
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <XCircle className="w-4 h-4 text-red-500 stroke-[2.5px]" />
                      </motion.div>

                      {/* Success Checkmark */}
                      <motion.div
                        variants={{
                          hidden: { opacity: 0, scale: 0 },
                          visible: { 
                            opacity: 1,
                            scale: 1,
                            transition: { 
                              delay: 2.0 + i * 0.8,
                              type: "spring",
                              stiffness: 260,
                              damping: 20
                            }
                          }
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-4 h-4 text-green-500 stroke-[2.5px]" />
                      </motion.div>
                    </div>

                    {/* Scanning Line */}
                    <motion.div 
                      variants={{
                        hidden: { left: "-100%" },
                        visible: { 
                          left: "200%",
                          transition: { 
                            duration: 2, 
                            delay: 0.5 + i * 0.8,
                            ease: "linear",
                            repeat: Infinity,
                            repeatDelay: 2
                          }
                        }
                      }}
                      className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Decorative Background for Mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-tufix-pink/5 blur-[100px] -z-10 rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200 border border-slate-300 text-tufix-pink text-[10px] font-bold tracking-widest mb-8">
              <UserCheck className="w-3.5 h-3.5" />
              {t.features.tag}
            </div>
            
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1] text-slate-900 mb-8">
              {t.features.title.split('{highlight}')[0]}
              <span className="tufix-text-gradient">{t.features.highlight}</span>
              {t.features.title.split('{highlight}')[1]}
            </h2>
            
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl">
              {t.features.subtitle}
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Shield className="w-6 h-6 text-tufix-pink" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.features.manualReview}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.features.manualReviewDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Award className="w-6 h-6 text-tufix-purple" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.features.continuousMonitoring}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.features.continuousMonitoringDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <CheckCircle2 className="w-6 h-6 text-tufix-orange" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.features.communityVetted}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.features.communityVettedDesc}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

