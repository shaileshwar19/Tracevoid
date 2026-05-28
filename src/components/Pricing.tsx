import React from "react";
import { Check, Zap, Sparkles } from "lucide-react";

interface PricingProps {
  onSelectPlan: (plan: "basic" | "deep" | "continuous") => void;
}

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  const tiers = [
    {
      id: "basic" as const,
      name: "Basic Diagnostics",
      price: "9",
      period: "once",
      desc: "Essential personal exposure assessment vectors.",
      features: [
        "Single email lookup",
        "Encrypted database checking",
        "Risk severity indexes",
        "Data ethics sanitization"
      ],
      recommended: false,
      glow: "hover:border-cyber-blue/30"
    },
    {
      id: "deep" as const,
      name: "Deep Threat Intel",
      price: "29",
      period: "once",
      desc: "Complete personal cyber risk analysis dashboard.",
      features: [
        "Unmasked data leak mapping",
        "Geographical leak coordinates",
        "Password hash index audits",
        "Interactive remediation checklist",
        "Priority queue processing"
      ],
      recommended: true,
      glow: "border-cyber-cyan/30 shadow-[0_0_40px_rgba(0,245,255,0.1)] hover:border-cyber-cyan"
    },
    {
      id: "continuous" as const,
      name: "Continuous Shield",
      price: "79",
      period: "month",
      desc: "Round-the-clock proactive data surveillance pipelines.",
      features: [
        "24/7 background credential scan",
        "Immediate SMS & email alerts",
        "Weekly status score reporting",
        "1-on-1 remediation help sessions",
        "API webhook notifications"
      ],
      recommended: false,
      glow: "hover:border-cyber-violet/30"
    }
  ];

  return (
    <section id="pricing" className="w-full max-w-6xl mx-auto px-4 py-24 z-10">
      
      {/* Section Header */}
      <div className="text-center mb-16">
        <span className="font-display text-[10px] tracking-[0.25em] text-cyber-violet uppercase font-bold bg-cyber-violet/5 px-3 py-1 border border-cyber-violet/20 rounded-full">
          Secure Subscriptions
        </span>
        <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-wide mt-4">
          Flexible Defense Tiers
        </h2>
        <p className="text-xs sm:text-sm text-gray-400 max-w-xl mx-auto mt-4 font-sans leading-relaxed">
          Upgrade clearance tokens to unlock the comprehensive threat map, credential analyzers, and automated defense guidelines.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {tiers.map(tier => (
          <div
            key={tier.id}
            className={`liquid-glass rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative hover:scale-[1.01] ${tier.glow}`}
          >
            
            {/* Recommended Highlight Tag */}
            {tier.recommended && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full px-3.5 py-1 bg-gradient-to-r from-cyber-cyan to-cyber-blue text-black font-display font-bold text-[9px] uppercase tracking-widest flex items-center gap-1 shadow-[0_0_15px_rgba(0,245,255,0.3)] border-none">
                <Sparkles className="w-3 h-3 fill-black text-transparent" /> Recommended Option
              </div>
            )}

            <div>
              {/* Header */}
              <div className="border-b border-white/5 pb-6 mb-6">
                <span className="font-display text-[10px] uppercase tracking-widest text-gray-500 font-bold block mb-1">
                  {tier.name}
                </span>
                <p className="text-xs text-gray-400 font-sans leading-relaxed">
                  {tier.desc}
                </p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display font-black text-4xl text-white">
                    ${tier.price}
                  </span>
                  <span className="text-[10px] text-gray-500 font-display uppercase tracking-widest">
                    USD / {tier.period}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <div className="flex flex-col gap-4 mb-8">
                {tier.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <div className="w-4 h-4 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 text-cyber-cyan font-bold" />
                    </div>
                    <span className="text-xs text-gray-400 font-sans leading-normal">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Upgrade Button */}
            <button
              onClick={() => onSelectPlan(tier.id)}
              className={`w-full py-3.5 rounded-xl font-display font-bold text-xs uppercase tracking-widest hover:scale-[1.01] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 ${
                tier.recommended
                  ? "bg-white text-black hover:bg-cyber-cyan shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(0,245,255,0.2)]"
                  : "liquid-glass border border-white/10 hover:border-white/20 text-white"
              }`}
            >
              {tier.recommended ? <Zap className="w-3.5 h-3.5 text-black animate-bounce-slow fill-black" /> : null}
              Authorize Upgrade
            </button>

          </div>
        ))}
      </div>

    </section>
  );
};
export default Pricing;
