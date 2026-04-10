import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, CreditCard, UserCheck, Scale, CheckCircle2 } from "lucide-react";
import { useLanguage } from "../LanguageContext";
import { useState, useEffect } from "react";

export default function Security() {
  const { t } = useLanguage();
  const [isReleased, setIsReleased] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!isInView) {
      setIsReleased(false);
      return;
    }
    const timer = setInterval(() => {
      setIsReleased(prev => !prev);
    }, 8000);
    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section id="security" className="py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            onViewportEnter={() => setIsInView(true)}
            onViewportLeave={() => setIsInView(false)}
            viewport={{ once: false, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0, x: -50 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
            }}
            className="order-2 lg:order-1 relative flex items-center justify-center min-h-[600px]"
          >
            {/* Floating Elements */}
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-20 left-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-green-500" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.security.verifiedPro}</div>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 right-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <CreditCard className="w-4 h-4 text-blue-500" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">{t.security.securePayout}</div>
              </div>
            </motion.div>

            {/* Escrow Mockup - Smaller */}
            <div className="relative w-[260px] h-[520px] bg-slate-900 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden mockup-shadow z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-800 rounded-b-2xl z-20" />
              
              <AnimatePresence mode="wait">
                {!isReleased ? (
                  <motion.div 
                    key="escrow"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-6 flex flex-col items-center h-full"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-5 relative">
                      <CreditCard className="w-8 h-8 text-green-500" />
                    </div>
                    
                    <h3 className="text-white font-display font-bold text-lg mb-8 text-center">{t.security.paymentSecured}</h3>

                    <div className="w-full bg-slate-800/50 border border-white/5 rounded-xl p-4 mb-6">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-green-500 text-[10px] font-bold">{t.security.escrowProtected}</span>
                        <ShieldCheck className="w-3 h-3 text-green-500" />
                      </div>
                      <p className="text-slate-400 text-[8px] leading-relaxed mb-4">
                        {t.security.escrowDesc}
                      </p>
                      <div className="w-full h-1 bg-slate-700 rounded-full overflow-hidden">
                        <motion.div 
                          variants={{
                            hidden: { width: "0%" },
                            visible: {
                              width: "100%",
                              transition: { duration: 3, delay: 0.5 }
                            }
                          }}
                          className="h-full bg-green-500" 
                        />
                      </div>
                    </div>

                    <div className="w-full space-y-3 mb-auto">
                      <div className="h-8 w-full bg-slate-800/30 rounded-lg border border-white/5 flex items-center px-3">
                        <div className="w-2 h-2 rounded-full bg-green-500 mr-2" />
                        <div className="h-1.5 w-24 bg-slate-700 rounded-full" />
                      </div>
                    </div>

                    <motion.button 
                      variants={{
                        hidden: { scale: 1 },
                        visible: {
                          scale: [1, 0.95, 1],
                          transition: { delay: 4, duration: 0.2 }
                        }
                      }}
                      className="w-full bg-green-500 text-white py-3 rounded-xl font-bold text-[10px] shadow-xl shadow-green-500/20 mt-6"
                    >
                      {t.security.releasePayment}
                    </motion.button>

                    {/* Finger Animation */}
                    <motion.div
                      variants={{
                        hidden: { opacity: 0, x: 180, y: 400 },
                        visible: { 
                          x: [180, 130, 130, 180],
                          y: [400, 450, 450, 400],
                          scale: [1, 0.9, 0.9, 1],
                          opacity: [0, 1, 1, 0],
                          transition: { 
                            duration: 4, 
                            times: [0, 0.8, 0.9, 1],
                            ease: "easeInOut"
                          }
                        }
                      }}
                      className="absolute w-10 h-10 bg-white/20 border border-white/40 rounded-full blur-[2px] z-30 pointer-events-none flex items-center justify-center"
                    >
                      <div className="w-6 h-6 bg-white/30 rounded-full" />
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-6 flex flex-col items-center justify-center h-full text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
                      className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 className="w-12 h-12 text-green-500" />
                    </motion.div>
                    
                    <motion.h3 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-white font-display font-bold text-xl mb-2"
                    >
                      {t.security.paymentReleased}
                    </motion.h3>
                    <motion.p 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="text-slate-400 text-[10px] mb-8"
                    >
                      {t.security.paymentSuccessDesc}
                    </motion.p>

                    <motion.button 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      className="w-full bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl font-bold text-[10px] transition-colors"
                    >
                      OK
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            {/* Decorative Background for Mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] bg-green-500/5 blur-[100px] -z-10 rounded-full" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-200 border border-slate-300 text-green-600 text-[10px] font-bold tracking-widest mb-8">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.security.tag}
            </div>
            
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1] text-slate-900 mb-8">
              {t.security.title.split('{highlight}')[0]}
              <span className="tufix-text-gradient">{t.security.highlight}</span>
            </h2>
            
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl">
              {t.security.subtitle}
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <ShieldCheck className="w-6 h-6 text-tufix-pink" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.security.escrowCore}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.security.escrowCoreDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <UserCheck className="w-6 h-6 text-tufix-purple" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.security.verifiedIds}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.security.verifiedIdsDesc}</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Scale className="w-6 h-6 text-tufix-orange" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">{t.security.disputeCenter}</h3>
                  <p className="text-slate-500 leading-relaxed">{t.security.disputeCenterDesc}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
