import React, { useState, useRef } from "react";
import { ShieldAlert, Cpu, Search, Loader2, Lock, ArrowRight } from "lucide-react";
import { SCANNER_LOGS, MOCK_BREACHES } from "../data/mockData";

interface LiveScannerProps {
  onScanRegistered: (scanId: string, query: string) => void;
}

type TabType = "email" | "username" | "phone";

export const LiveScanner: React.FC<LiveScannerProps> = ({ onScanRegistered }) => {
  const [activeTab, setActiveTab] = useState<TabType>("email");
  const [inputValue, setInputValue] = useState("");
  const [scanState, setScanState] = useState<"idle" | "scanning" | "completed">("idle");
  const [activeScanId, setActiveScanId] = useState<string | null>(null);
  
  // Terminal log emulation
  const [visibleLogs, setVisibleLogs] = useState<typeof SCANNER_LOGS>([]);
  const [scanProgress, setScanProgress] = useState(0);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Tab configurations
  const tabConfigs = {
    email: {
      placeholder: "e.g. victim@example.com",
      label: "Secure Email Vector",
      validation: (val: string) => val.includes("@") && val.includes("."),
      errorMsg: "Please enter a valid email structure (e.g. name@domain.com)."
    },
    username: {
      placeholder: "e.g. cyberhawk_99",
      label: "Core Identity Alias",
      validation: (val: string) => val.trim().length >= 3,
      errorMsg: "Identities must contain at least 3 characters."
    },
    phone: {
      placeholder: "e.g. +1 (555) 938-2941",
      label: "E.164 Communications Node",
      validation: (val: string) => val.trim().length >= 7,
      errorMsg: "Communications nodes must contain at least 7 characters."
    }
  };

  const [inputError, setInputError] = useState("");

  const handleTabChange = (tab: TabType) => {
    setActiveTab(tab);
    setInputValue("");
    setInputError("");
    if (scanState === "completed") {
      setScanState("idle");
      setVisibleLogs([]);
      setScanProgress(0);
      setActiveScanId(null);
    }
  };

  const startScan = (e: React.FormEvent) => {
    e.preventDefault();
    setInputError("");

    const config = tabConfigs[activeTab];
    if (!config.validation(inputValue)) {
      setInputError(config.errorMsg);
      return;
    }

    // Trigger API call to backend to register the scan first!
    fetch("/api/scan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ type: activeTab, query: inputValue })
    })
      .then(res => {
        if (!res.ok) throw new Error("Threat intelligence API handshake failed.");
        return res.json();
      })
      .then((data: { scanId: string }) => {
        setActiveScanId(data.scanId);
        
        // Trigger visual logging sequence
        setScanState("scanning");
        setVisibleLogs([]);
        setScanProgress(0);

        SCANNER_LOGS.forEach((log, index) => {
          setTimeout(() => {
            setVisibleLogs(prev => [...prev, log]);
            setScanProgress(Math.floor(((index + 1) / SCANNER_LOGS.length) * 100));

            // Auto-scroll terminal
            if (terminalEndRef.current) {
              terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
            }

            // Finalize scan state
            if (index === SCANNER_LOGS.length - 1) {
              setTimeout(() => {
                setScanState("completed");
              }, 600);
            }
          }, log.delay);
        });
      })
      .catch(err => {
        console.error(err);
        setInputError("Failed to communicate with intelligence node server.");
      });
  };

  return (
    <section id="live-scan" className="relative w-full max-w-4xl mx-auto px-4 py-24 z-10">
      
      {/* Absolute decorative side telemetry lines */}
      <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-cyber-cyan/20 to-transparent" />
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-cyber-violet/20 to-transparent" />

      {/* Main glass framework */}
      <div className="liquid-glass rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-[0_0_50px_rgba(0,245,255,0.05)] border-cyber-cyan/10">
        
        {/* Module Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyber-cyan/5 border border-cyber-cyan/30 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-cyber-cyan animate-pulse" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-white tracking-wide flex items-center gap-2">
                Quantum Threat Scanner <span className="text-xs text-cyber-cyan font-mono animate-pulse">LOCKED</span>
              </h2>
              <p className="text-xs text-gray-400 font-sans">
                Cross-index databases in secondary encrypted containers safely.
              </p>
            </div>
          </div>

          {/* Interactive tabs */}
          <div className="flex bg-cyber-black/50 p-1 rounded-full border border-white/10 self-start md:self-center">
            {(["email", "username", "phone"] as TabType[]).map(tab => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                disabled={scanState === "scanning"}
                className={`text-[10px] uppercase font-display font-semibold tracking-wider px-4 py-2 rounded-full transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-white/10 text-cyber-cyan border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                    : "text-gray-400 hover:text-white"
                } disabled:opacity-40`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Scan Interface based on active states */}
        {scanState === "idle" && (
          <form onSubmit={startScan} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] tracking-widest uppercase font-display font-bold text-gray-400">
                {tabConfigs[activeTab].label}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inputValue}
                  onChange={e => {
                    setInputValue(e.target.value);
                    if (inputError) setInputError("");
                  }}
                  placeholder={tabConfigs[activeTab].placeholder}
                  className="w-full bg-cyber-black/40 border border-white/15 focus:border-cyber-cyan/50 focus:ring-1 focus:ring-cyber-cyan/30 rounded-xl px-5 py-4 text-sm text-white placeholder-gray-600 font-mono tracking-wide focus:outline-none transition-all duration-300"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <Search className="w-4 h-4 text-gray-500" />
                </div>
              </div>
              {inputError && (
                <span className="text-xs text-red-500 font-sans tracking-wide">
                  {inputError}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="mt-2 w-full py-4 rounded-xl liquid-glass border border-cyber-cyan/30 bg-cyber-cyan/5 hover:bg-cyber-cyan/10 hover:border-cyber-cyan text-white text-xs uppercase font-display font-bold tracking-widest hover:scale-[1.01] active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(0,245,255,0.08)]"
            >
              Initialize Deep Scan Sequence
            </button>
          </form>
        )}

        {scanState === "scanning" && (
          <div className="flex flex-col gap-6">
            
            {/* Terminal logs viewer */}
            <div className="w-full bg-cyber-black/70 border border-white/10 rounded-2xl p-5 h-56 overflow-y-auto font-mono text-[11px] leading-relaxed flex flex-col gap-2 relative shadow-inner scroll-smooth">
              
              {/* Scanline animations */}
              <div className="absolute inset-0 bg-gradient-to-b from-cyber-cyan/5 to-transparent h-12 w-full pointer-events-none animate-scanline border-b border-cyber-cyan/10" />

              {visibleLogs.map((log, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 transition-opacity duration-300 ${
                    log.type === "alert"
                      ? "text-red-400 font-bold"
                      : log.type === "warning"
                      ? "text-yellow-400"
                      : log.type === "success"
                      ? "text-cyber-cyan"
                      : "text-gray-400"
                  }`}
                >
                  <span className="text-gray-600 select-none">[{new Date().toLocaleTimeString()}]</span>
                  <span>{log.text}</span>
                </div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Progress Bar */}
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-white/5 h-2.5 rounded-full overflow-hidden border border-white/5 relative">
                <div
                  className="h-full bg-gradient-to-r from-cyber-blue to-cyber-cyan shadow-[0_0_10px_rgba(0,245,255,0.6)] transition-all duration-150"
                  style={{ width: `${scanProgress}%` }}
                />
              </div>
              <span className="font-mono text-xs text-cyber-cyan font-bold min-w-[3rem] text-right">
                {scanProgress}%
              </span>
            </div>

            {/* Sub-label */}
            <div className="flex justify-center items-center gap-2 text-[10px] text-gray-500 font-display uppercase tracking-widest">
              <Loader2 className="w-3.5 h-3.5 text-cyber-cyan animate-spin" />
              Compiling safe sanitized metrics...
            </div>

          </div>
        )}

        {scanState === "completed" && (
          <div className="flex flex-col gap-8 animate-fade-in">
            
            {/* ALERT BOX */}
            <div className="p-6 rounded-2xl bg-red-950/20 border border-red-500/30 shadow-[0_0_30px_rgba(239,68,68,0.1)] flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-red-950/30 border border-red-500/40 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-6 h-6 text-red-500 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-wider">
                    Exposure Identified
                  </h3>
                  <p className="text-xs text-red-400/80 font-sans mt-0.5 max-w-md">
                    Diagnostics successfully correlated <span className="font-bold text-white underline decoration-red-500">4 severe leak traces</span> in external repositories relating to "{inputValue}".
                  </p>
                </div>
              </div>
              
              <div className="bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2 font-display text-center shrink-0">
                <span className="text-[9px] block text-red-400 font-bold uppercase tracking-widest">Risk Tier</span>
                <span className="text-sm font-extrabold text-red-500 font-mono tracking-widest">CRITICAL</span>
              </div>
            </div>

            {/* BLURRED MOCK RESULTS */}
            <div className="flex flex-col gap-3">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-display font-bold">
                Leaked Repository Details (Masked)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative">
                
                {/* Absolute overlay paywall lock container */}
                <div className="absolute inset-0 z-20 backdrop-blur-[6px] bg-cyber-black/70 rounded-2xl flex flex-col items-center justify-center p-4 border border-white/5">
                  <div className="w-11 h-11 rounded-full bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center mb-3 shadow-[0_0_15px_rgba(0,245,255,0.1)]">
                    <Lock className="w-4 h-4 text-cyber-cyan" />
                  </div>
                  <h4 className="font-display font-bold text-sm tracking-wide text-white mb-1.5 uppercase">
                    Unlock Full Exposure Intelligence Report
                  </h4>
                  <p className="text-[11px] text-gray-400 text-center max-w-sm font-sans mb-4 leading-normal">
                    Secure exact breach details, raw hash classifications, IP address logs, and specific remediation recipes.
                  </p>

                  <button
                    onClick={() => activeScanId && onScanRegistered(activeScanId, inputValue)}
                    className="liquid-glass border border-cyber-cyan/40 bg-cyber-cyan/5 hover:bg-cyber-cyan/10 hover:border-cyber-cyan px-6 py-2.5 rounded-full text-white text-[11px] font-display uppercase tracking-widest flex items-center gap-2 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(0,245,255,0.15)]"
                  >
                    Authorize Intel Access
                    <ArrowRight className="w-3.5 h-3.5 text-cyber-cyan" />
                  </button>
                </div>

                {MOCK_BREACHES.map(breach => (
                  <div
                    key={breach.id}
                    className="liquid-glass rounded-xl p-4 flex flex-col gap-2 select-none"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-display font-bold text-xs text-white">
                        {breach.name}
                      </span>
                      <span className="text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20">
                        {breach.severity}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] text-gray-600 block">
                      {breach.maskedLeak}
                    </span>
                    <p className="text-[10px] text-gray-500 font-sans leading-relaxed">
                      {breach.details}
                    </p>
                  </div>
                ))}

              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
export default LiveScanner;
