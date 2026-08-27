import React, { useState } from 'react';
import { 
  X, 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  PhoneCall, 
  Globe, 
  Lock, 
  KeyRound, 
  FileWarning
} from 'lucide-react';

interface PhishingAdvisoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhishingAdvisoryModal: React.FC<PhishingAdvisoryModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'checklist' | 'examples' | 'report'>('checklist');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="phishing-advisory-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-700 via-rose-900 to-[#97144D] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-amber-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Safe Banking & Phishing Protection Advisory</h2>
              <p className="text-xs text-amber-100/90">How to identify genuine Axis Bank portals and stay secure</p>
            </div>
          </div>
          <button
            id="btn-close-advisory-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-2 flex items-center gap-2">
          {[
            { id: 'checklist', label: 'Golden Security Rules' },
            { id: 'examples', label: 'Spot Fake vs Real URLs' },
            { id: 'report', label: 'Report Cyber Crime (1930)' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#97144D] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {activeTab === 'checklist' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 leading-relaxed">
                  <strong>Axis Bank Never Requests Secrets: </strong>
                  Bank officials will NEVER call, SMS, or email you asking for your <strong>OTP, CVV, Card Expiry Date, ATM PIN, or NetBanking Password</strong>.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl border border-rose-100 bg-rose-50/50 space-y-2">
                  <div className="flex items-center gap-2 text-rose-700 font-bold text-xs">
                    <XCircle className="w-4 h-4 text-rose-600" />
                    <span>NEVER DO THIS</span>
                  </div>
                  <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                    <li>Never click links in SMS claiming "Card Blocked / KYC Expired / Reward points expiring".</li>
                    <li>Never share 6-digit OTP received for transaction verification.</li>
                    <li>Never download APK files or screen sharing apps (AnyDesk, TeamViewer, QuickSupport).</li>
                    <li>Never search customer care numbers on Google Images or random unverified sites.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-emerald-100 bg-emerald-50/50 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>ALWAYS DO THIS</span>
                  </div>
                  <ul className="text-[11px] text-slate-700 space-y-1.5 list-disc list-inside">
                    <li>Always check the URL starts strictly with <strong>https://www.axisbank.com</strong>.</li>
                    <li>Use only official 24x7 toll-free numbers: <strong>1800 419 5959</strong> or <strong>1860 419 5555</strong>.</li>
                    <li>Verify SMS headers start with <strong>AX-AXISBK</strong> or <strong>AD-AXISBK</strong>.</li>
                    <li>Set low daily limits for online transactions via Card Controls when not in active use.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'examples' && (
            <div className="space-y-4">
              <p className="text-xs text-slate-600">
                Fraudsters create lookalike domains on free cloud hosts to steal sensitive card details. Here is how you can spot the difference:
              </p>

              <div className="space-y-3">
                {/* Fake Phishing Example */}
                <div className="p-3.5 rounded-xl border border-red-200 bg-red-50/70 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span className="font-bold text-xs text-red-900 uppercase">Fake / Phishing Domain Example</span>
                    </div>
                    <span className="text-[10px] bg-red-200 text-red-800 px-2 py-0.5 rounded font-bold">DANGEROUS SCAM</span>
                  </div>
                  <div className="p-2 bg-white rounded border border-red-200 font-mono text-xs text-red-700 break-all">
                    https://helpaxiscardsupport.vercel.app/
                  </div>
                  <p className="text-[11px] text-red-900 leading-relaxed">
                    <strong>Why it is fake:</strong> Vercel is a third-party cloud hosting provider. Axis Bank never hosts official customer portals on <code>.vercel.app</code>, <code>.web.app</code>, <code>.glitch.me</code>, or <code>.firebaseapp.com</code>.
                  </p>
                </div>

                {/* Genuine Domain Example */}
                <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/70 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span className="font-bold text-xs text-emerald-900 uppercase">Official Axis Bank Domain</span>
                    </div>
                    <span className="text-[10px] bg-emerald-200 text-emerald-800 px-2 py-0.5 rounded font-bold">SECURE & VERIFIED</span>
                  </div>
                  <div className="p-2 bg-white rounded border border-emerald-200 font-mono text-xs text-emerald-800 break-all flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-emerald-600" />
                    <span>https://www.axisbank.com/support</span>
                  </div>
                  <p className="text-[11px] text-emerald-900 leading-relaxed">
                    <strong>Why it is genuine:</strong> Protected with EV SSL certificate issued directly to Axis Bank Limited, ending strictly in <code>.axisbank.com</code>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'report' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="font-bold text-xs text-slate-900 uppercase tracking-wider">How to Report Cyber Fraud in India</div>
                
                <div className="p-3 rounded-lg bg-red-600 text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <PhoneCall className="w-5 h-5" />
                    <div>
                      <div className="text-[11px] font-medium text-red-100">National Cyber Crime Helpline</div>
                      <div className="text-xl font-bold font-mono">1930 (Toll Free 24x7)</div>
                    </div>
                  </div>
                  <span className="text-xs bg-white/20 px-2.5 py-1 rounded-full font-semibold">Immediate Action</span>
                </div>

                <ol className="text-xs text-slate-700 space-y-2 list-decimal list-inside leading-relaxed">
                  <li><strong>Dial 1930 immediately</strong> within golden hours of unauthorized transaction to freeze funds in transit.</li>
                  <li>Block your card using our <strong>Instant Block Card</strong> button or SMS <code>BLOCK &lt;Last 4 digits&gt;</code> to <strong>5676782</strong>.</li>
                  <li>Register an official police cyber complaint online at <strong>cybercrime.gov.in</strong>.</li>
                  <li>File an official dispute with the Bank using our <strong>Dispute & Chargeback</strong> wizard with your police acknowledgement number.</li>
                </ol>
              </div>
            </div>
          )}

          <div className="flex justify-end pt-3 border-t border-slate-100">
            <button
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-lg shadow-sm transition-all cursor-pointer"
            >
              I Understand & Acknowledge
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
