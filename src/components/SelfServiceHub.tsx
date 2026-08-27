import React, { useState } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck,
  KeyRound, 
  Sliders, 
  FileText, 
  Calculator, 
  Compass, 
  Gift, 
  Lock, 
  Unlock, 
  PhoneCall, 
  CheckCircle2, 
  ArrowRight, 
  CreditCard, 
  AlertTriangle, 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp,
  Download,
  Check,
  Shield
} from 'lucide-react';
import { AXIS_CARDS } from '../data/cardsData';
import { CARD_FAQS } from '../data/faqData';
import { TabType } from './Header';

interface SelfServiceHubProps {
  onOpenCardModal: () => void;
  onOpenDisputeModal: () => void;
  onOpenLimitModal: () => void;
  onOpenPinModal: () => void;
  onOpenAdvisoryModal: () => void;
  onOpenTrackModal: () => void;
  onOpenCppModal: (mode: 'activate' | 'deactivate') => void;
  setActiveTab: (tab: TabType) => void;
}

export const SelfServiceHub: React.FC<SelfServiceHubProps> = ({
  onOpenCardModal,
  onOpenDisputeModal,
  onOpenLimitModal,
  onOpenPinModal,
  onOpenAdvisoryModal,
  onOpenTrackModal,
  onOpenCppModal,
  setActiveTab
}) => {
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const [statementSuccess, setStatementSuccess] = useState(false);

  const quickServices = [
    {
      id: 'block',
      title: 'Instant Card Block',
      subtitle: 'Lost, stolen or compromised card',
      icon: ShieldAlert,
      color: 'bg-red-50 text-red-700 hover:border-red-300',
      iconBg: 'bg-red-100 text-red-700',
      action: onOpenCardModal
    },
    {
      id: 'pin',
      title: 'Green PIN Reset',
      subtitle: 'Generate new 4-digit card PIN',
      icon: KeyRound,
      color: 'bg-amber-50 text-amber-900 hover:border-amber-300',
      iconBg: 'bg-amber-100 text-amber-800',
      action: onOpenPinModal
    },
    {
      id: 'limit',
      title: 'Limit Enhancement',
      subtitle: 'Boost limit & improve CIBIL score',
      icon: Sliders,
      color: 'bg-emerald-50 text-emerald-900 hover:border-emerald-300',
      iconBg: 'bg-emerald-100 text-emerald-800',
      action: onOpenLimitModal
    },
    {
      id: 'dispute',
      title: 'Dispute Transaction',
      subtitle: 'RBI Zero Liability chargeback',
      icon: FileText,
      color: 'bg-rose-50 text-[#97144D] hover:border-rose-300',
      iconBg: 'bg-rose-100 text-[#97144D]',
      action: onOpenDisputeModal
    },
    {
      id: 'cpp',
      title: 'Card Protection Plan (CPP)',
      subtitle: 'Fraud & unauthorized loss shield',
      icon: ShieldCheck,
      color: 'bg-indigo-50 text-indigo-900 hover:border-indigo-300',
      iconBg: 'bg-indigo-100 text-indigo-700',
      action: () => onOpenCppModal('activate')
    },
    {
      id: 'emi',
      title: 'Convert to EMI',
      subtitle: 'Installments on ₹2,500+ spends',
      icon: Calculator,
      color: 'bg-blue-50 text-blue-900 hover:border-blue-300',
      iconBg: 'bg-blue-100 text-blue-700',
      action: () => setActiveTab('emi')
    },
    {
      id: 'rewards',
      title: 'EDGE Rewards & Miles',
      subtitle: 'Calculate points & voucher value',
      icon: Gift,
      color: 'bg-purple-50 text-purple-900 hover:border-purple-300',
      iconBg: 'bg-purple-100 text-purple-700',
      action: () => setActiveTab('rewards')
    },
    {
      id: 'lounges',
      title: 'Airport Lounge Access',
      subtitle: 'Check terminal privileges',
      icon: Compass,
      color: 'bg-cyan-50 text-cyan-900 hover:border-cyan-300',
      iconBg: 'bg-cyan-100 text-cyan-700',
      action: () => setActiveTab('lounges')
    },
    {
      id: 'statement',
      title: 'e-Statement Download',
      subtitle: 'Instant PDF statement dispatch',
      icon: Download,
      color: 'bg-slate-50 text-slate-900 hover:border-slate-300',
      iconBg: 'bg-slate-200 text-slate-700',
      action: () => {
        setStatementSuccess(true);
        setTimeout(() => setStatementSuccess(false), 4000);
      }
    }
  ];

  const filteredFaqs = CARD_FAQS;

  return (
    <div className="space-y-8">
      {/* Statement dispatch notification */}
      {statementSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center justify-between text-xs text-emerald-900 shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              <strong>e-Statement Dispatched! </strong>
              Your latest password-protected credit card e-Statement has been emailed to your registered email address.
            </span>
          </div>
          <button onClick={() => setStatementSuccess(false)} className="text-emerald-700 hover:text-emerald-900 font-bold">Dismiss</button>
        </div>
      )}

      {/* Hero Welcome & Quick Portal Overview */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-[#97144D] text-white p-6 sm:p-10 shadow-xl border border-slate-800">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-rose-200 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Axis Bank Card Services</span>
          </div>

          <h1 className="font-['Outfit'] text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
            Manage Your Cards & Services Instantly
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Block lost cards in seconds, manage daily transaction limits, generate Green PIN, calculate EDGE rewards, and file RBI-compliant chargebacks safely.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              id="hero-btn-manage-card"
              onClick={onOpenCardModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#97144D] hover:bg-[#b0175a] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Card Controls & Limits</span>
            </button>

            <button
              id="hero-btn-dispute"
              onClick={onOpenDisputeModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 backdrop-blur-xs transition-all cursor-pointer"
            >
              <ShieldAlert className="w-4 h-4 text-rose-300" />
              <span>Report Unauthorized Charge</span>
            </button>

            <button
              id="hero-btn-advisory"
              onClick={onOpenAdvisoryModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-amber-200 hover:text-white text-xs font-medium transition-colors"
            >
              <span>Cyber Safety Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#97144D]/40 to-transparent pointer-events-none" />
      </div>

      {/* Primary Action Tiles Grid & CPP Service */}
      <div id="instant-card-self-service-actions" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-lg font-bold font-['Outfit'] text-slate-900">Instant Card Actions</h2>
            <p className="text-xs text-slate-500">Perform essential card services securely without waiting in queue</p>
          </div>
          <button
            onClick={onOpenTrackModal}
            className="text-xs font-bold text-[#97144D] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Track Existing SR</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Dedicated Card Protection Plan (CPP) Option Card */}
        <div 
          id="card-protection-plan-option"
          className="bg-gradient-to-br from-white via-indigo-50/30 to-rose-50/40 rounded-2xl border border-indigo-100 p-5 sm:p-6 shadow-xs transition-all hover:border-indigo-200 space-y-4"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-['Outfit'] font-bold text-base sm:text-lg text-slate-900">
                    Card Protection Plan (CPP)
                  </h3>
                  <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-100">
                    Comprehensive Fraud Shield
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                  Activate or deactivate your Card Protection Plan to protect your credit card from unauthorized transactions, fraud risks, theft, and misuse with enhanced security coverage.
                </p>
              </div>
            </div>

            {/* 2 Buttons: Activate CPP & Deactivate CPP */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 self-start md:self-center">
              <button
                id="btn-activate-cpp"
                onClick={() => onOpenCppModal('activate')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#97144D] hover:bg-[#7a103e] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Activate CPP</span>
              </button>

              <button
                id="btn-deactivate-cpp"
                onClick={() => setActiveTab('cpp-deactivate')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-300 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <span>Deactivate CPP</span>
              </button>
            </div>
          </div>

          {/* Quick Security Coverage Badges */}
          <div className="pt-3 border-t border-indigo-100/60 grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Up to ₹3,00,000 Zero Fraud Liability</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>1-Call Multi-Bank Card Blocking</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Emergency Cash & Ticket Assistance</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {quickServices.map((srv) => {
            const Icon = srv.icon;
            return (
              <button
                key={srv.id}
                id={`btn-service-${srv.id}`}
                onClick={srv.action}
                className={`p-4 sm:p-5 rounded-2xl border border-slate-200/80 bg-white hover:shadow-md transition-all text-left flex flex-col justify-between group cursor-pointer ${srv.color}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${srv.iconBg} transition-transform group-hover:scale-110`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-colors" />
                </div>
                <div>
                  <h3 className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-[#97144D] transition-colors">{srv.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{srv.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Axis Popular Card Portfolio Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold font-['Outfit'] text-slate-900">Axis Bank Card Portfolio & Features</h2>
            <p className="text-xs text-slate-500">Explore cashback, travel perks, and fee structures across credit card variants</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {AXIS_CARDS.slice(0, 6).map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs hover:border-[#97144D]/40 transition-all flex flex-col justify-between space-y-4 group"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#97144D] bg-rose-50 px-2 py-0.5 rounded">
                      {card.category}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 mt-1.5">{card.name}</h3>
                  </div>
                  {card.badge && (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full shrink-0">
                      {card.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600 font-medium">{card.tagline}</p>
              </div>

              {/* Realistic Card Mockup Visual */}
              <div className={`p-4 rounded-xl bg-gradient-to-br ${card.gradient} text-white shadow-md space-y-3`}>
                <div className="flex justify-between items-center text-[10px] text-slate-300">
                  <span className="font-bold tracking-wider">AXIS BANK</span>
                  <span>Contactless NFC</span>
                </div>
                <div className="text-xs font-mono tracking-widest text-slate-200">•••• •••• •••• 4892</div>
                <div className="flex justify-between items-end text-[10px] text-slate-300">
                  <span>RAJESH KUMAR</span>
                  <span className="font-mono">08/29</span>
                </div>
              </div>

              {/* Key Features */}
              <div className="space-y-1.5 text-xs text-slate-600">
                {card.features.slice(0, 2).map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-[11px] leading-tight">{feat}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium text-[11px]">{card.annualFee.split('(')[0]}</span>
                <button
                  onClick={() => setActiveTab('rewards')}
                  className="font-bold text-[#97144D] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>Estimate Rewards</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comprehensive Categorized FAQs */}
      <div id="faq-section" className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
              <HelpCircle className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold font-['Outfit'] text-slate-900">Frequently Asked Questions</h2>
              <p className="text-xs text-slate-500">Official guidance for card activation, PIN, disputes, and security</p>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {filteredFaqs.map((faq) => {
            const isExpanded = expandedFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="border border-slate-200 rounded-xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setExpandedFaqId(isExpanded ? null : faq.id)}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#97144D]">
                      {faq.category}
                    </span>
                    <h3 className="font-semibold text-xs sm:text-sm text-slate-900">{faq.question}</h3>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 bg-slate-50/70 border-t border-slate-100 text-xs text-slate-700 leading-relaxed space-y-3">
                    <p>{faq.answer}</p>
                    {faq.relatedService === 'block' && (
                      <button
                        onClick={onOpenCardModal}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#97144D] hover:underline"
                      >
                        <span>Open Instant Card Block Center</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {faq.relatedService === 'pin' && (
                      <button
                        onClick={onOpenPinModal}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#97144D] hover:underline"
                      >
                        <span>Open PIN Generator Walkthrough</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {faq.relatedService === 'dispute' && (
                      <button
                        onClick={onOpenDisputeModal}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#97144D] hover:underline"
                      >
                        <span>Launch Transaction Dispute Form</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {faq.relatedService === 'phishing-advisory' && (
                      <button
                        onClick={onOpenAdvisoryModal}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#97144D] hover:underline"
                      >
                        <span>Read Cyber Security Checklist</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
