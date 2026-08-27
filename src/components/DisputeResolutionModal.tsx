import React, { useState } from 'react';
import { 
  X, 
  ShieldAlert, 
  AlertTriangle, 
  Calendar, 
  CreditCard, 
  CheckCircle2, 
  FileText, 
  Clock, 
  Building2, 
  Upload, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { ServiceRequest, DisputeFormState } from '../types';

interface DisputeResolutionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitDispute: (sr: ServiceRequest) => void;
}

export const DisputeResolutionModal: React.FC<DisputeResolutionModalProps> = ({
  isOpen,
  onClose,
  onSubmitDispute
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [formData, setFormData] = useState<DisputeFormState>({
    cardLast4: '4892',
    holderName: 'Rajesh Kumar',
    mobileNumber: '9876543210',
    transactionDate: new Date().toISOString().split('T')[0],
    amount: '',
    merchantName: '',
    disputeReason: 'unauthorized_transaction',
    description: '',
    cardBlocked: true
  });

  const [hasFileUploaded, setHasFileUploaded] = useState(false);
  const [fileName, setFileName] = useState('');

  if (!isOpen) return null;

  const disputeReasons = [
    { id: 'unauthorized_transaction', title: 'Unauthorized / Fraudulent Transaction', desc: 'Card was in my possession, but I did not perform or authorize this charge.' },
    { id: 'atm_cash_not_dispensed', title: 'ATM Cash Not Dispensed / Short Dispensed', desc: 'Account was debited but ATM machine failed to dispense full cash amount (T+5 reversal).' },
    { id: 'duplicate_charge', title: 'Double / Duplicate Billing for Single Purchase', desc: 'I made one transaction, but was debited twice or multiple times by the merchant.' },
    { id: 'merchant_cancelled_no_refund', title: 'Order Cancelled / Returned (No Refund Received)', desc: 'Merchant cancelled the order or I returned goods, but refund was not processed within 7 days.' },
    { id: 'card_charged_cash_paid', title: 'Paid by Cash / Alternate Mode, Card Also Charged', desc: 'Paid the merchant in cash/UPI, but the credit card POS machine was also charged.' },
    { id: 'incorrect_amount', title: 'Incorrect Charge Amount Billed', desc: 'The actual receipt amount differed from the amount billed on the credit card statement.' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const srNumber = `SR-AXIS-DSP-${Math.floor(100000 + Math.random() * 900000)}`;
    
    let resolutionEta = '7-10 Business Days';
    if (formData.disputeReason === 'atm_cash_not_dispensed') {
      resolutionEta = '5 Business Days (Per RBI T+5 Mandate)';
    } else if (formData.disputeReason === 'unauthorized_transaction') {
      resolutionEta = '3-7 Business Days (Zero Liability Investigation)';
    }

    const selectedReasonObj = disputeReasons.find(r => r.id === formData.disputeReason);

    const newSr: ServiceRequest = {
      id: Date.now().toString(),
      srNumber,
      type: 'Transaction Dispute',
      cardLast4: formData.cardLast4,
      customerName: formData.holderName,
      date: new Date().toISOString().split('T')[0],
      status: 'Received',
      description: `Dispute of ₹${Number(formData.amount || 0).toLocaleString('en-IN')} at ${formData.merchantName || 'Merchant'}. Reason: ${selectedReasonObj?.title}. ${formData.description}`,
      estimatedResolution: resolutionEta,
      updates: [
        { date: new Date().toLocaleString(), message: `Dispute case registered under ${srNumber}. Acknowledgement sent to ${formData.mobileNumber}.` },
        { date: new Date().toLocaleString(), message: `Temporary shadow credit / chargeback inquiry initiated with merchant acquiring bank.` }
      ]
    };

    onSubmitDispute(newSr);
    setStep(3);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
      setHasFileUploaded(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="dispute-resolution-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#97144D] to-[#7a103e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Transaction Dispute & Chargeback Portal</h2>
              <p className="text-xs text-rose-100/80">RBI Zero Liability Protection & Fast Grievance Redressal</p>
            </div>
          </div>
          <button
            id="btn-close-dispute-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Stepper */}
        {step < 3 && (
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs">
            <div className={`flex items-center gap-1.5 ${step >= 1 ? 'text-[#97144D] font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step >= 1 ? 'bg-[#97144D] text-white' : 'bg-slate-200'}`}>1</span>
              <span>Transaction Details</span>
            </div>
            <div className="w-12 h-px bg-slate-200" />
            <div className={`flex items-center gap-1.5 ${step >= 2 ? 'text-[#97144D] font-bold' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] ${step >= 2 ? 'bg-[#97144D] text-white' : 'bg-slate-200'}`}>2</span>
              <span>Dispute Cause & Evidence</span>
            </div>
            <div className="w-12 h-px bg-slate-200" />
            <div className={`flex items-center gap-1.5 ${step === 3 ? 'text-emerald-600 font-bold' : 'text-slate-400'}`}>
              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] bg-slate-200">3</span>
              <span>Confirmation</span>
            </div>
          </div>
        )}

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-3">
                <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <div className="text-xs text-blue-900 leading-relaxed">
                  <strong>RBI Protection Timeline: </strong>
                  Report unauthorized transactions within <strong>3 business days</strong> for 100% Zero Liability. Inquiries must be lodged within 30 days of billing cycle.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Card Last 4 Digits *</label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      maxLength={4}
                      value={formData.cardLast4}
                      onChange={(e) => setFormData({ ...formData, cardLast4: e.target.value.replace(/\D/g, '') })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-[#97144D]"
                      placeholder="e.g. 4892"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Cardholder Full Name *</label>
                  <input
                    type="text"
                    value={formData.holderName}
                    onChange={(e) => setFormData({ ...formData, holderName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                    placeholder="As printed on card"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Disputed Amount (₹) *</label>
                  <div className="relative">
                    <span className="text-slate-500 font-bold text-xs absolute left-3 top-1/2 -translate-y-1/2">₹</span>
                    <input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="w-full pl-7 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-slate-800 focus:outline-none focus:border-[#97144D]"
                      placeholder="e.g. 4500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Transaction Date *</label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      value={formData.transactionDate}
                      onChange={(e) => setFormData({ ...formData, transactionDate: e.target.value })}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Merchant / ATM Name / Terminal *</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={formData.merchantName}
                    onChange={(e) => setFormData({ ...formData, merchantName: e.target.value })}
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                    placeholder="e.g. Flipkart, Swiggy, Axis ATM MG Road"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-slate-100">
                <button
                  id="btn-dispute-step1-next"
                  type="button"
                  disabled={!formData.amount || !formData.merchantName}
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  <span>Proceed to Reason</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Select Reason for Dispute *</label>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                  {disputeReasons.map((item) => (
                    <label
                      key={item.id}
                      className={`block p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                        formData.disputeReason === item.id
                          ? 'border-[#97144D] bg-rose-50/70 text-slate-900 ring-1 ring-[#97144D]'
                          : 'border-slate-200 hover:border-slate-300 text-slate-700 bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <input
                          type="radio"
                          name="disputeReason"
                          checked={formData.disputeReason === item.id}
                          onChange={() => setFormData({ ...formData, disputeReason: item.id as any })}
                          className="mt-0.5 text-[#97144D] focus:ring-[#97144D]"
                        />
                        <div>
                          <div className="font-bold text-slate-900">{item.title}</div>
                          <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Additional Details / Transaction Comments</label>
                <textarea
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide any additional context like invoice number, ATM location, merchant cancellation email reference..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                />
              </div>

              {/* Upload Supporting Document (Receipt / Bank SMS / Charge slip) */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Attach Charge Slip / Screenshot / Receipt (Optional)</label>
                <div className="border-2 border-dashed border-slate-200 hover:border-slate-300 rounded-xl p-3 text-center bg-slate-50/60 transition-colors">
                  <input
                    type="file"
                    id="dispute-file-upload"
                    onChange={handleFileUpload}
                    className="hidden"
                    accept="image/*,.pdf"
                  />
                  <label htmlFor="dispute-file-upload" className="cursor-pointer flex flex-col items-center gap-1">
                    <Upload className="w-5 h-5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">
                      {hasFileUploaded ? (
                        <span className="text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Attached: {fileName}
                        </span>
                      ) : (
                        'Click to upload receipt or screenshot (PNG, JPG, PDF)'
                      )}
                    </span>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Back
                </button>
                <button
                  id="btn-submit-dispute-final"
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Submit Official Dispute (SR)
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="py-6 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto animate-scaleUp">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-1">
                <h3 className="font-['Outfit'] font-bold text-xl text-slate-900">Dispute Registered Successfully</h3>
                <p className="text-xs text-slate-600 max-w-md mx-auto">
                  Your transaction dispute has been lodged in the Axis Bank Grievance & Chargeback System.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-left space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Service Request Number:</span>
                  <span className="font-bold font-mono text-[#97144D]">SR-AXIS-DSP-33491</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Disputed Amount:</span>
                  <span className="font-bold text-slate-900">₹{formData.amount || '0'}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-500">Target Resolution:</span>
                  <span className="font-semibold text-emerald-700">Within 5-7 Working Days</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">SMS Updates:</span>
                  <span className="text-slate-700 font-mono">Dispatched to {formData.mobileNumber}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  id="btn-close-dispute-done"
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Done / View in Request Tracker
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
