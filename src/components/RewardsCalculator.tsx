import React, { useState } from 'react';
import { AXIS_CARDS } from '../data/cardsData';
import { Gift, Plane, ShoppingBag, Utensils, Zap, Sparkles, ArrowRight, ShieldCheck, Check } from 'lucide-react';

export const RewardsCalculator: React.FC = () => {
  const [selectedCardId, setSelectedCardId] = useState('flipkart-axis');
  const [onlineShopping, setOnlineShopping] = useState(15000);
  const [foodAndDining, setFoodAndDining] = useState(6000);
  const [utilityBills, setUtilityBills] = useState(5000);
  const [travelSpends, setTravelSpends] = useState(8000);
  const [otherSpends, setOtherSpends] = useState(10000);

  const selectedCard = AXIS_CARDS.find(c => c.id === selectedCardId) || AXIS_CARDS[0];

  // Dynamic reward calculation based on card rules
  let monthlyCashback = 0;
  let rewardPoints = 0;
  let rewardUnit = '₹ Cashback';

  if (selectedCard.id === 'flipkart-axis') {
    monthlyCashback = (onlineShopping * 0.05) + (foodAndDining * 0.04) + (travelSpends * 0.04) + (utilityBills * 0.015) + (otherSpends * 0.015);
    rewardPoints = Math.round(monthlyCashback);
  } else if (selectedCard.id === 'axis-ace') {
    monthlyCashback = (utilityBills * 0.05) + (foodAndDining * 0.04) + (onlineShopping * 0.02) + (travelSpends * 0.02) + (otherSpends * 0.02);
    rewardPoints = Math.round(monthlyCashback);
  } else if (selectedCard.id === 'axis-magnus') {
    // Magnus: 12 points per 200 normal, 35 per 200 on Travel EDGE
    const normalSpends = onlineShopping + foodAndDining + utilityBills + otherSpends;
    const ptsNormal = (normalSpends / 200) * 12;
    const ptsTravel = (travelSpends / 200) * 35;
    rewardPoints = Math.round(ptsNormal + ptsTravel);
    monthlyCashback = Math.round(rewardPoints * 0.40); // voucher equivalent
    rewardUnit = 'EDGE Points (₹' + monthlyCashback.toLocaleString('en-IN') + ' Voucher Value)';
  } else if (selectedCard.id === 'axis-atlas') {
    // Atlas: 5 miles per 100 on travel, 2 miles per 100 on others
    const otherTotal = onlineShopping + foodAndDining + utilityBills + otherSpends;
    const travelMiles = (travelSpends / 100) * 5;
    const otherMiles = (otherTotal / 100) * 2;
    rewardPoints = Math.round(travelMiles + otherMiles);
    monthlyCashback = Math.round(rewardPoints * 2); // 1 mile = ~₹2 value in airline partner transfers
    rewardUnit = 'EDGE Miles (' + (rewardPoints * 2) + ' Partner Airline Miles)';
  } else if (selectedCard.id === 'axis-airtel') {
    monthlyCashback = (utilityBills * 0.25) + (foodAndDining * 0.10) + (onlineShopping * 0.10) + (travelSpends * 0.01) + (otherSpends * 0.01);
    rewardPoints = Math.round(monthlyCashback);
  } else {
    // Default
    monthlyCashback = (onlineShopping + foodAndDining + utilityBills + travelSpends + otherSpends) * 0.02;
    rewardPoints = Math.round(monthlyCashback * 2);
  }

  const annualSavings = Math.round(monthlyCashback * 12);
  const totalMonthlySpend = onlineShopping + foodAndDining + utilityBills + travelSpends + otherSpends;

  return (
    <div id="rewards-calculator-section" className="space-y-6">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
                <Gift className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">EDGE Rewards & Cashback Estimator</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Select your Axis Card and input your typical monthly spend to calculate total savings, miles & vouchers.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-600">Select Card:</span>
            <select
              value={selectedCardId}
              onChange={(e) => setSelectedCardId(e.target.value)}
              className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 focus:outline-none focus:border-[#97144D] cursor-pointer"
            >
              {AXIS_CARDS.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Spend Input Sliders */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-500">Monthly Spending Breakdown</span>
            <span className="text-xs font-bold text-slate-800">
              Total Monthly: <strong className="text-[#97144D] font-mono">₹{totalMonthlySpend.toLocaleString('en-IN')}</strong>
            </span>
          </div>

          {/* Online Shopping */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <ShoppingBag className="w-3.5 h-3.5 text-blue-600" />
                Online Shopping (Flipkart, Myntra, Amazon)
              </span>
              <span className="font-mono font-bold text-slate-900">₹{onlineShopping.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100000"
              step="1000"
              value={onlineShopping}
              onChange={(e) => setOnlineShopping(Number(e.target.value))}
              className="w-full accent-[#97144D]"
            />
          </div>

          {/* Dining & Food Delivery */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <Utensils className="w-3.5 h-3.5 text-amber-600" />
                Dining, Swiggy & Zomato
              </span>
              <span className="font-mono font-bold text-slate-900">₹{foodAndDining.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max="50000"
              step="500"
              value={foodAndDining}
              onChange={(e) => setFoodAndDining(Number(e.target.value))}
              className="w-full accent-[#97144D]"
            />
          </div>

          {/* Utilities & Bills */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <Zap className="w-3.5 h-3.5 text-emerald-600" />
                Electricity, Gas, DTH & Mobile Recharges
              </span>
              <span className="font-mono font-bold text-slate-900">₹{utilityBills.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max="40000"
              step="500"
              value={utilityBills}
              onChange={(e) => setUtilityBills(Number(e.target.value))}
              className="w-full accent-[#97144D]"
            />
          </div>

          {/* Travel & Flights */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <Plane className="w-3.5 h-3.5 text-indigo-600" />
                Flights, Hotels & Holiday Bookings
              </span>
              <span className="font-mono font-bold text-slate-900">₹{travelSpends.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max="150000"
              step="2000"
              value={travelSpends}
              onChange={(e) => setTravelSpends(Number(e.target.value))}
              className="w-full accent-[#97144D]"
            />
          </div>

          {/* Other spends */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <Gift className="w-3.5 h-3.5 text-purple-600" />
                Retail, Grocery & Other Spends
              </span>
              <span className="font-mono font-bold text-slate-900">₹{otherSpends.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100000"
              step="1000"
              value={otherSpends}
              onChange={(e) => setOtherSpends(Number(e.target.value))}
              className="w-full accent-[#97144D]"
            />
          </div>
        </div>

        {/* Right: Reward Projection Card */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-[#97144D] text-white p-6 rounded-2xl shadow-xl space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold text-rose-300 uppercase tracking-wider">PROJECTED BENEFIT</span>
                <h3 className="font-['Outfit'] font-bold text-lg text-white">{selectedCard.name}</h3>
              </div>
              <span className="text-xs bg-white/10 px-2.5 py-1 rounded-full text-white/90 font-medium">
                {selectedCard.category}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-white/10">
              <div>
                <span className="text-[11px] text-slate-400 block">MONTHLY REWARD</span>
                <span className="text-xl sm:text-2xl font-bold font-mono text-emerald-400">
                  ₹{Math.round(monthlyCashback).toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-slate-300 block">{rewardUnit}</span>
              </div>
              <div>
                <span className="text-[11px] text-slate-400 block">ESTIMATED ANNUAL VALUE</span>
                <span className="text-xl sm:text-2xl font-bold font-mono text-rose-200">
                  ₹{annualSavings.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-slate-300 block">Per Calendar Year</span>
              </div>
            </div>

            {/* Key Card Privileges */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Included Perks:</span>
              <ul className="text-xs text-slate-200 space-y-1.5">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{selectedCard.loungeAccess}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{selectedCard.rewardRate}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Annual Fee: {selectedCard.annualFee}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
