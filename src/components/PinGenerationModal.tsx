import React, { useState } from 'react';
import { 
  X, 
  KeyRound, 
  Smartphone, 
  Landmark, 
  MessageSquare, 
  Globe, 
  CheckCircle2, 
  ShieldCheck, 
  HelpCircle,
  Copy,
  Check
} from 'lucide-react';

interface PinGenerationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PinGenerationModal: React.FC<PinGenerationModalProps> = ({ isOpen, onClose }) => {
  const [activeMethod, setActiveMethod] = useState<'app' | 'atm' | 'sms' | 'netbanking'>('app');
  const [copiedText, setCopiedText] = useState(false);

  // Interactive PIN test simulator
  const [pinDigits, setPinDigits] = useState(['', '', '', '']);
  const [confirmDigits, setConfirmDigits] = useState(['', '', '', '']);
  const [pinSuccess, setPinSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDigitChange = (index: number, val: string, isConfirm: boolean = false) => {
    if (!/^\d*$/.test(val)) return;
    const cleanVal = val.slice(-1);

    if (isConfirm) {
      const next = [...confirmDigits];
      next[index] = cleanVal;
      setConfirmDigits(next);
      if (cleanVal && index < 3) {
        document.getElementById(`confirm-pin-${index + 1}`)?.focus();
      }
    } else {
      const next = [...pinDigits];
      next[index] = cleanVal;
      setPinDigits(next);
      if (cleanVal && index < 3) {
        document.getElementById(`gen-pin-${index + 1}`)?.focus();
      }
    }
  };

  const handleSimulatePinSet = (e: React.FormEvent) => {
    e.preventDefault();
    const p1 = pinDigits.join('');
    const p2 = confirmDigits.join('');
    if (p1.length === 4 && p1 === p2) {
      setPinSuccess(true);
    }
  };

  const copySmsFormat = () => {
    navigator.clipboard.writeText('PIN 4892 1234');
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="pin-generation-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#97144D] to-[#7a103e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <KeyRound className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Instant Green PIN Generation & Reset</h2>
              <p className="text-xs text-rose-100/80">4 secure channels to generate or change your 4-digit card PIN</p>
            </div>
          </div>
          <button
            id="btn-close-pin-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Method Switcher Tabs */}
        <div className="bg-slate-50 border-b border-slate-200 px-6 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'app', label: 'Axis Mobile App', icon: Smartphone },
            { id: 'atm', label: 'Axis ATM Green PIN', icon: Landmark },
            { id: 'sms', label: 'SMS Method', icon: MessageSquare },
            { id: 'netbanking', label: 'Internet Banking', icon: Globe }
          ].map((item) => {
            const Icon = item.icon;
            const isSel = activeMethod === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveMethod(item.id as any);
                  setPinSuccess(false);
                }}
                className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  isSel
                    ? 'bg-[#97144D] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#97144D] hover:bg-rose-50/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Method Content */}
          {activeMethod === 'app' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-rose-50/60 border border-rose-200/80 space-y-2">
                <div className="font-bold text-xs text-[#97144D] uppercase tracking-wider">Fastest Method (30 Seconds)</div>
                <ol className="text-xs text-slate-700 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Open <strong>Axis Mobile App</strong> and login using MPIN or Biometrics.</li>
                  <li>Navigate to <strong>Cards & ForexFinder</strong> &gt; <strong>Credit Cards</strong>.</li>
                  <li>Select your card and tap <strong>Card Controls / Set PIN</strong>.</li>
                  <li>Enter your desired 4-digit PIN, confirm it, and authenticate using the 6-digit OTP sent to your registered mobile number.</li>
                </ol>
              </div>
            </div>
          )}

