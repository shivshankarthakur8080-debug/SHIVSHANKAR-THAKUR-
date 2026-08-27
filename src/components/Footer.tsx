import React from 'react';
import { ShieldCheck, PhoneCall, Mail, AlertTriangle, ExternalLink } from 'lucide-react';
import { TabType } from './Header';
import { AxisLogo } from './AxisLogo';

interface FooterProps {
  setActiveTab: (tab: TabType) => void;
  onOpenAdvisory: () => void;
  onInstantBlock: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenAdvisory, onInstantBlock }) => {
  return (
    <footer id="portal-footer" className="bg-slate-950 text-slate-400 text-xs border-t border-slate-800 mt-12">
      {/* Top Security & Support Numbers strip */}
      <div className="border-b border-slate-900 bg-slate-900/60 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-950/60 text-rose-400 flex items-center justify-center shrink-0 border border-rose-900/40">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400">24x7 Card Customer Care</div>
              <div className="text-white font-bold font-mono text-sm">1800 419 5959</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-950/60 text-red-400 flex items-center justify-center shrink-0 border border-red-900/40">
              <PhoneCall className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400">National Cyber Helpline</div>
              <div className="text-white font-bold font-mono text-sm">1930 (Toll Free)</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-950/60 text-blue-400 flex items-center justify-center shrink-0 border border-blue-900/40">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Principal Nodal Officer</div>
              <div className="text-white font-semibold text-xs truncate">pno@axisbank.com</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/60 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-900/40">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] text-slate-400">RBI Zero Liability</div>
              <div className="text-white font-semibold text-xs">100% Fraud Protection</div>
            </div>
          </div>

        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand & Mission */}
        <div className="space-y-3">
          <AxisLogo theme="white" size="md" />
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Axis Bank Customer Services. Manage cards, enhance limits, calculate rewards, and report disputes per RBI regulations.
          </p>
        </div>

        {/* Quick Self-Service Links */}
        <div className="space-y-2">
          <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Quick Card Services</h4>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={onInstantBlock} className="hover:text-white transition-colors cursor-pointer">
                Instant Card Block & Hotlisting
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('controls')} className="hover:text-white transition-colors cursor-pointer">
                Card Controls & Limits Toggle
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('dispute')} className="hover:text-white transition-colors cursor-pointer">
                Dispute Unauthorized Transaction
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('limit')} className="hover:text-white transition-colors cursor-pointer">
                Credit Limit Enhancement Request
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('cpp-deactivate')} className="hover:text-white transition-colors cursor-pointer text-rose-300">
                Deactivate Card Protection Plan (CPP)
              </button>
            </li>
          </ul>
        </div>

        {/* Tools & Calculators */}
        <div className="space-y-2">
          <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Calculators & Tools</h4>
          <ul className="space-y-1.5 text-[11px]">
            <li>
              <button onClick={() => setActiveTab('rewards')} className="hover:text-white transition-colors cursor-pointer">
                EDGE Rewards & Miles Calculator
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('emi')} className="hover:text-white transition-colors cursor-pointer">
                Transaction to EMI Converter
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('lounges')} className="hover:text-white transition-colors cursor-pointer">
                Airport Lounge Access Directory
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('grievance')} className="hover:text-white transition-colors cursor-pointer">
                4-Tier Grievance Matrix
              </button>
            </li>
          </ul>
        </div>

        {/* Security Alert & Safe Banking */}
        <div className="space-y-2">
          <h4 className="font-bold text-white uppercase text-[11px] tracking-wider">Safe Banking Advisory</h4>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Never share your 6-digit OTP, CVV, Card Expiry, or NetBanking password with anyone, including bank staff.
          </p>
          <button
            onClick={onOpenAdvisory}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-300 hover:text-rose-200 underline cursor-pointer"
          >
            <span>Learn How to Spot Phishing Scams</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

      </div>

      {/* Regulatory Copyright & Safe Domain Notice */}
      <div className="border-t border-slate-900 py-4 px-4 bg-black/40 text-[10px] text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            © {new Date().getFullYear()} Axis Bank Limited. Regd. Office: \'Trishul\', 3rd Floor, Opposite Samartheshwar Temple, Law Garden, Ellisbridge, Ahmedabad 380006.
          </div>
          <div className="flex items-center gap-3">
            <span>Official Portal: <strong>www.axisbank.com</strong></span>
            <span>CIN: L65110GJ1993PLC020769</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
