import React, { useState } from 'react';
import { AIRPORT_LOUNGES } from '../data/faqData';
import { Plane, Search, Compass, ShieldCheck, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

export const LoungeAccessFinder: React.FC = () => {
  const [searchCity, setSearchCity] = useState('');
  const [selectedCardFilter, setSelectedCardFilter] = useState('All');

  const cardFilterOptions = ['All', 'Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select', 'My Zone', 'Airtel Axis'];

  const filteredLounges = AIRPORT_LOUNGES.filter(lounge => {
    const matchesCity = lounge.city.toLowerCase().includes(searchCity.toLowerCase()) || 
                        lounge.loungeName.toLowerCase().includes(searchCity.toLowerCase()) ||
                        lounge.terminal.toLowerCase().includes(searchCity.toLowerCase());
    const matchesCard = selectedCardFilter === 'All' || lounge.eligibleCards.includes(selectedCardFilter);
    return matchesCity && matchesCard;
  });

  return (
    <div id="lounge-finder-section" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
                <Compass className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">Airport Lounge Access & Terminal Directory</h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Check domestic & international lounge privileges across major airports in India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                placeholder="Search City or Airport (e.g. Delhi, BOM, BLR)..."
                className="pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-[#97144D]"
              />
            </div>
          </div>
        </div>

        {/* Card Filter Chips */}
        <div className="flex items-center gap-2 mt-4 overflow-x-auto pb-1 no-scrollbar text-xs">
          <span className="font-bold text-slate-500 shrink-0">Filter by Card:</span>
          {cardFilterOptions.map((opt) => (
            <button
              key={opt}
              onClick={() => setSelectedCardFilter(opt)}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all shrink-0 cursor-pointer ${
                selectedCardFilter === opt
                  ? 'bg-[#97144D] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      </div>

      {/* Swipe verification advisory notice */}
      <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-start gap-3 text-xs text-blue-900">
        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <strong>Lounge Entry Instructions: </strong>
          <span>
            Present your physical Axis Bank Credit Card and boarding pass at the lounge reception. A validation fee of <strong>₹2 (Visa/Mastercard)</strong> or <strong>₹25 (RuPay)</strong> will be temporarily debited and automatically reversed.
          </span>
        </div>
      </div>

      {/* Lounges List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLounges.map((lounge, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-[#97144D]/40 transition-all space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-xl bg-slate-100 text-slate-700">
                  <Plane className="w-4 h-4 text-[#97144D]" />
                </span>
                <div>
                  <h3 className="font-bold text-sm text-slate-900">{lounge.city}</h3>
                  <span className="text-[11px] text-slate-500 font-medium">{lounge.terminal}</span>
                </div>
              </div>
              <span className="text-[10px] font-bold bg-rose-50 text-[#97144D] px-2 py-0.5 rounded-full border border-rose-100">
                24x7 Access
              </span>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl space-y-1">
              <div className="text-[11px] font-mono text-slate-500">PARTNER LOUNGE</div>
              <div className="text-xs font-bold text-slate-800">{lounge.loungeName}</div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Eligible Cards:</span>
              <div className="flex flex-wrap gap-1.5">
                {lounge.eligibleCards.map((card, cIdx) => (
                  <span key={cIdx} className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                    {card}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
