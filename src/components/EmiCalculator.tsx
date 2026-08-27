import React, { useState } from 'react';
import { Calculator, Calendar, Percent, CreditCard, CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';

export const EmiCalculator: React.FC = () => {
  const [transactionAmount, setTransactionAmount] = useState(35000);
  const [tenureMonths, setTenureMonths] = useState(12);
  const [annualInterestRate, setAnnualInterestRate] = useState(15);
  const [isNoCost, setIsNoCost] = useState(false);

  // EMI formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
  const effectiveRate = isNoCost ? 0 : annualInterestRate;
  const monthlyRate = effectiveRate / (12 * 100);
  
  let monthlyEmi = 0;
  if (monthlyRate === 0) {
    monthlyEmi = Math.round(transactionAmount / tenureMonths);
  } else {
    monthlyEmi = Math.round(
      (transactionAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) /
      (Math.pow(1 + monthlyRate, tenureMonths) - 1)
    );
  }

  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = isNoCost ? 0 : Math.max(0, totalPayment - transactionAmount);
  const processingFee = Math.round(Math.min(1500, Math.max(199, transactionAmount * 0.015)) * 1.18); // 1.5% + 18% GST

  return (
    <div id="emi-calculator-section" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
                <Calculator className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">Transaction to EMI Conversion Calculator</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Convert any settled credit card purchase of ₹2,500 or more into flexible monthly installments.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsNoCost(!isNoCost)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isNoCost
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {isNoCost ? '✓ 0% No Cost EMI Applied' : 'Toggle No Cost EMI'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sliders Form */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
          
          {/* Purchase Amount */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">Transaction / Purchase Amount</span>
              <span className="font-mono font-bold text-sm text-[#97144D] bg-rose-50 px-2.5 py-1 rounded border border-rose-100">
                ₹{transactionAmount.toLocaleString('en-IN')}
              </span>
            </div>
            <input
              type="range"
              min="2500"
              max="500000"
              step="2500"
              value={transactionAmount}
              onChange={(e) => setTransactionAmount(Number(e.target.value))}
              className="w-full accent-[#97144D]"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>₹2,500 (Min)</span>
              <span>₹2,50,000</span>
              <span>₹5,00,000 (Max)</span>
            </div>
          </div>

          {/* Tenure Selection */}
          <div className="space-y-3">
            <span className="font-bold text-xs text-slate-700 block">Choose Repayment Tenure (Months)</span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {[3, 6, 9, 12, 18, 24].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTenureMonths(t)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    tenureMonths === t
                      ? 'border-[#97144D] bg-rose-50 text-[#97144D] shadow-xs'
                      : 'border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {t} M
                </button>
              ))}
            </div>
          </div>

          {/* Annual Interest Rate */}
          {!isNoCost && (
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-700">Annual Interest Rate (% p.a.)</span>
                <span className="font-mono font-bold text-slate-900">{annualInterestRate}% p.a.</span>
              </div>
              <input
                type="range"
                min="12"
                max="24"
                step="0.5"
                value={annualInterestRate}
                onChange={(e) => setAnnualInterestRate(Number(e.target.value))}
                className="w-full accent-[#97144D]"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>12% (Special Promo)</span>
                <span>15% (Standard)</span>
                <span>24%</span>
              </div>
            </div>
          )}

          {/* Conversion steps */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs text-slate-600">
            <span className="font-bold text-slate-800 block">How to convert an existing purchase:</span>
            <ol className="list-decimal list-inside space-y-1">
              <li>Log in to <strong>Axis Mobile App</strong> &gt; <strong>Credit Cards</strong> &gt; <strong>Convert to EMI</strong>.</li>
              <li>Or send SMS <code>EMI &lt;Amount&gt;</code> to <strong>5676782</strong> within 20 days of transaction.</li>
            </ol>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#97144D] text-white p-6 rounded-2xl shadow-xl space-y-6">
            <div>
              <span className="text-[11px] font-bold text-rose-300 uppercase tracking-wider">MONTHLY INSTALLMENT</span>
              <div className="text-3xl font-bold font-mono text-white mt-1">
                ₹{monthlyEmi.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-300">/ month</span>
              </div>
              <div className="text-xs text-slate-300 mt-0.5">for {tenureMonths} monthly billing cycles</div>
            </div>

            <div className="space-y-3 py-3 border-y border-white/10 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-300">Principal Amount:</span>
                <span className="font-mono font-bold">₹{transactionAmount.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">Total Interest Payable:</span>
                <span className="font-mono font-bold text-amber-300">
                  {isNoCost ? '₹0 (Waived)' : `₹${totalInterest.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-300">One-time Processing Fee (incl. GST):</span>
                <span className="font-mono font-bold text-slate-200">₹{processingFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-white/10 text-sm">
                <span className="font-bold text-white">Total Outflow:</span>
                <span className="font-mono font-bold text-rose-200">
                  ₹{(totalPayment + processingFee).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-white/10 text-[11px] text-slate-200 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>No pre-closure penalty if closed after 3 EMI cycles via Axis Bank Phone Banking.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
