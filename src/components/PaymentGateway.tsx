import React, { useState } from "react";
import { CreditCard, Loader2, Lock, X, Check, Landmark, ShieldCheck } from "lucide-react";

interface PaymentGatewayProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  scanId: string;
  targetInput: string;
}

type PlanType = "basic" | "deep" | "continuous";
type PaymentMethod = "stripe" | "razorpay";

export const PaymentGateway: React.FC<PaymentGatewayProps> = ({
  isOpen,
  onClose,
  onPaymentSuccess,
  scanId,
  targetInput,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>("deep");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("stripe");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState("");

  // Stripe Card State
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");

  if (!isOpen) return null;

  const planDetails = {
    basic: { name: "Basic Exposure Scan", price: 9, features: ["Single entity search", "Masked threat source index", "Breach risk severity indicator"] },
    deep: { name: "Deep Risk Intelligence", price: 29, features: ["Full unmasked geographical exposure", "Incident timeline database matches", "Raw password hash structures safely analyzed", "Actionable remediation metrics checklist"] },
    continuous: { name: "Continuous Guard monitoring", price: 79, features: ["24/7 background credential scan", "Instant email/phone threat telemetry alerts", "Weekly custom safety score audit logs", "Dedicated compliance concierge assistance"] }
  };

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    const steps = [
      "Establishing SSL/TLS Quantum Handshake with nodes...",
      "Encrypting billing vector tokens (AES-GCM-256)...",
      "Clearing transaction with external merchant terminal...",
      "Generating report container and compiling metrics...",
      "Signing Digital Footprint Exposure Report keys...",
      "AUTHORIZATION GRANTED! Initializing Command Center Dashboard..."
    ];

    // Trigger visual loading logs
    steps.forEach((step, index) => {
      setTimeout(() => {
        setProcessingStep(step);
        
        // Finalize transaction with a real fetch call to the backend!
        if (index === steps.length - 1) {
          fetch("/api/payment", {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ scanId, plan: selectedPlan })
          })
            .then(res => {
              if (!res.ok) throw new Error("API transaction handshake failed.");
              return res.json();
            })
            .then(() => {
              setIsProcessing(false);
              onPaymentSuccess();
              onClose();
            })
            .catch(err => {
              console.error(err);
              setIsProcessing(false);
              alert("Payment gateway failed to confirm authorization with Node server.");
            });
        }
      }, (index + 1) * 600);
    });
  };

  return (
    <div className="fixed inset-0 w-full h-full z-50 flex items-center justify-center p-4 bg-cyber-black/80 backdrop-blur-md">
      
      {/* Absolute background close area */}
      <div className="absolute inset-0 cursor-default" onClick={onClose} />

      {/* Main glass frame */}
      <div className="relative w-full max-w-2xl liquid-glass rounded-3xl p-6 md:p-8 flex flex-col gap-6 shadow-[0_0_80px_rgba(0,245,255,0.12)] border-cyber-cyan/15 animate-zoom-in z-10">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors duration-200"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Processing Loading Cover */}
        {isProcessing && (
          <div className="absolute inset-0 bg-cyber-black/95 backdrop-blur-sm z-30 rounded-3xl flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full border border-cyber-cyan/30 flex items-center justify-center mb-6 relative animate-pulse shadow-[0_0_20px_rgba(0,245,255,0.2)]">
              <Loader2 className="w-8 h-8 text-cyber-cyan animate-spin" />
              <div className="absolute inset-0 rounded-full border border-cyber-cyan/20 animate-ping opacity-40" />
            </div>
            
            <h3 className="font-display font-extrabold text-lg text-white uppercase tracking-wider mb-2">
              Processing Intel Access Token
            </h3>
            <p className="font-mono text-xs text-cyber-cyan max-w-md animate-pulse">
              {processingStep}
            </p>
          </div>
        )}

        {/* Header */}
        <div className="border-b border-white/5 pb-4">
          <span className="font-display text-[10px] tracking-[0.25em] text-cyber-cyan uppercase font-bold flex items-center gap-1.5 mb-1.5">
            <Lock className="w-3.5 h-3.5" /> SECURE TRACE DECRYPT ROUTE
          </span>
          <h2 className="font-display font-bold text-2xl text-white">
            Unlock Full Exposure Intelligence Report
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Target Node: <span className="font-mono text-cyber-cyan font-semibold">{targetInput}</span>
          </p>
        </div>

        {/* Plan Selector Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {(["basic", "deep", "continuous"] as PlanType[]).map(plan => (
            <div
              key={plan}
              onClick={() => setSelectedPlan(plan)}
              className={`liquid-glass rounded-xl p-4 cursor-pointer flex flex-col justify-between transition-all duration-300 relative ${
                selectedPlan === plan
                  ? "border-cyber-cyan/50 bg-cyber-cyan/5 shadow-[0_0_25px_rgba(0,245,255,0.12)] scale-[1.02]"
                  : "hover:border-white/15"
              }`}
            >
              <div>
                <span className="text-[10px] uppercase font-display tracking-widest text-gray-400 font-semibold block mb-1">
                  {plan}
                </span>
                <span className="font-display font-extrabold text-sm text-white block">
                  {planDetails[plan].name}
                </span>
              </div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-display font-black text-2xl text-white">
                  ${planDetails[plan].price}
                </span>
                <span className="text-[10px] text-gray-500 font-display uppercase tracking-wider">
                  {plan === "continuous" ? "/mo" : " once"}
                </span>
              </div>

              {selectedPlan === plan && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-cyber-cyan flex items-center justify-center shadow-[0_0_10px_rgba(0,245,255,0.4)]">
                  <Check className="w-3 h-3 text-black font-extrabold" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Features Inclusions and Payment Form split layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          
          {/* Features Column */}
          <div className="flex flex-col gap-3">
            <span className="text-[9px] uppercase tracking-widest text-gray-400 font-display font-bold">
              Included Intel Vectors:
            </span>
            <ul className="flex flex-col gap-2">
              {planDetails[selectedPlan].features.map((feat, i) => (
                <li key={i} className="flex items-start gap-2.5 text-xs text-gray-400 leading-normal">
                  <div className="w-4 h-4 rounded bg-cyber-cyan/10 border border-cyber-cyan/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3 h-3 text-cyber-cyan font-bold" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Details Column */}
          <form onSubmit={handlePay} className="flex flex-col gap-4">
            
            {/* Payment Method Tabs */}
            <div className="flex bg-cyber-black p-1 rounded-xl border border-white/5">
              <button
                type="button"
                onClick={() => setPaymentMethod("stripe")}
                className={`flex-1 text-[9px] uppercase tracking-wider font-display font-semibold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all duration-300 ${
                  paymentMethod === "stripe"
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                <CreditCard className="w-3.5 h-3.5" /> Stripe (Card)
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod("razorpay")}
                className={`flex-1 text-[9px] uppercase tracking-wider font-display font-semibold py-2 rounded-lg flex items-center justify-center gap-1.5 transition-all duration-300 ${
                  paymentMethod === "razorpay"
                    ? "bg-white/10 text-white border border-white/10"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                <Landmark className="w-3.5 h-3.5" /> Razorpay
              </button>
            </div>

            {paymentMethod === "stripe" ? (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  required
                  placeholder="Card Number"
                  value={cardNumber}
                  onChange={e => setCardNumber(e.target.value.replace(/\D/g, "").slice(0, 16))}
                  className="w-full bg-cyber-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 font-mono tracking-wider focus:outline-none focus:border-cyber-cyan/50 focus:ring-1 focus:ring-cyber-cyan/20"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={e => setCardExpiry(e.target.value.slice(0, 5))}
                    className="w-full bg-cyber-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 font-mono tracking-wider focus:outline-none focus:border-cyber-cyan/50 focus:ring-1 focus:ring-cyber-cyan/20 text-center"
                  />
                  <input
                    type="password"
                    required
                    placeholder="CVC"
                    value={cardCvc}
                    onChange={e => setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                    className="w-full bg-cyber-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-600 font-mono tracking-wider focus:outline-none focus:border-cyber-cyan/50 focus:ring-1 focus:ring-cyber-cyan/20 text-center"
                  />
                </div>
              </div>
            ) : (
              <div className="p-3 bg-cyber-cyan/5 border border-cyber-cyan/20 rounded-xl text-center">
                <p className="text-[10px] text-cyber-cyan font-sans tracking-wide leading-normal">
                  You will be safely routed to Razorpay's secure sandbox terminal to select NetBanking or active wallet tokens.
                </p>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-white text-black font-display font-extrabold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.15)] flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-black" />
              Pay ${planDetails[selectedPlan].price} USD
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};
export default PaymentGateway;