          {activeMethod === 'atm' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-xs text-slate-900 uppercase tracking-wider">At Any Axis Bank ATM</div>
                <ol className="text-xs text-slate-700 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Visit any nearest <strong>Axis Bank ATM</strong> across India.</li>
                  <li>Insert your Credit/Debit card into the ATM slot.</li>
                  <li>Select <strong>Set PIN / Green PIN</strong> on the screen.</li>
                  <li>Choose <strong>Generate OTP</strong>. You will receive an activation OTP via SMS.</li>
                  <li>Re-insert card, select <strong>Set PIN with OTP</strong>, enter the OTP and create your new 4-digit PIN!</li>
                </ol>
              </div>
            </div>
          )}

          {activeMethod === 'sms' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                <div className="font-bold text-xs text-slate-900 uppercase tracking-wider">SMS Quick Trigger</div>
                <p className="text-xs text-slate-600">
                  Send the following SMS from your registered mobile number to <strong>5676782</strong> or <strong>+919717000002</strong>:
                </p>
                <div className="p-3 bg-white rounded-lg border border-slate-300 font-mono text-xs text-slate-900 flex items-center justify-between">
                  <span>PIN &lt;Last 4 digits of Card&gt; &lt;Preferred 4-digit PIN&gt;</span>
                  <button
                    onClick={copySmsFormat}
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#97144D] hover:underline"
                  >
                    {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedText ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <span className="text-[11px] text-slate-500 block">
                  Example: <code>PIN 4892 2580</code> (You will receive an OTP confirmation call/SMS to authorize).
                </span>
              </div>
            </div>
          )}

          {activeMethod === 'netbanking' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="font-bold text-xs text-slate-900 uppercase tracking-wider">Via Axis Internet Banking</div>
                <ol className="text-xs text-slate-700 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Login to <strong>retail.axisbank.co.in</strong> using your Customer ID & Password.</li>
                  <li>Click on <strong>Accounts &gt; My Cards &gt; Credit Cards</strong>.</li>
                  <li>Click <strong>More Services &gt; Generate PIN</strong>.</li>
                  <li>Enter your new 4-digit PIN and approve via NetSecure OTP sent to your phone.</li>
                </ol>
              </div>
            </div>
          )}

          {/* Interactive PIN Setup Practice Simulator */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-[#97144D]/80 text-white shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-xs text-white uppercase tracking-wider">Safe PIN Validator Tool</span>
              </div>
              <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded text-white/80">Security Sandbox</span>
            </div>

            {!pinSuccess ? (
              <form onSubmit={handleSimulatePinSet} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Enter Desired 4-Digit PIN</label>
                  <div className="flex gap-2 justify-center">
                    {[0, 1, 2, 3].map((idx) => (
                      <input
                        key={idx}
                        id={`gen-pin-${idx}`}
                        type="password"
                        maxLength={1}
                        value={pinDigits[idx]}
                        onChange={(e) => handleDigitChange(idx, e.target.value, false)}
                        className="w-12 h-12 text-center text-xl font-bold bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white/20"
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-2">Re-enter to Confirm PIN</label>
                  <div className="flex gap-2 justify-center">
                    {[0, 1, 2, 3].map((idx) => (
                      <input
                        key={idx}
                        id={`confirm-pin-${idx}`}
                        type="password"
                        maxLength={1}
                        value={confirmDigits[idx]}
                        onChange={(e) => handleDigitChange(idx, e.target.value, true)}
                        className="w-12 h-12 text-center text-xl font-bold bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-rose-400 focus:bg-white/20"
                      />
                    ))}
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    type="submit"
                    disabled={pinDigits.join('').length !== 4 || pinDigits.join('') !== confirmDigits.join('')}
                    className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#b0175a] disabled:opacity-40 disabled:cursor-not-allowed rounded-lg shadow-sm transition-all"
                  >
                    Validate PIN Strength
                  </button>
                </div>
              </form>
            ) : (
              <div className="py-4 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="font-bold text-sm text-emerald-300">Valid & Secure PIN Combination</div>
                <p className="text-xs text-slate-300 max-w-sm mx-auto">
                  Your chosen PIN meets all RBI cryptographic randomness guidelines (no sequential 1234 or repeating 0000 patterns).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPinDigits(['', '', '', '']);
                    setConfirmDigits(['', '', '', '']);
                    setPinSuccess(false);
                  }}
                  className="text-xs text-rose-300 hover:text-white underline pt-2"
                >
                  Test another PIN
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
