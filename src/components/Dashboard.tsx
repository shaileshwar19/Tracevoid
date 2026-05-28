import React, { useState } from "react";
import { ShieldAlert, MapPin, Calendar, CheckSquare, Terminal, LogOut, AlertCircle } from "lucide-react";
import { MOCK_BREACHES, MOCK_GEOLOCATIONS, INITIAL_REMEDIATIONS } from "../data/mockData";
import type { RemediationTask } from "../data/mockData";

interface DashboardProps {
  onClose: () => void;
  targetInput: string;
}

export const Dashboard: React.FC<DashboardProps> = ({ onClose, targetInput }) => {
  const [tasks, setTasks] = useState<RemediationTask[]>(INITIAL_REMEDIATIONS);
  const [selectedBreach, setSelectedBreach] = useState<string>(MOCK_BREACHES[0].id);

  // Compute live exposure score based on checklist tasks
  // Base score is 87/100 (HIGH). Each completed remediation task reduces the score by its 'points'.
  const completedPoints = tasks.reduce((sum, task) => sum + (task.completed ? task.points : 0), 0);
  const currentScore = Math.max(10, 87 - completedPoints);

  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Helper to determine severity color
  const getScoreColor = (score: number) => {
    if (score > 70) return "text-red-500 stroke-red-500";
    if (score > 40) return "text-yellow-500 stroke-yellow-500";
    return "text-cyber-cyan stroke-cyber-cyan";
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8 z-10 flex flex-col gap-6 animate-fade-in">
      
      {/* Dashboard Top Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="font-display text-[9px] tracking-[0.3em] text-cyber-cyan uppercase font-bold flex items-center gap-1.5 mb-1 bg-cyber-cyan/5 px-2 py-0.5 border border-cyber-cyan/20 rounded self-start">
            <Terminal className="w-3 h-3" /> INTEL VAULT CLEARANCE LEVEL 4
          </span>
          <h1 className="font-display font-extrabold text-2xl md:text-3xl text-white tracking-wide">
            Command Center: Footprint Intelligence
          </h1>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Threat diagnostics for active vector: <span className="font-mono text-cyber-cyan font-bold">{targetInput}</span>
          </p>
        </div>

        <button
          onClick={onClose}
          className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-display text-gray-400 hover:text-white px-4 py-2 rounded-full border border-white/5 bg-white/5 transition-all duration-300"
        >
          <LogOut className="w-3.5 h-3.5" /> Return to Terminal
        </button>
      </div>

      {/* Grid: 3 Columns on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Score Ring and Remediation Checklist (Span 4) */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Exposure Score Circular Ring Card */}
          <div className="liquid-glass rounded-2xl p-6 flex flex-col items-center justify-center text-center">
            <h3 className="font-display font-bold text-xs uppercase tracking-wider text-gray-400 mb-6 flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-cyber-cyan" /> Exposure Score
            </h3>

            {/* SVG Circle Gauge */}
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                {/* Background Ring */}
                <circle
                  cx="80"
                  cy="80"
                  r="68"
                  className="stroke-white/5"
                  strokeWidth="10"
                  fill="transparent"
                />
                {/* Active Ring */}
                <circle
                  cx="80"
                  cy="80"
                  r="68"
                  className={`transition-all duration-500 ease-out ${getScoreColor(currentScore)}`}
                  strokeWidth="10"
                  strokeDasharray={2 * Math.PI * 68}
                  strokeDashoffset={2 * Math.PI * 68 * (1 - currentScore / 100)}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center">
                <span className="font-display text-4xl font-extrabold text-white tracking-tighter">
                  {currentScore}
                </span>
                <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">
                  / 100 severity
                </span>
              </div>
            </div>

            <div className="mt-6 p-3 rounded-xl bg-white/5 border border-white/5 w-full flex items-center justify-between text-left">
              <div>
                <span className="text-[9px] text-gray-500 uppercase font-display block">System Status</span>
                <span className={`text-xs font-bold font-display uppercase tracking-widest ${
                  currentScore > 70 ? "text-red-500" : currentScore > 40 ? "text-yellow-500" : "text-cyber-cyan"
                }`}>
                  {currentScore > 70 ? "HIGH CRITICAL RISK" : currentScore > 40 ? "MODERATE THREAT" : "CONTAINED SECURE"}
                </span>
              </div>
              <ShieldAlert className={`w-5 h-5 ${
                currentScore > 70 ? "text-red-500 animate-pulse" : currentScore > 40 ? "text-yellow-500" : "text-cyber-cyan"
              }`} />
            </div>
          </div>

          {/* Exposure Remediation Checklist */}
          <div className="liquid-glass rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                Risk Remediation Tracker
              </h3>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">
                Check off guidelines to instantly mitigate your exposure level.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {tasks.map(task => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all duration-300 flex items-start gap-3 select-none ${
                    task.completed
                      ? "bg-cyber-cyan/5 border-cyber-cyan/30 text-cyber-cyan"
                      : "bg-white/5 border-white/5 text-white hover:border-white/10"
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    <CheckSquare className={`w-4 h-4 ${task.completed ? "text-cyber-cyan fill-cyber-cyan/15" : "text-gray-500"}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-display font-semibold ${task.completed ? "line-through text-cyber-cyan/70" : "text-white"}`}>
                        {task.title}
                      </span>
                      <span className="text-[8px] font-mono tracking-widest shrink-0 bg-white/5 px-1.5 py-0.5 rounded">
                        -{task.points} PTS
                      </span>
                    </div>
                    <p className={`text-[10px] font-sans mt-1 leading-normal ${task.completed ? "text-cyber-cyan/50" : "text-gray-500"}`}>
                      {task.action}
                    </p>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* MIDDLE COLUMN: Geographic SVG Leak Map (Span 8) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Geographic Threat Map */}
          <div className="liquid-glass rounded-2xl p-6 flex flex-col gap-4">
            <div>
              <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                Geographic Breach Vectors Mapped
              </h3>
              <p className="text-[10px] text-gray-400 font-sans mt-0.5">
                Observed origin coordinates for intelligence matching hashes.
              </p>
            </div>

            {/* Stylized Vector SVG World Map with flashing pins */}
            <div className="w-full bg-cyber-black/40 border border-white/5 rounded-xl h-60 relative overflow-hidden flex items-center justify-center">
              
              {/* Minimal SVG path for simplified continent map outlines to keep it ultra-lightweight and stunning */}
              <svg
                viewBox="0 0 1000 500"
                className="w-full h-full opacity-20 stroke-white/10 stroke-1 fill-none"
              >
                {/* Horizontal & Vertical Cyber Coordinates Grids */}
                <line x1="0" y1="250" x2="1000" y2="250" stroke="rgba(255,255,255,0.05)" strokeDasharray="5,5" />
                <line x1="500" y1="0" x2="500" y2="500" stroke="rgba(255,255,255,0.05)" strokeDasharray="5,5" />

                {/* Simplified Vector Continents outlines */}
                {/* North America */}
                <path d="M 150 150 L 300 120 L 350 250 L 250 350 L 220 350 Z" />
                {/* South America */}
                <path d="M 280 340 L 330 380 L 350 480 L 300 480 Z" />
                {/* Africa */}
                <path d="M 450 280 L 530 250 L 580 350 L 520 450 L 480 380 Z" />
                {/* Europe */}
                <path d="M 450 150 L 550 120 L 580 220 L 480 240 Z" />
                {/* Asia */}
                <path d="M 580 140 L 800 100 L 850 320 L 700 380 Z" />
                {/* Australia */}
                <path d="M 750 380 L 850 380 L 820 450 L 780 430 Z" />
              </svg>

              {/* Glowing Pulsing Coordinates Dots */}
              {MOCK_GEOLOCATIONS.map(geo => {
                // Map Lat/Lng roughly to SVG coordinate box (1000x500)
                // standard lat -90 to +90, lng -180 to +180
                const x = ((geo.lng + 180) / 360) * 1000;
                const y = ((90 - geo.lat) / 180) * 500;

                return (
                  <div
                    key={geo.id}
                    className="absolute flex items-center justify-center"
                    style={{ left: `${x / 10}%`, top: `${y / 5}%` }}
                  >
                    <span className="absolute w-5 h-5 rounded-full bg-cyber-cyan/20 animate-ping pointer-events-none" />
                    <span className="absolute w-2.5 h-2.5 rounded-full bg-cyber-cyan shadow-[0_0_8px_#00F5FF] pointer-events-none" />
                    
                    {/* Hover coordinates label */}
                    <div className="absolute bottom-4 bg-cyber-black/90 border border-cyber-cyan/30 rounded px-2 py-1 text-[8px] font-mono text-white whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-auto z-10">
                      {geo.city} ({geo.ipAddress})
                    </div>
                  </div>
                );
              })}

            </div>

            {/* List of active locations */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {MOCK_GEOLOCATIONS.map(geo => (
                <div key={geo.id} className="p-3 rounded-xl bg-white/5 border border-white/5 flex flex-col gap-1">
                  <div className="flex items-center gap-1 text-cyber-cyan">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="font-display font-semibold text-[10px] text-white">
                      {geo.city}, {geo.country}
                    </span>
                  </div>
                  <span className="font-mono text-[9px] text-gray-500 block">
                    Node IP: {geo.ipAddress}
                  </span>
                </div>
              ))}
            </div>

          </div>

          {/* Breach Breakdown timeline and detailed logs side-by-side */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Timeline Breakdown (Span 7) */}
            <div className="md:col-span-7 liquid-glass rounded-2xl p-6 flex flex-col gap-4">
              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                  Historical Intrusion Log Timeline
                </h3>
                <p className="text-[10px] text-gray-400 font-sans mt-0.5">
                  Timeline correlation mapped chronologically.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {MOCK_BREACHES.map(breach => (
                  <div
                    key={breach.id}
                    onClick={() => setSelectedBreach(breach.id)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all duration-300 flex flex-col gap-2 ${
                      selectedBreach === breach.id
                        ? "bg-cyber-cyan/5 border-cyber-cyan/30"
                        : "bg-white/5 border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-cyber-cyan/80" />
                        <span className="text-xs font-display font-bold text-white">
                          {breach.name}
                        </span>
                      </div>
                      <span className="text-[8px] font-mono text-gray-400">{breach.date}</span>
                    </div>
                    
                    {selectedBreach === breach.id && (
                      <div className="mt-1 border-t border-white/5 pt-2 flex flex-col gap-1.5">
                        <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                          {breach.details}
                        </p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {breach.affectedData.map((data, idx) => (
                            <span key={idx} className="text-[8px] font-mono bg-white/5 px-2 py-0.5 rounded text-cyber-cyan/80">
                              {data}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Darknetpaste raw feeds (Span 5) */}
            <div className="md:col-span-5 liquid-glass rounded-2xl p-6 flex flex-col gap-4">
              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                  Active Threat Stream logs
                </h3>
                <p className="text-[10px] text-gray-400 font-sans mt-0.5">
                  Live diagnostics correlation streams.
                </p>
              </div>

              <div className="bg-cyber-black/60 rounded-xl p-4 border border-white/5 h-[18rem] overflow-y-auto font-mono text-[9px] leading-relaxed text-gray-400 flex flex-col gap-2 relative">
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-cyber-black to-transparent pointer-events-none" />
                <div className="text-cyber-cyan animate-pulse font-bold">[ONLINE SCAN]</div>
                <div>[00:48] CHECK PORT 443 INTERSECTION...</div>
                <div className="text-yellow-500">[02:11] SSL VERIFICATION SKIPPED...</div>
                <div>[03:41] ROTATING PROXY ROUTERS...</div>
                <div>[04:22] SYNC INDEXES COMPLETE.</div>
                <div>[05:19] POLLING DUMP RELAYS...</div>
                <div className="text-red-500">[08:31] SEVERE THREAT MATCH DETECTED.</div>
                <div>[09:02] CONVERTING HASH INDEXES...</div>
                <div>[10:48] CLEANING CREDENTIAL METADATA...</div>
                <div className="text-cyber-cyan font-bold">[12:00] PIPELINE ACTIVE (98% IDLE)</div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
export default Dashboard;
