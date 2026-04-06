import { Twitter, Instagram, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12 pb-12 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="tufix-gradient w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-tufix-purple/20">
              TF
            </div>
            <span className="font-display font-bold text-2xl tracking-tight">TUFIX</span>
          </div>
          
          <nav className="flex flex-wrap justify-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </nav>

          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-slate-400 hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-500 font-medium tracking-wider uppercase">
          <div>© 2026 TUFIX TECHNOLOGIES INC.</div>
          <div className="flex gap-4">
            <span>MADE WITH LOVE IN SF</span>
            <span className="text-slate-700">•</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

