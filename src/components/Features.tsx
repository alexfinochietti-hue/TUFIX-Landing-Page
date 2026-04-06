import { motion } from "motion/react";
import { UserCheck, Shield, Award, CheckCircle2 } from "lucide-react";

export default function Features() {
  return (
    <section id="services" className="py-32 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1 relative flex items-center justify-center min-h-[600px]"
          >
            {/* Floating UI Elements to fill space */}
            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-10 left-0 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tufix-pink/10 flex items-center justify-center">
                  <Shield className="w-4 h-4 text-tufix-pink" />
                </div>
                <div className="text-[10px] font-bold text-slate-900">Background Checked</div>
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
                <div className="text-[10px] font-bold text-slate-900">Identity Verified</div>
              </div>
            </motion.div>

            {/* Verification Mockup - Smaller */}
            <div className="relative w-[260px] h-[520px] bg-slate-900 rounded-[2.5rem] border-[6px] border-slate-800 shadow-2xl overflow-hidden mockup-shadow p-6 flex flex-col items-center z-10">
              <div className="w-16 h-16 rounded-full border-2 border-tufix-pink/30 flex items-center justify-center mb-5 relative">
                <div className="absolute inset-0 rounded-full border-2 border-tufix-pink animate-pulse" />
                <UserCheck className="w-8 h-8 text-tufix-pink" />
              </div>
              
              <h3 className="text-white font-display font-bold text-lg mb-1 text-center">Verification Passed</h3>
              <p className="text-slate-500 text-[8px] mb-8 text-center uppercase tracking-widest">Background Check & ID Verified</p>

              <div className="w-full space-y-3">
                {[
                  "Identity Verified",
                  "Criminal Record Clear",
                  "Skill Certifications",
                  "Business License"
                ].map((item, i) => (
                  <div key={i} className="bg-slate-800/30 border border-white/5 rounded-xl p-3 flex items-center justify-between">
                    <span className="text-slate-300 text-[10px]">{item}</span>
                    <CheckCircle2 className="w-3 h-3 text-green-500" />
                  </div>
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
              VETTED EXCELLENCE
            </div>
            
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tight leading-[1.1] text-slate-900 mb-8">
              Not just anyone can <br />
              be a <span className="tufix-text-gradient">TUFIX Pro.</span>
            </h2>
            
            <p className="text-xl text-slate-500 mb-12 leading-relaxed max-w-xl">
              We maintain the highest standards in the industry. Every professional goes through a rigorous multi-step verification process before they ever see your project.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Shield className="w-6 h-6 text-tufix-pink" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">Manual Review</h3>
                  <p className="text-slate-500 leading-relaxed">Real humans review every application and skill certificate.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <Award className="w-6 h-6 text-tufix-purple" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">Continuous Monitoring</h3>
                  <p className="text-slate-500 leading-relaxed">Background checks are updated annually for every worker.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-white shrink-0 shadow-lg">
                  <CheckCircle2 className="w-6 h-6 text-tufix-orange" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 mb-2">Community Vetted</h3>
                  <p className="text-slate-500 leading-relaxed">One-strike policy for quality issues ensures only the best remain.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

