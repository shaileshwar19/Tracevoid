import React, { useState } from "react";
import { Shield, ChevronDown, ChevronUp, Quote, Scale, HeartHandshake } from "lucide-react";

export const LegalFooter: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const testimonials = [
    {
      quote: "TRACEVOID revealed session cookie footprints I didn't even realize were catalogued on the darknet. Their checklist helped me clear browser vectors instantly.",
      author: "Marcus V.",
      role: "Lead Infrastructure Architect",
      company: "Apex Ledger"
    },
    {
      quote: "Most exposure checks show raw database leaks without giving you actionable steps. TRACEVOID's interactive checklist makes it simple to reduce your digital risk profile.",
      author: "Elena S.",
      role: "Security Awareness Director",
      company: "BioCrypt Labs"
    }
  ];

  const faqs = [
    {
      q: "Does TRACEVOID store my passwords or plain search queries?",
      a: "Absolutely not. We prioritize user privacy and comply with global data safety regulations. Every lookup vector is hashed locally with client-side SHA-256 before scanning threat indexes. We do not index plain credentials, cookies, or raw system logs."
    },
    {
      q: "Where does this exposure intelligence originate?",
      a: "Our backend API maps sanitized telemetry metadata compiled from public database audits, verified threat indicators, paste sites, and authenticated info-stealer malware dumps. We never distribute, trade, or expose raw data dumps."
    },
    {
      q: "Is it legal to scan my personal footprint?",
      a: "Yes. TRACEVOID is strictly a defensive tool designed for security awareness, personal exposure monitoring, and threat remediation. We support white-hat diagnostics and responsible threat disclosure policies exclusively."
    },
    {
      q: "How does the Exposure Score calculation work?",
      a: "Your initial score reflects severe breach incident counts and credential leaks identified in our scans. By completing active checklist recommendations (such as enabling 2FA or cached cookie removal), your score updates in real-time."
    }
  ];

  const toggleFaq = (index: number) => {
    setOpenFaq(prev => (prev === index ? null : index));
  };

  return (
    <footer id="faq" className="w-full border-t border-white/5 bg-cyber-black relative z-10 pt-24 pb-12">
      
      {/* 1. TESTIMONIALS SECTION */}
      <div className="w-full max-w-5xl mx-auto px-4 mb-24">
        <div className="text-center mb-12">
          <span className="font-display text-[10px] tracking-[0.25em] text-cyber-cyan uppercase font-bold bg-cyber-cyan/5 px-3 py-1 border border-cyber-cyan/20 rounded-full">
            Client Safe Rooms
          </span>
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-wide mt-4">
            Validated Exposure Safety
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, idx) => (
            <div key={idx} className="liquid-glass rounded-2xl p-6 flex flex-col justify-between border border-white/5 relative group hover:border-white/10 transition-colors duration-300">
              <Quote className="absolute top-4 right-4 w-12 h-12 text-white/[0.02] pointer-events-none" />
              <p className="text-xs sm:text-sm text-gray-400 italic leading-relaxed relative z-10">
                "{t.quote}"
              </p>
              <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                <div>
                  <span className="font-display font-bold text-xs text-white block">
                    {t.author}
                  </span>
                  <span className="text-[10px] text-gray-500 font-sans">
                    {t.role}, {t.company}
                  </span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_rgba(0,245,255,0.4)] animate-pulse" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. FAQ SECTION */}
      <div className="w-full max-w-3xl mx-auto px-4 mb-24">
        <div className="text-center mb-12">
          <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-wide">
            Frequently Analyzed Directives
          </h3>
          <p className="text-xs text-gray-500 font-sans mt-2">
            Clear responses regarding technical intelligence and user protection safeguards.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="liquid-glass rounded-xl overflow-hidden border border-white/5 transition-all duration-300"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-white/[0.01] transition-colors"
              >
                <span className="font-display font-bold text-xs sm:text-sm text-white tracking-wide">
                  {faq.q}
                </span>
                {openFaq === idx ? (
                  <ChevronUp className="w-4 h-4 text-cyber-cyan" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                )}
              </button>
              
              {openFaq === idx && (
                <div className="px-4 pb-4 border-t border-white/5 pt-3">
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 3. RESPONSIBLE DISCLOSURE & DATA ETHICS CHARTER */}
      <div className="w-full max-w-5xl mx-auto px-4 mb-16">
        <div className="liquid-glass rounded-2xl p-6 md:p-8 border border-cyber-cyan/15 bg-cyber-cyan/5 flex flex-col md:flex-row gap-6 items-start">
          
          <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6 text-cyber-cyan" />
          </div>

          <div className="flex-1">
            <h4 className="font-display font-extrabold text-sm tracking-wide text-white uppercase mb-2 flex items-center gap-2">
              <Scale className="w-4 h-4 text-cyber-cyan" /> Data Ethics Charter & Responsible Disclosure
            </h4>
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              TRACEVOID strictly compiles risk intelligence for security diagnostic awareness and compliance auditing. We never sell, trade, or catalog raw passwords or direct compromise logs. All outputs are sanitized, masked, and hashed to protect individual safety. We support responsible threat disclosures and cooperate with legal white-hat research guidelines.
            </p>
          </div>

        </div>
      </div>

      {/* 4. FOOTER CREDITS */}
      <div className="w-full max-w-5xl mx-auto px-4 border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Brand */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-cyber-black border border-cyber-cyan/20 flex items-center justify-center">
            <Shield className="w-3.5 h-3.5 text-cyber-cyan" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-display font-bold tracking-[0.15em] text-xs text-white">
              TRACEVOID
            </span>
            <span className="font-display text-[8px] tracking-widest text-cyber-cyan/50 -mt-0.5">
              INTEL CORE
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-[10px] uppercase font-display tracking-widest text-gray-500 font-semibold">
          <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#disclosure" className="hover:text-white transition-colors">Responsible Disclosure</a>
          <a href="#terms" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#ethics" className="hover:text-white transition-colors">Ethics Guidelines</a>
        </div>

        {/* Copy */}
        <span className="text-[10px] text-gray-600 font-mono">
          &copy; {new Date().getFullYear()} TRACEVOID Labs. All rights reserved.
        </span>

      </div>

    </footer>
  );
};
export default LegalFooter;
