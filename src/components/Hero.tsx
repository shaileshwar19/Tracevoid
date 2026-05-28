import React, { useState, useEffect } from "react";
import { Shield, ArrowRight, Play, Terminal, Database, Server } from "lucide-react";

interface HeroProps {
  onScrollToScan: () => void;
  onScrollToSample: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onScrollToScan, onScrollToSample }) => {
  // Telemetry live counting states
  const [records, setRecords] = useState(14829381042);
  const [breaches, setBreaches] = useState(8390);
  const [scans, setScans] = useState(2491024);

  useEffect(() => {
    // Initial fetch from backend stats API
    fetch("/api/stats")
      .then(res => {
        if (!res.ok) throw new Error("Could not sync counters.");
        return res.json();
      })
      .then((data: { records: number; breaches: number; scans: number }) => {
        setRecords(data.records);
        setBreaches(data.breaches);
        setScans(data.scans);
      })
      .catch(err => console.error("Telemetry statistics synch error:", err));

    // Tick up the records slightly every second to simulate a live database stream
    const interval = setInterval(() => {
      setRecords(prev => prev + Math.floor(Math.random() * 7) + 1);
      if (Math.random() > 0.7) {
        setScans(prev => prev + 1);
      }
      if (Math.random() > 0.95) {
        setBreaches(prev => prev + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-16 overflow-hidden">
      
      {/* Background glowing rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-cyber-cyan/5 pointer-events-none scale-75 md:scale-100 animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-cyber-violet/5 pointer-events-none scale-75 md:scale-100" />

      {/* Cyber threat warning badge */}
      <div className="mb-6 z-10 flex items-center gap-2 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/5 px-4 py-1.5 shadow-[0_0_15px_rgba(0,245,255,0.05)] animate-bounce-slow">
        <Shield className="w-3.5 h-3.5 text-cyber-cyan animate-pulse" />
        <span className="font-display tracking-[0.2em] text-[10px] uppercase text-cyber-cyan font-bold">
          Threat Intelligence Node Active
        </span>
      </div>

      {/* Hero Headline: Huge cinematic typography mixing serif italic and sans-serif */}
      <div className="z-10 max-w-4xl text-center mb-8">
        <h1 className="font-display text-4xl sm:text-6xl md:text-8xl font-extrabold tracking-tight text-white leading-[1.05]">
          Your Digital Footprint <br />
          <span className="font-serif italic font-normal text-cyber-cyan hover:text-cyber-blue transition-colors duration-500">
            Is Larger Than
          </span>{" "}
          You Think.
        </h1>
        <p className="mt-8 font-sans text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Scan billions of exposure records and discover whether your identity, passwords, emails, usernames, or personal data have appeared in known breaches.
        </p>
      </div>

      {/* Dynamic CTAs */}
      <div className="z-10 flex flex-col sm:flex-row gap-4 mb-20 w-full sm:w-auto px-4">
        <button
          onClick={onScrollToScan}
          className="liquid-glass border border-cyber-cyan/40 bg-cyber-cyan/5 text-white font-display font-semibold tracking-wider text-xs uppercase px-8 py-4 rounded-full flex items-center justify-center gap-2.5 hover:scale-105 hover:bg-cyber-cyan/10 hover:border-cyber-cyan active:scale-95 transition-all duration-300 group shadow-[0_0_30px_rgba(0,245,255,0.15)]"
        >
          <Terminal className="w-4 h-4 text-cyber-cyan" />
          Run Deep Scan
          <ArrowRight className="w-4 h-4 text-cyber-cyan group-hover:translate-x-1.5 transition-transform" />
        </button>

        <button
          onClick={onScrollToSample}
          className="liquid-glass text-gray-300 font-display font-semibold tracking-wider text-xs uppercase px-8 py-4 rounded-full flex items-center justify-center gap-2.5 hover:scale-105 hover:text-white active:scale-95 transition-all duration-300"
        >
          <Play className="w-3.5 h-3.5 fill-gray-400 text-transparent" />
          View Sample Report
        </button>
      </div>

      {/* Telemetry live counters */}
      <div className="z-10 w-[92%] max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Counter 1: Records */}
        <div className="liquid-glass rounded-2xl p-6 flex flex-col items-center md:items-start gap-2 group hover:border-cyber-cyan/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-cyber-cyan">
            <Database className="w-4 h-4" />
            <span className="font-display tracking-widest text-[9px] uppercase font-semibold text-cyber-cyan/80">
              Telemetry Records Indexed
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-white">
            {records.toLocaleString()}
          </span>
          <span className="text-[10px] text-gray-500 font-display uppercase tracking-widest">
            +184 records/sec
          </span>
        </div>

        {/* Counter 2: Breaches */}
        <div className="liquid-glass rounded-2xl p-6 flex flex-col items-center md:items-start gap-2 group hover:border-cyber-violet/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-cyber-violet">
            <Server className="w-4 h-4" />
            <span className="font-display tracking-widest text-[9px] uppercase font-semibold text-cyber-violet/80">
              Intelligence Sources Catalogued
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-white">
            {breaches.toLocaleString()}
          </span>
          <span className="text-[10px] text-gray-500 font-display uppercase tracking-widest text-emerald-500/80">
            Realtime Feeds Monitored
          </span>
        </div>

        {/* Counter 3: Scans */}
        <div className="liquid-glass rounded-2xl p-6 flex flex-col items-center md:items-start gap-2 group hover:border-cyber-blue/30 transition-all duration-300">
          <div className="flex items-center gap-2 text-cyber-blue">
            <Shield className="w-4 h-4" />
            <span className="font-display tracking-widest text-[9px] uppercase font-semibold text-cyber-blue/80">
              Security Diagnoses Run
            </span>
          </div>
          <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-wider text-white">
            {scans.toLocaleString()}
          </span>
          <span className="text-[10px] text-gray-500 font-display uppercase tracking-widest">
            Enforcing Data Ethics
          </span>
        </div>

      </div>

    </section>
  );
};
export default Hero;
