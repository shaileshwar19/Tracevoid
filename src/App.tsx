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
  // Access and input tracking
  const [hasAccess, setHasAccess] = useState(false);
  const [showDashboard, setShowDashboard] = useState(false);
  const [targetInput, setTargetInput] = useState("victim@example.com");
  
  // Payment modal control
  const [paymentOpen, setPaymentOpen] = useState(false);

  // Smooth scroll anchors
  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const triggerPaymentFlow = (inputVal: string) => {
    setTargetInput(inputVal || "victim@example.com");
    setPaymentOpen(true);
  };

  const handleSelectPlan = (plan: "basic" | "deep" | "continuous") => {
    // Open payment gateway with default preset
    setTargetInput(plan === "basic" ? "Basic Diagnostics Plan" : plan === "deep" ? "Deep Intelligence Token" : "Continuous Monitoring Guard");
    setPaymentOpen(true);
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
          if (hasAccess) {
            setShowDashboard(true);
            window.scrollTo({ top: 0, behavior: "smooth" });
          } else {
            setTargetInput("Manual Vault Entrance Query");
            setPaymentOpen(true);
          }
        }}
        hasAccess={hasAccess}
      />

      {/* 3. Main Dynamic Panels */}
      {showDashboard && hasAccess ? (
        
        /* Premium Command Center Dashboard View */
        <div className="pt-24 min-h-screen">
          <Dashboard
            onClose={() => setShowDashboard(false)}
            targetInput={targetInput}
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

          {/* Interactive Radar Scanning Terminal */}
          <LiveScanner onTriggerPayment={triggerPaymentFlow} />

          {/* Core Feature Showcase */}
          <FeatureGrid />

          {/* Premium Pricing Matrices */}
          <Pricing onSelectPlan={handleSelectPlan} />

          {/* FAQ, Testimonials & Ethics Charter Footer */}
          <LegalFooter />

        </div>

      )}

      {/* 4. Stripe & Razorpay simulated clearing gateway overlay */}
      <PaymentGateway
        isOpen={paymentOpen}
        onClose={() => setPaymentOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
        targetInput={targetInput}
      />

    </div>
  );
};
export default App;
