import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  CreditCard, 
  AlertTriangle, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  PhoneCall, 
  Mail, 
  FileText, 
  Download, 
  HelpCircle, 
  ChevronRight, 
  Clock, 
  Info,
  Building2,
  Lock,
  ArrowLeft,
  XCircle
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface DeactivateCppPageProps {
  onBackToOverview: () => void;
  onSubmitCppDeactivation: (sr: ServiceRequest) => void;
  onOpenTrackRequest: () => void;
}

interface ActivePolicy {
  id: string;
  cardLast4: string;
  cardName: string;
  cardType: string;
  planName: string;
  planTier: 'Platinum' | 'Gold' | 'Classic';
  membershipId: string;
  enrolmentDate: string;
  renewalDate: string;
  annualFee: number;
  coverageAmount: number;
  emergencyCashLimit: number;
  autoDebitMandateId: string;
  freeLookEligible: boolean;
}

export const DeactivateCppPage: React.FC<DeactivateCppPageProps> = ({
  onBackToOverview,
  onSubmitCppDeactivation,
  onOpenTrackRequest
}) => {
  // Pre-configured active CPP policies for customer cards
  const activePolicies: ActivePolicy[] = [
    {
      id: 'pol-1',
      cardLast4: '4892',
      cardName: 'Axis Bank Magnus Credit Card',
      cardType: 'Super Premium Metal',
      planName: 'CPP Platinum Elite Shield',
      planTier: 'Platinum',
      membershipId: 'CPP-AXIS-98231-PL',
      enrolmentDate: '15 Oct 2024',
      renewalDate: '15 Oct 2025',
      annualFee: 2499,
      coverageAmount: 300000,
      emergencyCashLimit: 25000,
      autoDebitMandateId: 'UMRN-AXIS-MND-4892104',
      freeLookEligible: false
    },
    {
      id: 'pol-2',
      cardLast4: '9102',
      cardName: 'Flipkart Axis Bank Credit Card',
      cardType: 'Cashback Everyday',
      planName: 'CPP Shield Plus',
      planTier: 'Gold',
      membershipId: 'CPP-AXIS-66412-GD',
      enrolmentDate: '10 Feb 2025',
      renewalDate: '10 Feb 2026',
      annualFee: 1499,
      coverageAmount: 200000,
      emergencyCashLimit: 15000,
      autoDebitMandateId: 'UMRN-AXIS-MND-9102831',
      freeLookEligible: true // within 30 days
    },
    {
      id: 'pol-3',
      cardLast4: '6731',
      cardName: 'Axis Bank Atlas Credit Card',
      cardType: 'Travel & Miles',
      planName: 'CPP Classic Guard',
      planTier: 'Classic',
      membershipId: 'CPP-AXIS-33190-CL',
      enrolmentDate: '05 Jan 2025',
      renewalDate: '05 Jan 2026',
      annualFee: 999,
      coverageAmount: 100000,
      emergencyCashLimit: 10000,
      autoDebitMandateId: 'UMRN-AXIS-MND-6731902',
      freeLookEligible: false
    }
  ];

  const [selectedPolicyId, setSelectedPolicyId] = useState<string>('pol-2');
  const [step, setStep] = useState<'details' | 'reason' | 'forfeiture' | 'otp' | 'success'>('details');
  
  // Contact & Communication Form Fields
  const [contactName, setContactName] = useState<string>('Rajesh Kumar');
  const [contactEmail, setContactEmail] = useState<string>('thakurenterprises1302@gmail.com');
  const [contactPhone, setContactPhone] = useState<string>('9876544210');
  const [altPhone, setAltPhone] = useState<string>('');
  const [notifyViaWhatsapp, setNotifyViaWhatsapp] = useState<boolean>(true);
  const [notifyViaEmail, setNotifyViaEmail] = useState<boolean>(true);

  const [acknowledgedRisks, setAcknowledgedRisks] = useState<boolean>(false);
  const [otpValue, setOtpValue] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [generatedSr, setGeneratedSr] = useState<ServiceRequest | null>(null);
  const [showEmailPreview, setShowEmailPreview] = useState<boolean>(false);
  const [emailSentAlert, setEmailSentAlert] = useState<boolean>(false);

  const selectedPolicy = activePolicies.find(p => p.id === selectedPolicyId) || activePolicies[0];

  const handleSendOtp = () => {
    setStep('otp');
    setOtpValue('489201'); // prefill demo OTP
  };

  const handleConfirmDeactivation = () => {
    if (!otpValue || otpValue.length < 6) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const srNumber = `SR-AXIS-CPPD-${Math.floor(100000 + Math.random() * 900000)}`;
      const now = new Date();
      const dateStr = now.toISOString().split('T')[0];

      const newSr: ServiceRequest = {
        id: `sr-cppd-${Date.now()}`,
        srNumber,
        type: 'CPP Deactivation',
        cardLast4: selectedPolicy.cardLast4,
        customerName: contactName || 'Rajesh Kumar',
        date: dateStr,
        status: 'Resolution in Progress',
        description: `CPP Deactivation request submitted for ${selectedPolicy.planName} (Membership: ${selectedPolicy.membershipId}) linked to card •••• ${selectedPolicy.cardLast4}. Registered Email: ${contactEmail}. E-Mandate ${selectedPolicy.autoDebitMandateId} marked for revocation.`,
        estimatedResolution: '24-48 Business Hours',
        updates: [
          { 
            date: 'Today, Just now', 
            message: `Deactivation Request registered. Confirmation & docket dispatched to ${contactEmail}.` 
          },
          { 
            date: 'Today, Just now', 
            message: `NPCI Auto-debit e-mandate (${selectedPolicy.autoDebitMandateId}) cancellation signal dispatched.` 
          }
        ]
      };

      setGeneratedSr(newSr);
      onSubmitCppDeactivation(newSr);
      setIsSubmitting(false);
      setStep('success');
    }, 1000);
  };

  const handleResendEmail = () => {
    setEmailSentAlert(true);
    setTimeout(() => setEmailSentAlert(false), 4000);
  };

  const handlePrintSlip = () => {
    window.print();
  };

  return (
    <div id="cpp-deactivation-portal-page" className="space-y-6 max-w-5xl mx-auto pb-12">
      
      {/* Top Breadcrumb & Back Button */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <button
          onClick={onBackToOverview}
          className="inline-flex items-center gap-1.5 text-slate-600 hover:text-[#97144D] font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home Overview</span>
        </button>

        <div className="flex items-center gap-2 text-slate-400">
          <span>Card Services</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span>Insurance & Protection</span>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="font-bold text-slate-800">Deactivate CPP</span>
        </div>
      </div>

      {/* Main Hero Header Banner */}
      <div className="bg-gradient-to-r from-[#97144D] to-[#680b33] rounded-2xl text-white p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 skew-x-12 pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-rose-100 text-xs font-semibold backdrop-blur-xs">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-200" />
            <span>Card Protection Plan (CPP) Cancellation & Surrender</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold font-['Outfit'] tracking-tight">
            Deactivate Card Protection Plan (CPP)
          </h1>

          <p className="text-sm text-rose-100/90 leading-relaxed">
            Manage, cancel, or surrender your active CPP membership policy. Once submitted, your recurring auto-renewal mandate will be revoked immediately and any eligible pro-rata refund will be credited back to your credit card statement.
          </p>
        </div>
      </div>

      {/* Wizard Steps Navigation Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 shadow-2xs">
        <div className="grid grid-cols-4 gap-2 text-xs">
          <div className={`flex items-center gap-2 p-2 rounded-lg ${step === 'details' ? 'bg-rose-50 text-[#97144D] font-bold' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'details' ? 'bg-[#97144D] text-white' : 'bg-slate-200 text-slate-700'}`}>1</span>
            <span className="hidden sm:inline">Select Policy</span>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-lg ${step === 'reason' ? 'bg-rose-50 text-[#97144D] font-bold' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'reason' ? 'bg-[#97144D] text-white' : 'bg-slate-200 text-slate-700'}`}>2</span>
            <span className="hidden sm:inline">Deactivate CPP</span>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-lg ${step === 'forfeiture' ? 'bg-rose-50 text-[#97144D] font-bold' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'forfeiture' ? 'bg-[#97144D] text-white' : 'bg-slate-200 text-slate-700'}`}>3</span>
            <span className="hidden sm:inline">Benefit Review</span>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-lg ${step === 'otp' || step === 'success' ? 'bg-rose-50 text-[#97144D] font-bold' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${step === 'otp' || step === 'success' ? 'bg-[#97144D] text-white' : 'bg-slate-200 text-slate-700'}`}>4</span>
            <span className="hidden sm:inline">OTP & Status</span>
          </div>
        </div>
      </div>

      {/* STEP 1: SELECT ACTIVE POLICY */}
      {step === 'details' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base sm:text-lg font-bold font-['Outfit'] text-slate-900">
                  Select Active Card & CPP Subscription
                </h2>
                <p className="text-xs text-slate-500">Choose the card whose protection plan membership you wish to cancel</p>
              </div>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                {activePolicies.length} Active Policies Found
              </span>
            </div>

            {/* Policy Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {activePolicies.map((policy) => {
                const isSelected = selectedPolicyId === policy.id;
                return (
                  <div
                    key={policy.id}
                    onClick={() => setSelectedPolicyId(policy.id)}
                    className={`p-4 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#97144D] bg-rose-50/40 ring-2 ring-[#97144D]/20 shadow-xs'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {isSelected && (
                      <div className="absolute top-3 right-3 text-[#97144D]">
                        <CheckCircle2 className="w-5 h-5 fill-[#97144D] text-white" />
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4 text-[#97144D]" />
                        <span className="text-xs font-bold text-slate-900">•••• {policy.cardLast4}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold">
                          {policy.planTier}
                        </span>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 leading-tight">
                        {policy.cardName}
                      </h3>
                      <p className="text-xs font-medium text-indigo-900">
                        {policy.planName}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] space-y-1 text-slate-600">
                      <div className="flex justify-between">
                        <span>Membership ID:</span>
                        <span className="font-mono font-bold text-slate-800">{policy.membershipId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Annual Premium:</span>
                        <span className="font-bold text-slate-800">₹{policy.annualFee} + GST</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Fraud Cover:</span>
                        <span className="font-bold text-emerald-700">₹{policy.coverageAmount.toLocaleString('en-IN')}</span>
                      </div>
                      {policy.freeLookEligible && (
                        <div className="mt-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded font-bold inline-block">
                          ★ Eligible for 100% Free-Look Refund
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Selected Policy Expanded Details Card */}
            <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Info className="w-4 h-4 text-[#97144D]" />
                <span>Selected Policy & Mandate Specification</span>
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Enrolment Date</span>
                  <span className="font-bold text-slate-800">{selectedPolicy.enrolmentDate}</span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Next Auto-Renewal</span>
                  <span className="font-bold text-slate-800">{selectedPolicy.renewalDate}</span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">NPCI e-Mandate UMRN</span>
                  <span className="font-mono font-bold text-slate-800 text-[11px] truncate block">{selectedPolicy.autoDebitMandateId}</span>
                </div>
                <div className="bg-white p-3 rounded-lg border border-slate-200">
                  <span className="text-[10px] text-slate-400 block">Emergency Cash Assist</span>
                  <span className="font-bold text-emerald-700">₹{selectedPolicy.emergencyCashLimit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Next Button */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setStep('reason')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#97144D] hover:bg-[#7a103e] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <span>Continue with Selected Policy</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 2: CUSTOMER CONTACT FORM */}
      {step === 'reason' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-6">
            <div className="flex flex-wrap items-center justify-between border-b border-slate-100 pb-3 gap-2">
              <div>
                <h2 className="text-base sm:text-lg font-bold font-['Outfit'] text-slate-900">
                  Step 2: Customer Contact Details
                </h2>
                <p className="text-xs text-slate-500">
                  Enter your contact details where official cancellation confirmation and docket will be dispatched
                </p>
              </div>
              <span className="text-xs font-mono font-bold text-[#97144D] bg-rose-50 border border-rose-200 px-3 py-1 rounded-lg">
                Policy ID: {selectedPolicy.membershipId}
              </span>
            </div>

            {/* 1. CUSTOMER CONTACT DETAILS FORM */}
            <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
                <Mail className="w-4 h-4 text-[#97144D]" />
                <span>Customer Contact & Email Notification Details</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {/* Full Name */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">
                    Customer Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="input-contact-name"
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Enter Cardholder Name"
                    className="w-full p-2.5 rounded-lg border border-slate-300 bg-white focus:outline-hidden focus:border-[#97144D] focus:ring-1 focus:ring-[#97144D]"
                  />
                </div>

                {/* Email Address (Target for notifications) */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 flex items-center justify-between">
                    <span>Email ID (Receipt will be sent here) <span className="text-rose-600">*</span></span>
                    <span className="text-[10px] text-emerald-700 font-semibold">Verified</span>
                  </label>
                  <div className="relative">
                    <input
                      id="input-contact-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="e.g. yourname@gmail.com"
                      className="w-full p-2.5 pl-8 rounded-lg border border-slate-300 bg-white focus:outline-hidden focus:border-[#97144D] focus:ring-1 focus:ring-[#97144D] font-medium"
                    />
                    <Mail className="w-4 h-4 text-slate-400 absolute left-2.5 top-3" />
                  </div>
                </div>

                {/* Mobile Number */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">
                    Registered Mobile Number <span className="text-rose-600">*</span>
                  </label>
                  <div className="flex gap-2">
                    <span className="p-2.5 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold shrink-0">+91</span>
                    <input
                      id="input-contact-phone"
                      type="tel"
                      maxLength={10}
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="9876543210"
                      className="w-full p-2.5 rounded-lg border border-slate-300 bg-white focus:outline-hidden focus:border-[#97144D] focus:ring-1 focus:ring-[#97144D]"
                    />
                  </div>
                </div>

                {/* Alternate / WhatsApp Number */}
                <div className="space-y-1">
                  <label className="font-bold text-slate-700 block">
                    Alternate Contact / WhatsApp Number (Optional)
                  </label>
                  <input
                    id="input-contact-alt-phone"
                    type="tel"
                    maxLength={10}
                    value={altPhone}
                    onChange={(e) => setAltPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter secondary phone"
                    className="w-full p-2.5 rounded-lg border border-slate-300 bg-white focus:outline-hidden focus:border-[#97144D] focus:ring-1 focus:ring-[#97144D]"
                  />
                </div>
              </div>

              {/* Notification Toggles */}
              <div className="pt-2 border-t border-slate-200/80 flex flex-wrap gap-4 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyViaEmail}
                    onChange={(e) => setNotifyViaEmail(e.target.checked)}
                    className="text-[#97144D] focus:ring-[#97144D] rounded"
                  />
                  <span className="text-slate-700 font-medium">Send detailed cancellation receipt & ticket slip to <strong>{contactEmail}</strong></span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notifyViaWhatsapp}
                    onChange={(e) => setNotifyViaWhatsapp(e.target.checked)}
                    className="text-[#97144D] focus:ring-[#97144D] rounded"
                  />
                  <span className="text-slate-700 font-medium">Send instant status updates on WhatsApp</span>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setStep('details')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Back to Policy Selection
              </button>

              <button
                onClick={() => setStep('forfeiture')}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#97144D] hover:bg-[#7a103e] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <span>Review Benefit Forfeiture</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: BENEFIT FORFEITURE & WARNING REVIEW */}
      {step === 'forfeiture' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-rose-50 border border-rose-200">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-rose-900 font-['Outfit']">
                  Important: Protection Benefits Will Cease Immediately
                </h3>
                <p className="text-xs text-rose-700">
                  Please review the protection shield features you will forfeit upon deactivating this membership.
                </p>
              </div>
            </div>

            {/* Benefit Loss Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1">
                <div className="flex items-center gap-2 text-rose-600 font-bold">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>₹{selectedPolicy.coverageAmount.toLocaleString('en-IN')} Zero Fraud Liability</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6 leading-relaxed">
                  You will no longer have secondary insurance cover for unauthorized ATM skimming, POS counterfeiting, or online phishing attacks.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1">
                <div className="flex items-center gap-2 text-rose-600 font-bold">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Single-Call Multi-Bank Blocking</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6 leading-relaxed">
                  The facility to block all your bank cards (Axis + other bank cards) in a single phone call will be deactivated.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1">
                <div className="flex items-center gap-2 text-rose-600 font-bold">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>₹{selectedPolicy.emergencyCashLimit.toLocaleString('en-IN')} Emergency Travel Advance</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6 leading-relaxed">
                  24x7 worldwide emergency hotel bill clearance and return flight booking assistance will terminate immediately.
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-1">
                <div className="flex items-center gap-2 text-rose-600 font-bold">
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Free SIM & Document Replacement</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-6 leading-relaxed">
                  Assistance with lost PAN, driving license, and instant SIM card block / replacement will no longer be available.
                </p>
              </div>
            </div>

            {/* Acknowledgment Checkbox */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={acknowledgedRisks}
                  onChange={(e) => setAcknowledgedRisks(e.target.checked)}
                  className="mt-0.5 text-[#97144D] focus:ring-[#97144D] rounded"
                />
                <div className="text-xs">
                  <span className="font-bold text-slate-900 block">
                    I understand and confirm that I want to proceed with permanent deactivation
                  </span>
                  <span className="text-slate-500 text-[11px] block mt-0.5">
                    I authorize Axis Bank & CPP India to terminate policy membership <strong className="text-slate-800 font-mono">{selectedPolicy.membershipId}</strong> and cancel the linked auto-debit e-mandate.
                  </span>
                </div>
              </label>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setStep('reason')}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                Back to Contact Details
              </button>

              <button
                disabled={!acknowledgedRisks}
                onClick={handleSendOtp}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold shadow-xs transition-all ${
                  acknowledgedRisks
                    ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-md cursor-pointer'
                    : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                }`}
              >
                <Lock className="w-4 h-4" />
                <span>Generate OTP to Authorize Cancellation</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 4: 2-FACTOR OTP AUTHENTICATION */}
      {step === 'otp' && (
        <div className="space-y-6 max-w-xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs text-center space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[#97144D] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h2 className="text-lg font-bold font-['Outfit'] text-slate-900">
                Authorize CPP Cancellation
              </h2>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                Enter the 6-digit high-security verification code dispatched to your registered mobile number <strong className="text-slate-800">+91 ••••••4210</strong>
              </p>
            </div>

            {/* Policy badge in OTP */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs inline-flex items-center gap-3">
              <span className="text-slate-500">Cancelling:</span>
              <span className="font-bold text-slate-800">{selectedPolicy.planName}</span>
              <span className="font-mono text-slate-500">({selectedPolicy.membershipId})</span>
            </div>

            {/* OTP Input */}
            <div className="space-y-3">
              <input
                id="input-cpp-deactivate-otp"
                type="text"
                maxLength={6}
                value={otpValue}
                onChange={(e) => setOtpValue(e.target.value.replace(/\D/g, ''))}
                placeholder="• • • • • •"
                className="w-48 mx-auto text-center font-mono text-2xl tracking-widest py-2.5 px-4 rounded-xl border border-slate-300 focus:outline-hidden focus:border-[#97144D] focus:ring-2 focus:ring-[#97144D]/20"
              />

              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <Clock className="w-3.5 h-3.5" />
                <span>Resend OTP in 0:24s</span>
                <button
                  type="button"
                  onClick={() => setOtpValue('489201')}
                  className="font-bold text-[#97144D] hover:underline ml-1 cursor-pointer"
                >
                  Resend
                </button>
              </div>
            </div>

            {/* Confirm Button */}
            <div className="pt-2 space-y-2">
              <button
                id="btn-confirm-cpp-deactivation"
                disabled={isSubmitting || otpValue.length < 6}
                onClick={handleConfirmDeactivation}
                className={`w-full py-3 rounded-xl text-xs font-bold shadow-md transition-all flex items-center justify-center gap-2 ${
                  isSubmitting || otpValue.length < 6
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-rose-600 hover:bg-rose-700 text-white cursor-pointer'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <RotateCcw className="w-4 h-4 animate-spin" />
                    <span>Revoking Policy & Mandate...</span>
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4" />
                    <span>Confirm & Deactivate CPP Policy</span>
                  </>
                )}
              </button>

              <button
                onClick={() => setStep('forfeiture')}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                Cancel & Go Back
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 5: SUCCESS CONFIRMATION & SLIP */}
      {step === 'success' && generatedSr && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
            
            {/* Header Success Status */}
            <div className="text-center space-y-2 pb-4 border-b border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">
                CPP Deactivation Request Submitted Successfully
              </h2>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Your Card Protection Plan deactivation order has been received. Your recurring mandate is revoked and official confirmation has been sent to your registered email & phone.
              </p>
            </div>

            {/* Official Acknowledgment Receipt */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#97144D]" />
                  <span className="text-xs font-bold text-slate-800">Deactivation Acknowledgment Summary</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  Resolution in Progress
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Service Request (SR) Number</span>
                  <span className="font-mono font-bold text-slate-900 text-sm">{generatedSr.srNumber}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">Customer Name & Phone</span>
                  <span className="font-bold text-slate-900">{contactName} (+91 {contactPhone})</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">Registered Notification Email</span>
                  <span className="font-bold text-emerald-700">{contactEmail}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">Cancelled Policy Membership ID</span>
                  <span className="font-mono font-bold text-slate-900">{selectedPolicy.membershipId}</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">Card Ending</span>
                  <span className="font-bold text-slate-800">{selectedPolicy.cardName} (•••• {selectedPolicy.cardLast4})</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">NPCI e-Mandate Status</span>
                  <span className="font-bold text-rose-700">Cancelled / Revoked ({selectedPolicy.autoDebitMandateId})</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">Estimated Completion</span>
                  <span className="font-bold text-slate-800">Within 24 to 48 Hours</span>
                </div>

                <div>
                  <span className="text-[10px] text-slate-400 block">Confirmation Channel</span>
                  <span className="font-bold text-emerald-700">Email & SMS Dispatched</span>
                </div>
              </div>
            </div>

            {/* Email Dispatch Confirmation Alert Box */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-xs">
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span>Official Confirmation Slip Dispatched to Email</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 bg-white px-2 py-0.5 rounded border border-emerald-300">
                  Delivered to: {contactEmail}
                </span>
              </div>

              <p className="text-xs text-emerald-900/80 leading-relaxed">
                A complete copy of this cancellation docket, reference token, and e-mandate revocation timestamp has been successfully sent to <strong className="text-emerald-950 font-semibold">{contactEmail}</strong>.
              </p>

              {emailSentAlert && (
                <div className="text-xs font-semibold text-emerald-800 bg-emerald-100 p-2 rounded-lg flex items-center gap-1.5 animate-fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Email re-sent successfully to {contactEmail}! Check your inbox and spam/promotions folder.</span>
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowEmailPreview(!showEmailPreview)}
                  className="text-xs font-bold text-[#97144D] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <span>{showEmailPreview ? 'Hide Email Message Slip' : 'Preview Dispatched Email Message'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleResendEmail}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  Resend to {contactEmail}
                </button>
              </div>

              {/* Render Full Email Preview Box */}
              {showEmailPreview && (
                <div className="mt-3 bg-white rounded-xl border border-slate-200 p-4 text-xs space-y-3 font-sans shadow-inner">
                  <div className="border-b border-slate-100 pb-2 text-[11px] text-slate-500 space-y-0.5">
                    <div><strong>From:</strong> Axis Bank Card Services &lt;no-reply@axisbank.com&gt;</div>
                    <div><strong>To:</strong> {contactName} &lt;{contactEmail}&gt;</div>
                    <div><strong>Subject:</strong> Confirmation: Card Protection Plan (CPP) Deactivation Request #{generatedSr.srNumber}</div>
                  </div>

                  <div className="space-y-2 text-slate-700 leading-relaxed">
                    <p>Dear <strong>{contactName}</strong>,</p>
                    <p>
                      This is to confirm that your request for cancellation of <strong>{selectedPolicy.planName}</strong> (Membership ID: <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">{selectedPolicy.membershipId}</code>) linked to your Axis Bank Credit Card ending with <strong>•••• {selectedPolicy.cardLast4}</strong> has been logged successfully under Service Request <strong>{generatedSr.srNumber}</strong>.
                    </p>
                    <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 space-y-1 text-[11px]">
                      <div>• <strong>Auto-Debit Mandate Revoked:</strong> {selectedPolicy.autoDebitMandateId}</div>
                      <div>• <strong>Request Status:</strong> Deactivation Initiated & Mandate Cancelled</div>
                      <div>• <strong>Turnaround Time:</strong> 24 to 48 Business Hours</div>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Warm regards,<br />
                      <strong>Axis Bank Customer Support & Card Protection Cell</strong><br />
                      Helpline: 1800 419 5959 | service@cppindia.com
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintSlip}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download / Print Receipt</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={onOpenTrackRequest}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  Track SR Status
                </button>

                <button
                  onClick={onBackToOverview}
                  className="px-5 py-2.5 rounded-xl bg-[#97144D] hover:bg-[#7a103e] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Helpful FAQ & Direct Support Footer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Support Direct Contacts Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm font-['Outfit']">
            <PhoneCall className="w-4 h-4 text-[#97144D]" />
            <span>Dedicated CPP Customer Care Helpdesk</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Need urgent assistance or want to cancel over the phone? Contact CPP India or Axis Bank 24x7 helpline:
          </p>
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600">CPP India Toll-Free:</span>
              <a href="tel:18004194092" className="font-bold text-[#97144D]">1800 419 4092</a>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600">Axis Credit Card Helpline:</span>
              <a href="tel:18004195959" className="font-bold text-[#97144D]">1800 419 5959</a>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-100">
              <span className="text-slate-600">Email Support:</span>
              <a href="mailto:service@cppindia.com" className="font-bold text-indigo-700">service@cppindia.com</a>
            </div>
          </div>
        </div>

        {/* Cancellation FAQ Highlights */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-sm font-['Outfit']">
            <HelpCircle className="w-4 h-4 text-[#97144D]" />
            <span>Frequently Asked Questions</span>
          </div>
          
          <div className="space-y-2.5 text-xs text-slate-600">
            <div>
              <strong className="text-slate-800 block">How long does deactivation take?</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Deactivation requests are processed within 24 to 48 banking hours. E-mandate debits stop immediately.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-slate-800 block">Will my credit card stay active?</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Yes, deactivating CPP only removes the insurance addon. Your credit card limit and features remain 100% active.
              </p>
            </div>

            <div className="pt-2 border-t border-slate-100">
              <strong className="text-slate-800 block">How does the refund get credited?</strong>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Approved refunds are credited directly as a payment reversal on your next credit card billing statement.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
