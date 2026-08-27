import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  CreditCard, 
  KeyRound, 
  FileCheck, 
  PhoneCall, 
  Sparkles, 
  Lock, 
  ArrowRight,
  RefreshCw,
  Info
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface CppModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'activate' | 'deactivate';
  onSubmitCppRequest: (sr: ServiceRequest, actionType: 'activate' | 'deactivate') => void;
}

export const CppModal: React.FC<CppModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'activate',
  onSubmitCppRequest
}) => {
  const [mode, setMode] = useState<'activate' | 'deactivate'>(initialMode);
  const [selectedCard, setSelectedCard] = useState('4892');
  const [selectedPlan, setSelectedPlan] = useState<'premium' | 'platinum' | 'classic'>('premium');
  const [deactivateReason, setDeactivateReason] = useState('High annual fee / renewal expense');
  const [step, setStep] = useState<'form' | 'otp' | 'success'>('form');
  const [otp, setOtp] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdSr, setCreatedSr] = useState<ServiceRequest | null>(null);

  // Sync mode when initialMode changes or modal opens
  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setStep('form');
      setOtp('');
      setIsSubmitting(false);
      setCreatedSr(null);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const plans = [
    {
      id: 'classic',
      name: 'CPP Classic',
      coverage: '₹1,00,000',
      fee: '₹1,599 + GST / year',
      tagline: 'Essential fraud protection & single-call multi-card blocking',
      highlights: ['₹1 Lakh fraud insurance', 'One-call block for all bank cards', 'Lost card reporting prior 15 days']
    },
    {
      id: 'premium',
      name: 'CPP Premium Shield',
      coverage: '₹2,00,000',
      fee: '₹2,199 + GST / year',
      tagline: 'Most Popular - Complete protection with travel SOS and document assistance',
      recommended: true,
      highlights: [
        '₹2 Lakh enhanced fraud coverage',
        '30-day pre-reporting loss coverage',
        'Emergency cash & travel bill assistance in India/abroad',
        'Free PAN & Driving Licence card replacement'
      ]
    },
    {
      id: 'platinum',
      name: 'CPP Platinum Elite',
      coverage: '₹3,00,000',
      fee: '₹2,999 + GST / year',
      tagline: 'Apex worldwide protection with emergency hotel bill settlement',
      highlights: [
        '₹3 Lakh comprehensive coverage',
        'Global SOS emergency concierge',
        'Hotel accommodation advance up to ₹80,000',
        'Priority 24-hour claims settlement desk'
      ]
    }
  ];

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep('otp');
    }, 600);
  };

  const handleVerifyOtpAndComplete = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const srSuffix = Math.floor(100000 + Math.random() * 900000);
    const srType = mode === 'activate' ? 'CPP Activation' : 'CPP Deactivation';
    const planName = plans.find(p => p.id === selectedPlan)?.name || 'CPP Premium Shield';

    const newSr: ServiceRequest = {
      id: Date.now().toString(),
      srNumber: `SR-AXIS-CPP-${srSuffix}`,
      type: srType,
      cardLast4: selectedCard,
      customerName: 'Rajesh Kumar',
      date: new Date().toISOString().split('T')[0],
      status: mode === 'activate' ? 'Completed' : 'Resolution in Progress',
      description: mode === 'activate'
        ? `Card Protection Plan (${planName}) successfully activated on Axis Bank Card ending •••• ${selectedCard}. Annual membership certificate dispatched.`
        : `Deactivation requested for Card Protection Plan on Card ending •••• ${selectedCard}. Reason: ${deactivateReason}. Confirmation reference logged.`,
      estimatedResolution: mode === 'activate' ? 'Instant (Active)' : '1-2 Business Days',
      updates: [
        { 
          date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
          message: mode === 'activate' 
            ? `Card Protection Plan (${planName}) linked to account ending ${selectedCard}. 24x7 SOS coverage is now active.`
            : `Deactivation request registered for card ending ${selectedCard}. Security coverage will cease upon final billing cycle confirmation.`
        }
      ]
    };

    setTimeout(() => {
      setIsSubmitting(false);
      setCreatedSr(newSr);
      setStep('success');
      onSubmitCppRequest(newSr, mode);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="cpp-management-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#97144D] to-[#7a103e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Card Protection Plan (CPP)</h2>
              <p className="text-xs text-rose-100/80">
                {mode === 'activate' ? 'Activate Enhanced Security & Fraud Coverage' : 'Deactivate Card Protection Coverage'}
              </p>
            </div>
          </div>
          <button
            id="btn-close-cpp-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs (Activate / Deactivate) */}
        {step !== 'success' && (
          <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2">
            <button
              id="tab-modal-activate-cpp"
              onClick={() => {
                setMode('activate');
                setStep('form');
              }}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                mode === 'activate'
                  ? 'border-[#97144D] text-[#97144D] bg-white rounded-t-lg shadow-xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Activate CPP</span>
            </button>

            <button
              id="tab-modal-deactivate-cpp"
              onClick={() => {
                setMode('deactivate');
                setStep('form');
              }}
              className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold border-b-2 transition-all cursor-pointer ${
                mode === 'deactivate'
                  ? 'border-[#97144D] text-[#97144D] bg-white rounded-t-lg shadow-xs'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
              <span>Deactivate CPP</span>
            </button>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {step === 'form' && (
            <form onSubmit={handleSendOtp} className="space-y-5">
              {/* Description Prompt Box */}
              <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                mode === 'activate' 
                  ? 'bg-rose-50/70 border-rose-200 text-slate-800' 
                  : 'bg-amber-50/80 border-amber-200 text-amber-950'
              }`}>
                <p className="font-semibold text-slate-900 mb-1">
                  {mode === 'activate' ? 'Enhanced Fraud Risk Protection' : 'Important Security Notice'}
                </p>
                <p className="text-slate-600">
                  Activate or deactivate your Card Protection Plan to protect your credit card from unauthorized transactions, fraud risks, theft, and misuse with enhanced security coverage.
                </p>
              </div>

              {/* Card Selection */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700">Select Axis Bank Credit Card</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div
                    onClick={() => setSelectedCard('4892')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedCard === '4892'
                        ? 'border-[#97144D] bg-rose-50/50 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">Flipkart Axis Card</span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">•••• 4892</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Current CPP Status: <strong className="text-slate-700">Inactive</strong></p>
                  </div>

                  <div
                    onClick={() => setSelectedCard('9102')}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      selectedCard === '9102'
                        ? 'border-[#97144D] bg-rose-50/50 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-slate-900">Axis ACE Credit Card</span>
                      <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono">•••• 9102</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-1">Current CPP Status: <strong className="text-emerald-700">Active (Shield)</strong></p>
                  </div>
                </div>
              </div>

              {/* Mode: ACTIVATE -> Plan Selection & Features */}
              {mode === 'activate' && (
                <div className="space-y-3">
                  <label className="text-xs font-bold text-slate-700">Choose Card Protection Plan Tier</label>
                  <div className="space-y-2.5">
                    {plans.map((p) => (
                      <div
                        key={p.id}
                        onClick={() => setSelectedPlan(p.id as any)}
                        className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                          selectedPlan === p.id
                            ? 'border-[#97144D] bg-rose-50/40 ring-1 ring-[#97144D]'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-xs sm:text-sm text-slate-900">{p.name}</h4>
                              {p.recommended && (
                                <span className="text-[9px] font-bold bg-[#97144D] text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                                  Recommended
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5">{p.tagline}</p>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-extrabold text-[#97144D]">{p.fee}</div>
                            <div className="text-[10px] text-emerald-700 font-semibold">Cover: {p.coverage}</div>
                          </div>
                        </div>

                        <div className="mt-2.5 pt-2 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-1 text-[11px] text-slate-600">
                          {p.highlights.map((h, hIdx) => (
                            <div key={hIdx} className="flex items-center gap-1.5">
                              <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mode: DEACTIVATE -> Reason & Advisory Warning */}
              {mode === 'deactivate' && (
                <div className="space-y-4">
                  <div className="bg-rose-50 border border-rose-200 p-3.5 rounded-xl text-xs space-y-2">
                    <div className="flex items-center gap-2 text-rose-900 font-bold">
                      <AlertTriangle className="w-4 h-4 text-[#97144D] shrink-0" />
                      <span>Are you sure you want to deactivate Card Protection?</span>
                    </div>
                    <p className="text-rose-800 leading-relaxed text-[11px]">
                      Deactivating CPP will terminate your supplementary ₹2,00,000 unauthorized transaction insurance, 30-day pre-reporting loss cover, and emergency SOS multi-card blocking benefits.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Reason for Deactivation</label>
                    <select
                      value={deactivateReason}
                      onChange={(e) => setDeactivateReason(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#97144D] focus:bg-white"
                    >
                      <option value="High annual fee / renewal expense">High annual fee / renewal expense</option>
                      <option value="Card already covered under standalone personal insurance">Card already covered under standalone personal insurance</option>
                      <option value="Infrequently used credit card">Infrequently used credit card</option>
                      <option value="Temporarily pausing card usage">Temporarily pausing card usage</option>
                      <option value="Switching to another Axis variant">Switching to another Axis variant</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Submit CTA */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all shadow-xs flex items-center gap-2 cursor-pointer ${
                    mode === 'activate'
                      ? 'bg-[#97144D] hover:bg-[#7a103e]'
                      : 'bg-rose-700 hover:bg-rose-800'
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Sending OTP...</span>
                    </>
                  ) : (
                    <>
                      <span>{mode === 'activate' ? 'Proceed to Activate CPP' : 'Proceed to Deactivate CPP'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* OTP Verification Step */}
          {step === 'otp' && (
            <form onSubmit={handleVerifyOtpAndComplete} className="space-y-5 text-center py-2">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[#97144D] flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-base text-slate-900 font-['Outfit']">Verify 6-Digit Banking OTP</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  A high-security one-time password has been dispatched to your registered mobile number <strong className="text-slate-800">+91 ••••••4210</strong> to authorize {mode === 'activate' ? 'CPP Activation' : 'CPP Deactivation'}.
                </p>
              </div>

              <div className="max-w-xs mx-auto space-y-2">
                <input
                  id="input-cpp-otp"
                  type="text"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  placeholder="Enter 6-digit OTP (e.g. 583920)"
                  className="w-full text-center tracking-widest text-lg font-mono font-bold px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#97144D] focus:bg-white"
                  required
                />
                <div className="flex justify-between text-[11px] text-slate-400 px-1">
                  <span>Valid for 05:00 min</span>
                  <button type="button" className="text-[#97144D] font-bold hover:underline">Resend OTP</button>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  id="btn-confirm-cpp-action"
                  type="submit"
                  disabled={isSubmitting || otp.length < 4}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] disabled:opacity-50 transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Authorizing...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm & {mode === 'activate' ? 'Activate CPP' : 'Deactivate CPP'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Success Step */}
          {step === 'success' && createdSr && (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100 shadow-xs">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div className="space-y-1">
                <h3 className="font-['Outfit'] font-bold text-lg text-slate-900">
                  {mode === 'activate' ? 'Card Protection Plan Activated!' : 'CPP Deactivation Request Logged'}
                </h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  {createdSr.description}
                </p>
              </div>

              {/* Service Request Card */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left max-w-md mx-auto space-y-2 text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-slate-500 font-medium">Service Request (SR) No:</span>
                  <span className="font-mono font-bold text-[#97144D]">{createdSr.srNumber}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-500">Linked Card:</span>
                  <span className="font-bold text-slate-800">Axis Card •••• {createdSr.cardLast4}</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-500">Status:</span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {createdSr.status}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  id="btn-close-cpp-success"
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-[#97144D] text-white font-bold text-xs hover:bg-[#7a103e] shadow-xs cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
