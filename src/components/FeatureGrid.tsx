import React from "react";
import { Mail, Search, ShieldAlert, KeyRound, Radio, Fingerprint, ShieldCheck } from "lucide-react";

export const FeatureGrid: React.FC = () => {
  const features = [
    {
      icon: <Mail className="w-5 h-5 text-cyber-cyan" />,
      title: "Email Exposure Detection",
      desc: "Scan structural indexes across global breach sets to identify exact vector compromises.",
      color: "border-cyber-cyan/20 group-hover:border-cyber-cyan/60"
    },
    {
      icon: <Search className="w-5 h-5 text-cyber-blue" />,
      title: "Username Footprint Mapping",
      desc: "Correlate loose identities, alias routes, and paste logs to map your digital surface.",
      color: "border-cyber-blue/20 group-hover:border-cyber-blue/60"
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-cyber-violet" />,
      title: "Breach Intelligence Core",
      desc: "Active threat monitors querying over 8,491 decentralized external sources safely.",
      color: "border-cyber-violet/20 group-hover:border-cyber-violet/60"
    },
    {
      icon: <KeyRound className="w-5 h-5 text-red-500" />,
      title: "Password Reuse Analysis",
      desc: "Validate credential exposure trends to prevent cascading system compromises.",
      color: "border-red-500/20 group-hover:border-red-500/60"
    },
    {
      icon: <Radio className="w-5 h-5 text-emerald-500" />,
      title: "Continuous Threat Guard",
      desc: "Deploy round-the-clock telemetry scrapers to alert you the instant data compromises emerge.",
      color: "border-emerald-500/20 group-hover:border-emerald-500/60"
    },
    {
      icon: <Fingerprint className="w-5 h-5 text-cyber-cyan" />,
      title: "Identity Risk Scoring",
      desc: "Compute real-time exposure quotients leveraging quantum threat severity matrices.",
      color: "border-cyber-cyan/20 group-hover:border-cyber-cyan/60"
    }
  ];

  return (
    <section id="features" className="w-full max-w-6xl mx-auto px-4 py-24 z-10">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <span className="font-display text-[10px] tracking-[0.25em] text-cyber-cyan uppercase font-bold bg-cyber-cyan/5 px-3 py-1 border border-cyber-cyan/20 rounded-full">
          Threat Vector Intelligence
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-wide mt-4">
          Core Exposure Diagnostics
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto mt-4 font-sans leading-relaxed">
          Comprehensive compliance-safe modules engineered to diagnose, alert, and mitigate personal cyber risk vectors seamlessly.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feat, i) => (
          <div
            key={i}
            className={`group liquid-glass rounded-2xl p-6 flex flex-col gap-4 border transition-all duration-500 hover:scale-[1.02] ${feat.color}`}
          >
            {/* Animated Icon Box */}
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-cyber-black">
              {feat.icon}
            </div>

            <div>
              <h3 className="font-display font-extrabold text-base text-white tracking-wide group-hover:text-cyber-cyan transition-colors">
                {feat.title}
              </h3>
              <p className="text-xs text-gray-400 font-sans mt-2.5 leading-relaxed">
                {feat.desc}
              </p>
            </div>

            {/* Glowing micro decoration */}
            <div className="mt-auto pt-4 flex items-center gap-1.5 text-[9px] font-display uppercase tracking-widest text-gray-600 group-hover:text-cyber-cyan transition-colors">
              <ShieldCheck className="w-3.5 h-3.5" /> SECURE CONTAINER MATCHED
            </div>

          </div>
        ))}
      </div>

    </section>
  );
};
export default FeatureGrid;
