import React, { useState } from 'react';
import { 
  X, 
  Sliders, 
  TrendingUp, 
  CheckCircle2, 
  Briefcase, 
  CreditCard, 
  FileText, 
  AlertCircle, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { ServiceRequest, LimitRequestState } from '../types';

interface LimitEnhancementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitLimitRequest: (sr: ServiceRequest) => void;
}

export const LimitEnhancementModal: React.FC<LimitEnhancementModalProps> = ({
  isOpen,
  onClose,
  onSubmitLimitRequest
}) => {
  const [formData, setFormData] = useState<LimitRequestState>({
    cardLast4: '4892',
    holderName: 'Rajesh Kumar',
    mobileNumber: '9876543210',
    currentLimit: 120000,
    requestedLimit: 250000,
    monthlyIncome: '85000',
    employmentType: 'Salaried',
    reason: 'High Upcoming Expenses'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [generatedSr, setGeneratedSr] = useState<string>('');

  if (!isOpen) return null;

  // Utilization calculation
  const typicalSpend = 45000;
  const currentUtil = Math.round((typicalSpend / (formData.currentLimit || 1)) * 100);
  const projectedUtil = Math.round((typicalSpend / (formData.requestedLimit || 1)) * 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const srNumber = `SR-AXIS-LIM-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedSr(srNumber);

    const newSr: ServiceRequest = {
      id: Date.now().toString(),
      srNumber,
      type: 'Limit Enhancement',
      cardLast4: formData.cardLast4,
      customerName: formData.holderName,
      date: new Date().toISOString().split('T')[0],
      status: 'In Review',
      description: `Requested credit limit enhancement from ₹${formData.currentLimit.toLocaleString('en-IN')} to ₹${formData.requestedLimit.toLocaleString('en-IN')} (${formData.employmentType}, Monthly Income: ₹${Number(formData.monthlyIncome).toLocaleString('en-IN')}).`,
      estimatedResolution: '2-3 Business Days',
      updates: [
        { date: new Date().toLocaleString(), message: `Limit enhancement application submitted under SR ${srNumber}.` },
        { date: new Date().toLocaleString(), message: `Income eligibility and CIBIL score check underway by underwriting team.` }
      ]
    };

    onSubmitLimitRequest(newSr);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="limit-enhancement-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#97144D] to-[#7a103e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Sliders className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Credit Limit Enhancement Hub</h2>
              <p className="text-xs text-rose-100/80">Check pre-approved eligibility & boost your spending power</p>
            </div>
          </div>
          <button
            id="btn-close-limit-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Credit Score & Utilization Benefit Explainer */}
              <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-950 space-y-1">
                  <div className="font-bold">Did you know? Higher limit improves your CIBIL Score!</div>
                  <p>
                    With your typical monthly spend of ₹45,000, boosting limit to ₹{formData.requestedLimit.toLocaleString('en-IN')} drops your credit utilization from <strong>{currentUtil}%</strong> down to a healthy <strong>{projectedUtil}%</strong> (ideal is under 30%).
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Card Last 4 Digits *</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={formData.cardLast4}
                    onChange={(e) => setFormData({ ...formData, cardLast4: e.target.value.replace(/\D/g, '') })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-[#97144D]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cardholder Name *</label>
                  <input
                    type="text"
                    value={formData.holderName}
                    onChange={(e) => setFormData({ ...formData, holderName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Employment Type *</label>
                  <select
                    value={formData.employmentType}
                    onChange={(e) => setFormData({ ...formData, employmentType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                  >
                    <option value="Salaried">Salaried (Corporate / Govt)</option>
                    <option value="Self Employed">Self Employed / Business</option>
                    <option value="Professional">Professional (Doctor, CA, Lawyer)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Net Monthly Income (₹) *</label>
                  <input
                    type="number"
                    value={formData.monthlyIncome}
                    onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-[#97144D]"
                    placeholder="e.g. 85000"
                    required
                  />
                </div>
              </div>

              {/* Sliders for current and requested limit */}
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-slate-800">Current Credit Limit</span>
                      <p className="text-[11px] text-slate-500">Your existing allocated limit</p>
                    </div>
                    <span className="font-mono font-bold text-slate-700 bg-white px-2.5 py-1 rounded border text-xs">
                      ₹{formData.currentLimit.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="30000"
                    max="500000"
                    step="10000"
                    value={formData.currentLimit}
                    onChange={(e) => setFormData({ ...formData, currentLimit: Number(e.target.value) })}
                    className="w-full accent-slate-600"
                  />
                </div>

                <div className="p-4 rounded-xl bg-rose-50/50 border border-rose-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold text-[#97144D]">Requested Enhanced Limit</span>
                      <p className="text-[11px] text-slate-500">Proposed new spending limit</p>
                    </div>
                    <span className="font-mono font-bold text-[#97144D] bg-white px-3 py-1 rounded border border-rose-200 text-sm shadow-xs">
                      ₹{formData.requestedLimit.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={formData.currentLimit + 20000}
                    max="1000000"
                    step="25000"
                    value={formData.requestedLimit}
                    onChange={(e) => setFormData({ ...formData, requestedLimit: Number(e.target.value) })}
                    className="w-full accent-[#97144D]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>₹{(formData.currentLimit + 20000).toLocaleString('en-IN')}</span>
                    <span>₹5,00,000</span>
                    <span>₹10,00,000 (Max)</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Primary Reason for Enhancement</label>
                <select
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                >
                  <option value="High Upcoming Expenses">High Upcoming Expenses / Festive Purchases</option>
                  <option value="Travel Plans">International / Domestic Travel Plans</option>
                  <option value="Medical Emergency">Medical Emergency / Planned Healthcare</option>
                  <option value="Better Credit Utilization">Lower Credit Utilization for Credit Score</option>
                </select>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Cancel
                </button>
                <button
                  id="btn-submit-limit-enhancement"
                  type="submit"
                  className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Submit Limit Enhancement Request
                </button>
              </div>
            </form>
          ) : (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <h3 className="font-['Outfit'] font-bold text-xl text-slate-900">Application Submitted!</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Your request for limit enhancement to <strong>₹{formData.requestedLimit.toLocaleString('en-IN')}</strong> has been submitted to the credit assessment team.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-left space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Service Request Number:</span>
                  <span className="font-bold font-mono text-[#97144D]">{generatedSr}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Decision Turnaround:</span>
                  <span className="font-semibold text-emerald-700">2-3 Business Days</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Notification Mode:</span>
                  <span className="text-slate-700">SMS & Registered Email</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-lg shadow-sm transition-all"
                >
                  Done / Return to Portal
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
