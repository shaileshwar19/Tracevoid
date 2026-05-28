import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ParticleBackground from "./components/ParticleBackground";
import LiveScanner from "./components/LiveScanner";
import PaymentGateway from "./components/PaymentGateway";
import Dashboard from "./components/Dashboard";
import FeatureGrid from "./components/FeatureGrid";
import Pricing from "./components/Pricing";
import LegalFooter from "./components/LegalFooter";

export const App: React.FC = () => {
  // Access and backend trace tracking
  const [hasAccess, setHasAccess] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [targetInput, setTargetInput] = useState("");
  const [activeScanId, setActiveScanId] = useState<string | null>(null);
  
  // Payment modal control
  const [paymentOpen, setPaymentOpen] = useState(false);

  // Smooth scroll anchors
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Captured scan trigger from the terminal module
  const handleScanRegistered = (scanId: string, inputVal: string) => {
    setActiveScanId(scanId);
    setTargetInput(inputVal);
    setPaymentOpen(true);
  };

  const handleSelectPlan = (plan: "basic" | "deep" | "continuous") => {
    // Open scanner coordinates or payment portal directly
    setTargetInput(plan === "basic" ? "Basic Diagnostics Plan" : plan === "deep" ? "Deep Intelligence Token" : "Continuous Monitoring Guard");
    
    // Simulate direct backend scan registration for instant pricing checkouts
    fetch("/api/scan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ type: "email", query: `checkout-${plan}@tracevoid.net` })
    })
      .then(res => res.json())
      .then((data: { scanId: string }) => {
        setActiveScanId(data.scanId);
        setPaymentOpen(true);
      })
      .catch(err => {
        console.error("Pricing checkouts registration error:", err);
        setPaymentOpen(true);
      });
  };

  const handlePaymentSuccess = () => {
    setHasAccess(true);
    setShowDashboard(true);
    // Smooth scroll top to reveal dashboard nicely
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen text-white select-none">
      
      {/* 1. Interactive 3D Particle Canvas Background */}
      <ParticleBackground />

      {/* 2. Global Navigation */}
      <Navbar
        onScrollToScan={() => scrollToId("live-scan")}
        onScrollToPricing={() => scrollToId("pricing")}
        onScrollToFeatures={() => scrollToId("features")}
        onOpenDashboard={() => {
          if (hasAccess && activeScanId) {
            setShowDashboard(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            // Trigger quick scanner route
            scrollToId("live-scan");
          }
        }}
        hasAccess={hasAccess}
      />

      {/* 3. Main Dynamic Panels */}
      {showDashboard && hasAccess && activeScanId ? (
        
        /* Premium Google Stitch Command Dashboard View */
        <div className="pt-24 min-h-screen">
          <Dashboard
            onClose={() => setShowDashboard(false)}
            scanId={activeScanId}
          />
        </div>

      ) : (

        /* Futuristic Landing Page Flow */
        <div className="flex flex-col">
          
          {/* Cinematic Hero */}
          <Hero
            onScrollToScan={() => scrollToId("live-scan")}
            onScrollToSample={() => scrollToId("live-scan")}
          />

          {/* Interactive Radar Scanning Terminal with real backend events */}
          <div id="live-scan">
            <LiveScanner onScanRegistered={handleScanRegistered} />
          </div>

          {/* Core Feature Showcase */}
          <FeatureGrid />

          {/* Premium Pricing Matrices */}
          <Pricing onSelectPlan={handleSelectPlan} />

          {/* FAQ, Testimonials & Ethics Charter Footer */}
          <LegalFooter />

        </div>

      )}

      {/* 4. Stripe & Razorpay simulated clearing gateway overlay */}
      {activeScanId && (
        <PaymentGateway
          isOpen={paymentOpen}
          onClose={() => setPaymentOpen(false)}
          onPaymentSuccess={handlePaymentSuccess}
          scanId={activeScanId}
          targetInput={targetInput}
        />
      )}

    </div>
  );
};
export default App;
