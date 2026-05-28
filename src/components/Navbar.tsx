import React from "react";
import { Shield, Terminal, ShieldAlert } from "lucide-react";

interface NavbarProps {
  onScrollToScan: () => void;
  onScrollToPricing: () => void;
  onScrollToFeatures: () => void;
  onOpenDashboard: () => void;
  hasAccess: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  onScrollToScan,
  onScrollToPricing,
  onScrollToFeatures,
  onOpenDashboard,
  hasAccess
}) => {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-7xl z-50 rounded-full liquid-glass px-6 py-3.5 flex items-center justify-between transition-all duration-300">
      
      {/* Left: Logo & Cyber Brand */}
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-cyber-black border border-cyber-cyan/30 group-hover:border-cyber-cyan group-hover:shadow-[0_0_15px_rgba(0,245,255,0.4)] transition-all duration-300">
          <Shield className="w-4 h-4 text-cyber-cyan group-hover:scale-110 transition-transform" />
          <div className="absolute inset-0 rounded-lg bg-cyber-cyan/10 animate-ping opacity-60 pointer-events-none" />
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold tracking-[0.18em] text-sm text-white group-hover:text-cyber-cyan transition-colors">
            TRACEVOID
          </span>
          <span className="font-display text-[9px] tracking-widest text-cyber-cyan/60 -mt-0.5">
            INTEL CORE
          </span>
        </div>
      </div>

      {/* Middle: Minimal Navigation Links */}
      <div className="hidden md:flex items-center gap-8">
        <button 
          onClick={onScrollToFeatures}
          className="text-xs uppercase tracking-widest text-gray-400 hover:text-white font-display transition-colors duration-200"
        >
          Intelligence
        </button>
        <button 
          onClick={onScrollToScan}
          className="text-xs uppercase tracking-widest text-gray-400 hover:text-white font-display transition-colors duration-200 flex items-center gap-1.5"
        >
          <Terminal className="w-3.5 h-3.5 text-cyber-cyan/60" /> Live Scan
        </button>
        <button 
          onClick={onScrollToPricing}
          className="text-xs uppercase tracking-widest text-gray-400 hover:text-white font-display transition-colors duration-200"
        >
          Pricing
        </button>
        <a 
          href="#faq"
          className="text-xs uppercase tracking-widest text-gray-400 hover:text-white font-display transition-colors duration-200"
        >
          FAQ
        </a>
      </div>

      {/* Right: Interaction Triggers */}
      <div className="flex items-center gap-3">
        {hasAccess ? (
          <button
            onClick={onOpenDashboard}
            className="hidden sm:flex items-center gap-2 text-[11px] uppercase tracking-widest font-display text-cyber-cyan px-4 py-2 rounded-full border border-cyber-cyan/40 bg-cyber-cyan/5 hover:bg-cyber-cyan/20 transition-all duration-300 shadow-[0_0_15px_rgba(0,245,255,0.1)]"
          >
            <ShieldAlert className="w-3.5 h-3.5 animate-pulse" /> Command Center
          </button>
        ) : (
          <button
            onClick={onOpenDashboard}
            className="hidden sm:block text-[11px] uppercase tracking-widest font-display text-gray-400 hover:text-white px-4 py-2 transition-all duration-200"
          >
            Access Vault
          </button>
        )}

        <button
          onClick={onScrollToScan}
          className="liquid-glass border border-cyber-cyan/30 text-white font-display font-semibold tracking-wider text-[11px] uppercase px-5 py-2 rounded-full hover:scale-105 hover:border-cyber-cyan/60 active:scale-95 transition-all duration-300"
        >
          Start Scan
        </button>
      </div>

    </nav>
  );
};
export default Navbar;
