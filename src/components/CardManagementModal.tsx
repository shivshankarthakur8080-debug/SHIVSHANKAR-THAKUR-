import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Unlock, 
  ShieldAlert, 
  Globe, 
  ShoppingCart, 
  Radio, 
  Landmark, 
  CheckCircle2, 
  AlertCircle,
  Smartphone,
  Info
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface CardManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBlockSuccess: (sr: ServiceRequest) => void;
}

export const CardManagementModal: React.FC<CardManagementModalProps> = ({
  isOpen,
  onClose,
  onBlockSuccess
}) => {
  const [selectedCard, setSelectedCard] = useState('4892');
  const [isLocked, setIsLocked] = useState(false);
  const [onlineUsage, setOnlineUsage] = useState(true);
  const [tapAndPay, setTapAndPay] = useState(true);
  const [atmWithdrawal, setAtmWithdrawal] = useState(true);
  const [internationalUsage, setInternationalUsage] = useState(false);
  const [dailyLimit, setDailyLimit] = useState(75000);
  
  // Permanent block flow
  const [isBlockingMode, setIsBlockingMode] = useState(false);
  const [blockReason, setBlockReason] = useState<'lost' | 'stolen' | 'damaged' | 'fraud'>('lost');
  const [reissueRequested, setReissueRequested] = useState(true);
  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleToggleLock = () => {
    const nextState = !isLocked;
    setIsLocked(nextState);
    setActionNotice(
      nextState 
        ? 'Card temporarily locked. All transactions will be declined until unlocked.' 
        : 'Card unlocked successfully. All enabled channels are now active.'
    );
    setTimeout(() => setActionNotice(null), 4000);
  };

  const handlePermanentBlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const srNumber = `SR-AXIS-BLK-${Math.floor(100000 + Math.random() * 900000)}`;
    const newSr: ServiceRequest = {
      id: Date.now().toString(),
      srNumber,
      type: 'Card Block',
      cardLast4: selectedCard,
      customerName: 'Verified Cardholder',
      date: new Date().toISOString().split('T')[0],
      status: 'Completed',
      description: `Permanent hotlisting due to ${blockReason}. ${reissueRequested ? 'Replacement card dispatch initiated.' : 'No replacement requested.'}`,
      estimatedResolution: 'Immediate (Completed)',
      updates: [
        { date: new Date().toLocaleString(), message: `Card ending with ${selectedCard} has been permanently blocked across Visa/Mastercard networks.` },
        { date: new Date().toLocaleString(), message: reissueRequested ? 'New card will be dispatched to your registered communication address within 3-5 business days.' : 'Card deactivated.' }
      ]
    };

    onBlockSuccess(newSr);
    setIsBlockingMode(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="card-management-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#97144D] to-[#7a103e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <Lock className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Card Controls & Security Center</h2>
              <p className="text-xs text-rose-100/80">Manage real-time limits, switches, or block your card</p>
            </div>
          </div>
          <button
            id="btn-close-card-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback alert if any */}
        {actionNotice && (
          <div className="bg-emerald-50 border-b border-emerald-100 px-6 py-2.5 flex items-center gap-2 text-emerald-800 text-xs font-medium animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionNotice}</span>
          </div>
        )}

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {!isBlockingMode ? (
            <>
              {/* Card Selector Card Preview */}
              <div className="relative rounded-xl p-5 bg-gradient-to-br from-slate-900 via-slate-800 to-[#97144D]/70 text-white shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-['Outfit'] font-bold tracking-wide text-sm text-white">CARD SERVICES</span>
                    <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full text-white/90">Credit Card</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      isLocked ? 'bg-amber-500/30 text-amber-200 border border-amber-400/40' : 'bg-emerald-500/30 text-emerald-200 border border-emerald-400/40'
                    }`}>
                      {isLocked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                      {isLocked ? 'Temporarily Locked' : 'Active & Protected'}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 mb-6">
                  <div className="text-xs text-slate-300 font-mono">CARD NUMBER</div>
                  <div className="text-lg sm:text-xl font-mono tracking-widest text-slate-100 flex items-center gap-2">
                    <span>••••</span>
                    <span>••••</span>
                    <span>••••</span>
                    <select
                      id="select-card-last4"
                      value={selectedCard}
                      onChange={(e) => setSelectedCard(e.target.value)}
                      aria-label="Select card number"
                      className="bg-black/40 border border-white/20 rounded px-2 py-0.5 text-sm text-white focus:outline-none cursor-pointer"
                    >
                      <option value="4892">4892 (Flipkart Axis)</option>
                      <option value="9102">9102 (Axis Ace)</option>
                      <option value="3319">3319 (Axis Magnus)</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 pt-2 border-t border-white/10">
                  <div>
                    <span className="block text-[10px] text-slate-400">CARDHOLDER</span>
                    <span className="font-semibold text-white">RAJESH KUMAR</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400">VALID THRU</span>
                    <span className="font-semibold text-white">08/29</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400">AVAILABLE LIMIT</span>
                    <span className="font-bold text-emerald-300">₹1,85,000</span>
                  </div>
                </div>
              </div>

              {/* Temporary Instant Lock Button */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <div className="font-semibold text-sm text-slate-900 flex items-center gap-1.5">
                    {isLocked ? <Lock className="w-4 h-4 text-amber-600" /> : <Unlock className="w-4 h-4 text-emerald-600" />}
                    <span>Instant Temporary Card Lock</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Temporarily pause all transactions without cancelling your card. Unlock anytime in 1 tap.
                  </p>
                </div>
                <button
                  id="btn-toggle-temp-lock"
                  onClick={handleToggleLock}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all shadow-xs cursor-pointer ${
                    isLocked 
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                      : 'bg-amber-600 hover:bg-amber-700 text-white'
                  }`}
                >
                  {isLocked ? 'Unlock Card' : 'Lock Card Now'}
                </button>
              </div>

              {/* Channel Controls (Domestic / International / E-com / NFC / ATM) */}
              <div className="space-y-3">
                <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500">Channel Level Permissions (RBI Compliant)</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Online / E-commerce */}
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-slate-900">Online / E-Commerce</div>
                        <div className="text-[11px] text-slate-500">Amazon, Flipkart, Swiggy</div>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={onlineUsage} 
                        onChange={(e) => setOnlineUsage(e.target.checked)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#97144D]"></div>
                    </label>
                  </div>

                  {/* Tap & Pay / Contactless */}
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#97144D] flex items-center justify-center">
                        <Radio className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-slate-900">Contactless (NFC)</div>
                        <div className="text-[11px] text-slate-500">Tap & Pay up to ₹5,000</div>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={tapAndPay} 
                        onChange={(e) => setTapAndPay(e.target.checked)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#97144D]"></div>
                    </label>
                  </div>

                  {/* ATM Cash Withdrawal */}
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <Landmark className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-slate-900">ATM Cash Advance</div>
                        <div className="text-[11px] text-slate-500">ATM machine cash withdrawal</div>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={atmWithdrawal} 
                        onChange={(e) => setAtmWithdrawal(e.target.checked)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#97144D]"></div>
                    </label>
                  </div>

                  {/* International Transactions */}
                  <div className="p-3.5 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                        <Globe className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-slate-900">International Usage</div>
                        <div className="text-[11px] text-slate-500">Foreign merchants & portals</div>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={internationalUsage} 
                        onChange={(e) => setInternationalUsage(e.target.checked)}
                        className="sr-only peer" 
                      />
                      <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#97144D]"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Per-Day Spending Limit Slider */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-slate-800">Daily Per-Transaction Limit Cap</div>
                    <div className="text-[11px] text-slate-500">Decline single transactions above this threshold</div>
                  </div>
                  <div className="text-sm font-bold text-[#97144D] font-mono bg-rose-50 px-2.5 py-1 rounded border border-rose-100">
                    ₹{dailyLimit.toLocaleString('en-IN')}
                  </div>
                </div>
                <input
                  id="slider-daily-limit"
                  type="range"
                  min="5000"
                  max="200000"
                  step="5000"
                  value={dailyLimit}
                  onChange={(e) => setDailyLimit(Number(e.target.value))}
                  className="w-full accent-[#97144D] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>₹5,000</span>
                  <span>₹1,00,000</span>
                  <span>₹2,00,000 (Max)</span>
                </div>
              </div>

              {/* Permanent Emergency Hotlisting Trigger */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <div className="text-xs text-slate-500">
                  Card stolen, lost, or compromised?
                </div>
                <button
                  id="btn-trigger-perm-block"
                  onClick={() => setIsBlockingMode(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-red-700 hover:text-red-800 bg-red-50 hover:bg-red-100 rounded-lg border border-red-200 transition-colors cursor-pointer"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Permanent Block & Reissue</span>
                </button>
              </div>
            </>
          ) : (
            /* Permanent Block Form Flow */
            <form onSubmit={handlePermanentBlockSubmit} className="space-y-5">
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <div className="text-xs text-red-800 space-y-1">
                  <div className="font-bold">Permanent Hotlisting Warning</div>
                  <p>
                    Blocking is irreversible. Once blocked, card ending with <strong>{selectedCard}</strong> will be permanently deactivated across all global networks.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Reason for Blocking *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'lost', label: 'Lost Card / Misplaced' },
                      { id: 'stolen', label: 'Stolen / Pickpocketed' },
                      { id: 'fraud', label: 'Fraud / Suspicious Activity' },
                      { id: 'damaged', label: 'Damaged Chip / Magstripe' }
                    ].map((reason) => (
                      <button
                        type="button"
                        key={reason.id}
                        onClick={() => setBlockReason(reason.id as any)}
                        className={`p-2.5 rounded-lg text-xs font-medium text-left border transition-all cursor-pointer ${
                          blockReason === reason.id
                            ? 'border-[#97144D] bg-rose-50 text-[#97144D] font-bold'
                            : 'border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        {reason.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Registered Mobile Number</label>
                  <input
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile number"
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
                  />
                  <span className="text-[10px] text-slate-400">Confirmation SMS & replacement tracking will be dispatched to this number.</span>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={reissueRequested}
                      onChange={(e) => setReissueRequested(e.target.checked)}
                      className="rounded text-[#97144D] focus:ring-[#97144D]"
                    />
                    <div className="text-xs">
                      <strong className="text-slate-800">Request New Replacement Card</strong>
                      <div className="text-slate-500 text-[11px]">Card will be delivered to your registered address within 3-5 days.</div>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsBlockingMode(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Back to Card Controls
                </button>
                <button
                  id="btn-confirm-permanent-block"
                  type="submit"
                  className="px-5 py-2.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-sm transition-all cursor-pointer"
                >
                  Confirm & Permanently Block Card
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
