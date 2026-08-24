import React, { useState } from 'react';
import { BrainCircuit, CheckCircle, RefreshCw, Zap, ShieldCheck, ArrowRight, DollarSign } from 'lucide-react';

export const RecoverAISimulator: React.FC = () => {
  const [failureReason, setFailureReason] = useState('BANK_NETWORK_TIMEOUT');
  const [channel, setChannel] = useState('UPI');
  const [amount, setAmount] = useState('2499');
  const [isInferencing, setIsInferencing] = useState(false);
  const [prediction, setPrediction] = useState<{
    probability: number;
    recommendedAction: string;
    riskTier: 'Low' | 'Medium' | 'High';
    explanation: string[];
  }>({
    probability: 92,
    recommendedAction: 'Instant Dynamic Webhook Retry on Secondary Gateway (Razorpay)',
    riskTier: 'Low',
    explanation: [
      'High historical recovery for UPI bank network timeout (+45%)',
      'Transaction amount within prime success window (< ₹5,000)',
      'Zero fraud flag signatures detected on user device fingerprint'
    ]
  });

  const handleRunInference = () => {
    setIsInferencing(true);
    setTimeout(() => {
      let prob = 75;
      let action = 'Automatic Scheduled Retry in 5 minutes';
      let risk: 'Low' | 'Medium' | 'High' = 'Low';
      let reasons: string[] = [];

      if (failureReason === 'INSUFFICIENT_FUNDS') {
        prob = 38;
        action = 'Trigger Smart WhatsApp Payment Link with 24h validity + UPI QR';
        risk = 'Medium';
        reasons = [
          'Direct auto-retry has low immediate probability on insufficient balance (-35%)',
          'Soft nudge via WhatsApp achieves 61% recovery within 12 hours',
          'Customer loyalty score maintains active standing'
        ];
      } else if (failureReason === 'BANK_NETWORK_TIMEOUT') {
        prob = 94;
        action = 'Instant Switch to Failover Payment Gateway (Razorpay Secondary Node)';
        risk = 'Low';
        reasons = [
          'Issuer bank downtime is transient (< 30s average window)',
          'UPI routing protocol can be switched seamlessly without re-entering PIN',
          'Immediate retry preserves cart conversion rate'
        ];
      } else if (failureReason === 'OTP_EXPIRED') {
        prob = 84;
        action = 'Send Seamless Resend-OTP Prompt with Session Preservation';
        risk = 'Low';
        reasons = [
          'High user purchase intent indicated by checkout progression',
          'Tokenized card session remains valid for 180 seconds',
          '1-Click resend OTP modal converts 88% of users'
        ];
      } else if (failureReason === 'SUSPICIOUS_VELOCITY_FLAG') {
        prob = 19;
        action = 'Escalate to Human-in-the-Loop Risk Review Desk';
        risk = 'High';
        reasons = [
          'IP velocity anomaly detected from unmatched geolocation (-60%)',
          'Policy guard blocks automated re-attempts to prevent chargeback fees',
          'Flagged for KYC document cross-verification'
        ];
      }

      setPrediction({
        probability: prob,
        recommendedAction: action,
        riskTier: risk,
        explanation: reasons
      });
      setIsInferencing(false);
    }, 450);
  };

  return (
    <div id="recoverai-simulator-container" className="bg-slate-900/90 border border-slate-700/70 rounded-xl p-5 text-slate-100 shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm tracking-wide text-slate-100">XGBoost Payment Recovery Engine</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 font-mono">
                Model: xgb_v3_classifier
              </span>
            </div>
            <p className="text-xs text-slate-400">FastAPI inference pipeline with explainable feature weights</p>
          </div>
        </div>

        <span className="text-xs px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono">
          Latency: ~48ms
        </span>
      </div>

      {/* Inputs Form */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Failure Reason Code</label>
          <select
            id="failure-reason-select"
            value={failureReason}
            onChange={(e) => setFailureReason(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition"
          >
            <option value="BANK_NETWORK_TIMEOUT">BANK_NETWORK_TIMEOUT (504)</option>
            <option value="INSUFFICIENT_FUNDS">INSUFFICIENT_FUNDS (402)</option>
            <option value="OTP_EXPIRED">OTP_EXPIRED_OR_DROPPED (408)</option>
            <option value="SUSPICIOUS_VELOCITY_FLAG">SUSPICIOUS_VELOCITY_FLAG (403)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Payment Instrument</label>
          <select
            id="channel-select"
            value={channel}
            onChange={(e) => setChannel(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition"
          >
            <option value="UPI">UPI (Google Pay / PhonePe)</option>
            <option value="CARD">Credit / Debit Card (Visa / Mastercard)</option>
            <option value="NETBANKING">Netbanking (HDFC / ICICI)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-400 mb-1.5">Transaction Amount (₹)</label>
          <input
            id="amount-input"
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-emerald-500 transition"
          />
        </div>
      </div>

      <button
        id="run-xgb-btn"
        onClick={handleRunInference}
        disabled={isInferencing}
        className="w-full mb-4 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 shadow-lg shadow-emerald-900/30 transition disabled:opacity-50"
      >
        {isInferencing ? (
          <>
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            Computing Shapley Values & Model Probability...
          </>
        ) : (
          <>
            <Zap className="w-3.5 h-3.5" />
            Run Recovery Inference & Policy Guard
          </>
        )}
      </button>

      {/* Result Output Card */}
      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800">
          <div>
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Predicted Recovery Probability</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-2xl font-bold font-mono ${
                prediction.probability >= 70 ? 'text-emerald-400' : prediction.probability >= 40 ? 'text-amber-400' : 'text-rose-400'
              }`}>
                {prediction.probability}%
              </span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                prediction.riskTier === 'Low' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' :
                prediction.riskTier === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/30' :
                'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              }`}>
                {prediction.riskTier} Risk
              </span>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[11px] text-slate-400 font-mono">Policy Guard</span>
            <div className="flex items-center gap-1 text-xs text-indigo-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              Automated Action Safe
            </div>
          </div>
        </div>

        {/* Recommended Action */}
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 mb-3">
          <div className="text-[11px] text-slate-400 font-semibold mb-1">Recommended Recovery Action</div>
          <div className="text-xs font-medium text-emerald-300 flex items-center gap-1.5">
            <ArrowRight className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            {prediction.recommendedAction}
          </div>
        </div>

        {/* Explainable AI Decision Factors */}
        <div>
          <div className="text-[11px] text-slate-400 font-mono mb-2">Explainable AI (SHAP Factors):</div>
          <ul className="space-y-1.5">
            {prediction.explanation.map((item, idx) => (
              <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                <CheckCircle className="w-3.5 h-3.5 text-indigo-400 mt-0.5 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
