import React, { useState } from 'react';
import { 
  CreditCard, 
  ShieldAlert, 
  PhoneCall, 
  HelpCircle, 
  Sliders, 
  FileText, 
  Gift, 
  Calculator, 
  Compass, 
  Menu, 
  X, 
  Lock
} from 'lucide-react';
import { AxisLogo } from './AxisLogo';

export type TabType = 'overview' | 'cards' | 'controls' | 'dispute' | 'limit' | 'cpp-deactivate' | 'rewards' | 'emi' | 'lounges' | 'grievance' | 'faq';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onInstantBlock?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: TabType; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: CreditCard },
    { id: 'cpp-deactivate', label: 'Deactivate CPP', icon: ShieldAlert },
    { id: 'controls', label: 'Card Controls & Security', icon: Lock },
    { id: 'dispute', label: 'Dispute & Chargeback', icon: ShieldAlert },
    { id: 'limit', label: 'Limit Enhancement', icon: Sliders },
    { id: 'rewards', label: 'Rewards & Miles', icon: Gift },
    { id: 'emi', label: 'EMI Calculator', icon: Calculator },
    { id: 'lounges', label: 'Airport Lounges', icon: Compass },
    { id: 'grievance', label: 'Grievance Matrix', icon: FileText },
    { id: 'faq', label: 'Help & FAQs', icon: HelpCircle }
  ];

  return (
    <header id="main-portal-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Branding & Direct Contact Row */}
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Portal Identity */}
          <div className="flex items-center gap-3">
            <button 
              id="header-home-btn"
              onClick={() => setActiveTab('overview')}
              className="flex items-center group text-left cursor-pointer transition-transform hover:opacity-95"
              aria-label="Axis Bank Home"
            >
              <AxisLogo size="lg" />
            </button>
          </div>

          {/* Header Action Hub */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Mobile Menu Toggle */}
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Desktop Navigation Tabs */}
      <div className="hidden lg:block border-t border-slate-100 bg-slate-50/60 px-4">
        <div className="max-w-7xl mx-auto flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-tab-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#97144D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#97144D] hover:bg-rose-50/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#97144D]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#97144D] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 px-1">
            <span>24x7 Customer Care:</span>
            <a href="tel:18004195959" className="font-bold text-[#97144D] flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" /> 1800 419 5959
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
