import React, { useState, useEffect } from "react";
import { ShieldAlert, MapPin, CheckSquare, Terminal, AlertCircle, LayoutDashboard, Database, Map, ShieldCheck, Scale, Search, Loader2 } from "lucide-react";

interface DashboardProps {
  onClose: () => void;
  scanId: string;
}

interface Breach {
  id: string;
  name: string;
  date: string;
  severity: "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  details: string;
  affectedData: string[];
  maskedLeak: string;
  unmaskedDetail?: string;
}

interface GeolocationLeak {
  id: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  ipAddress: string;
}

interface RemediationTask {
  id: string;
  title: string;
  category: string;
  points: number;
  completed: boolean;
  action: string;
}

interface ReportData {
  scanId: string;
  type: string;
  query: string;
  score: number;
  plan: string;
  breaches: Breach[];
  geolocations: GeolocationLeak[];
  remediations: RemediationTask[];
}

type TabType = "overview" | "archives" | "geo" | "remediations" | "ethics";

export const Dashboard: React.FC<DashboardProps> = ({ onClose, scanId }) => {
  const [report, setReport] = useState<ReportData | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBreachId, setSelectedBreachId] = useState<string | null>(null);

  // Fetch report data from Express backend on mount
  useEffect(() => {
    setLoading(true);
    fetch(`/api/report/${scanId}`)
      .then(async res => {
        if (!res.ok) {
          const err = await res.json();
          throw new Error(err.message || "Failed to load unmasked intelligence data.");
        }
        return res.json();
      })
      .then((data: ReportData) => {
        setReport(data);
        if (data.breaches.length > 0) {
          setSelectedBreachId(data.breaches[0].id);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setErrorMsg(err.message);
        setLoading(false);
      });
  }, [scanId]);

  // Sync checklist modifications directly with backend API
  const handleToggleTask = (taskId: string, currentCompleted: boolean) => {
    if (!report) return;

    fetch(`/api/remediation/${scanId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ taskId, completed: !currentCompleted })
    })
      .then(res => {
        if (!res.ok) throw new Error("Could not sync task status.");
        return res.json();
      })
      .then((data: { score: number; remediations: RemediationTask[] }) => {
        setReport(prev => {
          if (!prev) return null;
          return {
            ...prev,
            score: data.score,
            remediations: data.remediations
          };
        });
      })
      .catch(err => console.error("Remediation synchronization failure:", err));
  };

  // Helper to determine severity color
  const getScoreColor = (score: number) => {
    if (score > 70) return "text-red-500 stroke-red-500";
    if (score > 40) return "text-yellow-500 stroke-yellow-500";
    return "text-cyber-cyan stroke-cyber-cyan";
  };

  if (loading) {
    return (
      <div className="w-full min-h-[60vh] flex flex-col items-center justify-center p-8 text-center gap-4 z-10">
        <Loader2 className="w-10 h-10 text-cyber-cyan animate-spin" />
        <p className="font-mono text-xs text-cyber-cyan animate-pulse uppercase tracking-widest">
          Establishing SSL routing to unmasked vault container...
        </p>
      </div>
    );
  }

  if (errorMsg || !report) {
    return (
      <div className="w-full max-w-xl mx-auto p-6 rounded-2xl bg-red-950/20 border border-red-500/30 text-center flex flex-col items-center gap-4 z-10">
        <ShieldAlert className="w-12 h-12 text-red-500 animate-pulse" />
        <h3 className="font-display font-bold text-lg text-white">ACCESS BLOCKED</h3>
        <p className="text-xs text-gray-400 font-sans leading-relaxed">
          {errorMsg || "Credentials validation failed. Token key does not have unmask permissions."}
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2 rounded-full border border-white/10 hover:border-white/20 text-xs font-display text-white"
        >
          Return to Console
        </button>
      </div>
    );
  }

  // Filtered breaches for searchable archives
  const filteredBreaches = report.breaches.filter(b =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.details.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 z-10 flex flex-col lg:flex-row gap-6 animate-fade-in relative min-h-[80vh]">
      
      {/* 1. STITCH LEFT-SIDEBAR NAVIGATION */}
      <aside className="lg:w-64 shrink-0 flex flex-col gap-4">
        
        {/* Vault metadata label */}
        <div className="liquid-glass rounded-2xl p-4 flex flex-col gap-2 border-cyber-cyan/15">
          <span className="font-display text-[9px] tracking-[0.3em] text-cyber-cyan uppercase font-bold flex items-center gap-1.5 bg-cyber-cyan/5 px-2 py-0.5 border border-cyber-cyan/20 rounded self-start">
            <Terminal className="w-3 h-3" /> INTEL VAULT CLEARANCE
          </span>
          <span className="font-mono text-[10px] text-gray-400 block truncate">
            ID: {report.scanId}
          </span>
          <span className="text-[10px] text-gray-400 font-sans block truncate">
            Target: <span className="font-mono font-bold text-white">{report.query}</span>
          </span>
        </div>

        {/* Sidebar Menu Items */}
        <div className="liquid-glass rounded-2xl p-2.5 flex flex-row lg:flex-col gap-1 border-white/5 overflow-x-auto lg:overflow-x-visible">
          
          <button
            onClick={() => setActiveTab("overview")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider shrink-0 transition-all duration-300 w-full text-left ${
              activeTab === "overview"
                ? "bg-white/10 text-cyber-cyan border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Overview
          </button>

          <button
            onClick={() => setActiveTab("archives")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider shrink-0 transition-all duration-300 w-full text-left ${
              activeTab === "archives"
                ? "bg-white/10 text-cyber-cyan border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Database className="w-4 h-4" />
            Breach Archives
          </button>

          <button
            onClick={() => setActiveTab("geo")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider shrink-0 transition-all duration-300 w-full text-left ${
              activeTab === "geo"
                ? "bg-white/10 text-cyber-cyan border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Map className="w-4 h-4" />
            Geographic Tracker
          </button>

          <button
            onClick={() => setActiveTab("remediations")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider shrink-0 transition-all duration-300 w-full text-left ${
              activeTab === "remediations"
                ? "bg-white/10 text-cyber-cyan border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Remediation Desk
          </button>

          <button
            onClick={() => setActiveTab("ethics")}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-display font-bold text-xs uppercase tracking-wider shrink-0 transition-all duration-300 w-full text-left ${
              activeTab === "ethics"
                ? "bg-white/10 text-cyber-cyan border border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]"
                : "text-gray-400 hover:text-white"
            }`}
          >
            <Scale className="w-4 h-4" />
            Ethics Charter
          </button>

        </div>

        {/* Exit Button */}
        <button
          onClick={onClose}
          className="mt-auto hidden lg:flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest font-display text-gray-500 hover:text-white p-3.5 rounded-xl border border-white/5 hover:bg-white/5 transition-all duration-300"
        >
          Return to Main Console
        </button>

      </aside>

      {/* 2. DYNAMIC WORKSPACE PANEL */}
      <main className="flex-1 min-w-0">
        
        {/* --- VIEW: THREAT OVERVIEW --- */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Severity Circle gauge (Span 5) */}
            <div className="md:col-span-5 liquid-glass rounded-3xl p-6 flex flex-col items-center justify-center text-center">
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-gray-400 mb-6 flex items-center gap-1.5">
                <AlertCircle className="w-4 h-4 text-cyber-cyan" /> Exposure Rating
              </h3>

              <div className="relative w-40 h-40 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="80" cy="80" r="68" className="stroke-white/5" strokeWidth="9" fill="transparent" />
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    className={`transition-all duration-500 ease-out ${getScoreColor(report.score)}`}
                    strokeWidth="9"
                    strokeDasharray={2 * Math.PI * 68}
                    strokeDashoffset={2 * Math.PI * 68 * (1 - report.score / 100)}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="font-display text-4xl font-extrabold text-white tracking-tighter">
                    {report.score}
                  </span>
                  <span className="text-[8px] text-gray-500 uppercase tracking-widest font-mono">
                    /100 quotients
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/5 w-full flex items-center justify-between text-left mt-2">
                <div>
                  <span className="text-[8px] text-gray-500 uppercase font-display block">Threat Level</span>
                  <span className={`text-xs font-bold font-display uppercase tracking-widest ${
                    report.score > 70 ? "text-red-500 animate-pulse" : report.score > 40 ? "text-yellow-500" : "text-cyber-cyan"
                  }`}>
                    {report.score > 70 ? "CRITICAL RISK" : report.score > 40 ? "MODERATE BREACH" : "SECURED COMPLIANT"}
                  </span>
                </div>
                <ShieldAlert className={`w-5 h-5 ${
                  report.score > 70 ? "text-red-500 animate-pulse" : report.score > 40 ? "text-yellow-500" : "text-cyber-cyan"
                }`} />
              </div>
            </div>

            {/* Overview Quick Stats (Span 7) */}
            <div className="md:col-span-7 flex flex-col gap-6">
              
              {/* Telemetry metadata log container */}
              <div className="liquid-glass rounded-3xl p-6 border-cyber-cyan/10">
                <h3 className="font-display font-extrabold text-sm text-white tracking-wide mb-4">
                  Active Exposure Summary
                </h3>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <span className="text-[8px] text-gray-500 uppercase font-display block">Identified Intrusion Leads</span>
                    <span className="text-2xl font-display font-extrabold text-white block mt-1">4 platform links</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                    <span className="text-[8px] text-gray-500 uppercase font-display block">remit checklists sync</span>
                    <span className="text-2xl font-display font-extrabold text-cyber-cyan block mt-1">
                      {report.remediations.filter(r => r.completed).length} / {report.remediations.length}
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-4 rounded-2xl bg-red-950/15 border border-red-500/20 text-xs text-red-400 font-sans leading-relaxed">
                  <strong>WARNING:</strong> Credential databases match the query keys in multiple paste folders. Session rotation keys should be checked immediately in the Remediation Desk.
                </div>
              </div>

              {/* Minimal logs terminal preview */}
              <div className="liquid-glass rounded-3xl p-5 font-mono text-[9px] text-gray-500 h-32 overflow-hidden relative">
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-cyber-black to-transparent pointer-events-none" />
                <span className="text-cyber-cyan block mb-1">=== SECURITY CORE STAGED STATUS ===</span>
                <div>[INFO] Target route initialized: {report.query}</div>
                <div>[OK] Core database parsed (4 matching vectors verified)</div>
                <div>[WARN] Found direct bcrypt traces inside Canva collection</div>
                <div>[ALERT] Server logs decrypted on node ip: 193.109.82.14</div>
              </div>

            </div>

          </div>
        )}

        {/* --- VIEW: SEARCHABLE BREACH ARCHIVES --- */}
        {activeTab === "archives" && (
          <div className="flex flex-col gap-6">
            
            {/* Search and Table Grid Container */}
            <div className="liquid-glass rounded-3xl p-6 border-white/5 flex flex-col gap-4">
              
              <div className="flex items-center gap-3 justify-between border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-display font-extrabold text-base text-white">
                    Compromised Database Archives
                  </h3>
                  <p className="text-[10px] text-gray-500 font-sans mt-0.5">
                    Live decrypted values retrieved dynamically from the threat Node database.
                  </p>
                </div>

                {/* Search Box */}
                <div className="relative w-48 sm:w-64">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search database platforms..."
                    className="w-full bg-cyber-black/40 border border-white/10 focus:border-cyber-cyan/50 rounded-xl px-4 py-2 text-xs text-white placeholder-gray-600 focus:outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-600 absolute right-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Data Table */}
              <div className="overflow-x-auto w-full">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-[9px] uppercase tracking-widest text-gray-500 font-display">
                      <th className="py-3 px-2">Platform Name</th>
                      <th className="py-3 px-2">Incident Date</th>
                      <th className="py-3 px-2">Severity</th>
                      <th className="py-3 px-2">System Records (Decrypted)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-sans text-xs text-gray-400">
                    {filteredBreaches.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-gray-600 font-display">
                          No matching compromised data nodes located.
                        </td>
                      </tr>
                    ) : (
                      filteredBreaches.map(b => (
                        <tr
                          key={b.id}
                          onClick={() => setSelectedBreachId(b.id)}
                          className={`cursor-pointer hover:bg-white/[0.01] transition-all ${
                            selectedBreachId === b.id ? "bg-cyber-cyan/5 text-white" : ""
                          }`}
                        >
                          <td className="py-3.5 px-2 font-display font-bold text-white">{b.name}</td>
                          <td className="py-3.5 px-2 text-[10px] font-mono">{b.date}</td>
                          <td className="py-3.5 px-2">
                            <span className={`text-[8px] font-mono font-bold tracking-widest px-2 py-0.5 rounded ${
                              b.severity === "CRITICAL"
                                ? "bg-red-500/10 text-red-500 border border-red-500/20"
                                : b.severity === "HIGH"
                                ? "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20"
                                : "bg-blue-500/10 text-blue-500 border border-blue-500/20"
                            }`}>
                              {b.severity}
                            </span>
                          </td>
                          <td className="py-3.5 px-2 font-mono text-[10px] text-cyber-cyan">
                            {b.unmaskedDetail || b.maskedLeak}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

            </div>

            {/* Detailed breach inspector card for selected row */}
            {selectedBreachId && (
              <div className="liquid-glass rounded-3xl p-6 border-cyber-cyan/15 bg-cyber-cyan/[0.01] flex flex-col gap-3 animate-fade-in">
                {(() => {
                  const b = report.breaches.find(x => x.id === selectedBreachId);
                  if (!b) return null;
                  return (
                    <>
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-display font-extrabold text-sm text-white">{b.name}</h4>
                          <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">Index Log: {b.id}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-mono">{b.date}</span>
                      </div>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed">{b.details}</p>
                      
                      <div className="flex flex-col gap-2 mt-2">
                        <span className="text-[8px] text-gray-500 uppercase tracking-widest font-display font-bold">Compromised Credentials Mapped:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {b.affectedData.map((data, idx) => (
                            <span key={idx} className="text-[9px] font-mono bg-white/5 border border-white/5 px-2.5 py-1 rounded-lg text-cyber-cyan">
                              {data}
                            </span>
                          ))}
                        </div>
                      </div>
                    </>
                  );
                })()}
              </div>
            )}

          </div>
        )}

        {/* --- VIEW: GEOGRAPHIC MAP TRACKER --- */}
        {activeTab === "geo" && (
          <div className="liquid-glass rounded-3xl p-6 border-white/5 flex flex-col gap-4">
            <div>
              <h3 className="font-display font-extrabold text-base text-white">
                Decrypted Geopolitical Coordinates
              </h3>
              <p className="text-[10px] text-gray-500 font-sans mt-0.5">
                Physical nodes mapped dynamically based on exfiltrated metadata records.
              </p>
            </div>

            <div className="w-full bg-cyber-black/40 border border-white/5 rounded-2xl h-80 relative overflow-hidden flex items-center justify-center">
              
              <svg viewBox="0 0 1000 500" className="w-full h-full opacity-15 stroke-white/10 stroke-[0.8] fill-none">
                <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.03)" strokeDasharray="5,5" />
                <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.03)" strokeDasharray="5,5" />

                {/* Simplified Continents outline map */}
                <path d="M 150 150 L 300 120 L 350 250 L 250 350 L 220 350 Z" />
                <path d="M 280 340 L 330 380 L 350 480 L 300 480 Z" />
                <path d="M 450 280 L 530 250 L 580 350 L 520 450 L 480 380 Z" />
                <path d="M 450 150 L 550 120 L 580 220 L 480 240 Z" />
                <path d="M 580 140 L 800 100 L 850 320 L 700 380 Z" />
                <path d="M 750 380 L 850 380 L 820 450 L 780 430 Z" />
              </svg>

              {report.geolocations.map(geo => {
                const x = ((geo.lng + 180) / 360) * 1000;
                const y = ((90 - geo.lat) / 180) * 500;

                return (
                  <div
                    key={geo.id}
                    className="absolute flex items-center justify-center group"
                    style={{ left: `${x / 10}%`, top: `${y / 5}%` }}
                  >
                    <span className="absolute w-6 h-6 rounded-full bg-cyber-cyan/15 animate-ping pointer-events-none" />
                    <span className="absolute w-2.5 h-2.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00F5FF] pointer-events-none" />
                    
                    <div className="absolute bottom-4 bg-cyber-black/95 border border-cyber-cyan/30 rounded-xl px-2.5 py-1.5 text-[9px] font-mono text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto z-10">
                      <strong>{geo.city}, {geo.country}</strong><br />
                      Node IP: {geo.ipAddress}
                    </div>
                  </div>
                );
              })}

            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {report.geolocations.map(geo => (
                <div key={geo.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-cyber-cyan">
                    <MapPin className="w-3.5 h-3.5 animate-pulse" />
                    <span className="font-display font-semibold text-[10px] text-white">
                      {geo.city}, {geo.country}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-gray-500">
                    Host: {geo.ipAddress}
                  </span>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* --- VIEW: REMEDIATION DESK --- */}
        {activeTab === "remediations" && (
          <div className="liquid-glass rounded-3xl p-6 border-white/5 flex flex-col gap-6">
            <div>
              <h3 className="font-display font-extrabold text-base text-white">
                Mitigation & Remediation Action Plan
              </h3>
              <p className="text-[10px] text-gray-500 font-sans mt-0.5">
                Check off items to instantly rotate server keys, clear local cookie archives, and mitigate your digital threat quotients.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {report.remediations.map(task => (
                <div
                  key={task.id}
                  onClick={() => handleToggleTask(task.id, task.completed)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-300 flex items-start gap-4 select-none ${
                    task.completed
                      ? "bg-cyber-cyan/5 border-cyber-cyan/30 text-cyber-cyan"
                      : "bg-white/5 border-white/5 text-white hover:border-white/10"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    <CheckSquare className={`w-4 h-4 ${task.completed ? "text-cyber-cyan fill-cyber-cyan/15" : "text-gray-500"}`} />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <span className={`text-xs font-display font-extrabold tracking-wide ${task.completed ? "line-through text-cyber-cyan/70" : "text-white"}`}>
                        {task.title}
                      </span>
                      <span className="text-[8px] font-mono tracking-widest shrink-0 bg-white/5 px-2 py-0.5 rounded font-bold">
                        -{task.points} COEF PTS
                      </span>
                    </div>
                    <p className={`text-[10px] font-sans mt-1.5 leading-relaxed ${task.completed ? "text-cyber-cyan/50" : "text-gray-500"}`}>
                      {task.action}
                    </p>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* --- VIEW: ETHICS & DATA SAFETY CHARTER --- */}
        {activeTab === "ethics" && (
          <div className="liquid-glass rounded-3xl p-6 md:p-8 border-cyber-cyan/20 bg-cyber-cyan/5 flex flex-col gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center">
              <Scale className="w-6 h-6 text-cyber-cyan" />
            </div>

            <h3 className="font-display font-extrabold text-base text-white tracking-wide uppercase">
              TRACEVOID Data Safety and White-Hat Ethics Charter
            </h3>
            
            <p className="text-xs text-gray-400 font-sans leading-relaxed">
              We operate exclusively under defense-grade intelligence and compliance-safe indicators to promote personal cybersecurity hygiene. TRACEVOID never collects, caches, trades, or distributes unencrypted passwords or direct credential arrays. All databases queried undergo SHA-256 secure masking on local user clients before indexing metadata tags. We do not support illegal data dumping, scraping, or brute-force threat vectors.
            </p>

            <div className="border-t border-white/10 pt-4 mt-2 flex flex-col gap-2">
              <span className="text-[8px] text-gray-500 uppercase tracking-widest font-mono">Safeguards Compliance Check:</span>
              <ul className="flex flex-col gap-1.5 text-[10px] text-gray-400 font-sans">
                <li>✓ Local SHA-256 Hashed Queries</li>
                <li>✓ compliance-safe mask indicators</li>
                <li>✓ Zero persistent credential dumping</li>
                <li>✓ White-hat responsible disclosure aligned</li>
              </ul>
            </div>
          </div>
        )}

      </main>

    </div>
  );
};
export default Dashboard;
