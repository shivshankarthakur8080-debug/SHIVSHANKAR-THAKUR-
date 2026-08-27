import React, { useState } from 'react';
import { 
  X, 
  Search, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  CreditCard, 
  FileText, 
  ShieldAlert, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { ServiceRequest } from '../types';

interface TrackRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceRequests: ServiceRequest[];
}

export const TrackRequestModal: React.FC<TrackRequestModalProps> = ({
  isOpen,
  onClose,
  serviceRequests
}) => {
  const [searchSr, setSearchSr] = useState('');
  const [selectedSr, setSelectedSr] = useState<ServiceRequest | null>(
    serviceRequests.length > 0 ? serviceRequests[0] : null
  );

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchSr.trim().toUpperCase();
    const found = serviceRequests.find(sr => sr.srNumber.toUpperCase() === query || sr.srNumber.includes(query));
    if (found) {
      setSelectedSr(found);
    } else {
      // Mock generated lookup for demo inquiries
      const mockFound: ServiceRequest = {
        id: 'mock-1',
        srNumber: query || 'SR-AXIS-GEN-77192',
        type: 'Transaction Dispute',
        cardLast4: '4892',
        customerName: 'Rajesh Kumar',
        date: new Date().toISOString().split('T')[0],
        status: 'In Review',
        description: 'Customer inquiry under investigation with Axis Bank merchant settlement desk.',
        estimatedResolution: '3-5 Business Days',
        updates: [
          { date: 'Today, 10:15 AM', message: 'Service Request registered in Core Banking System.' },
          { date: 'Today, 11:30 AM', message: 'Assigned to Senior Card Support Executive for verification.' }
        ]
      };
      setSelectedSr(mockFound);
    }
  };

  const getStatusBadge = (status: ServiceRequest['status']) => {
    switch (status) {
      case 'Completed':
        return <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Completed</span>;
      case 'In Review':
      case 'Resolution in Progress':
        return <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {status}</span>;
      case 'Received':
        return <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Received</span>;
      default:
        return <span className="bg-slate-100 text-slate-800 text-xs font-bold px-2.5 py-1 rounded-full">{status}</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="track-request-modal"
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#97144D] to-[#7a103e] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4 text-rose-200" />
            </div>
            <div>
              <h2 className="font-['Outfit'] font-bold text-lg">Service Request (SR) Tracker</h2>
              <p className="text-xs text-rose-100/80">Track live status of disputes, card blocks, limit requests & inquiries</p>
            </div>
          </div>
          <button
            id="btn-close-track-modal"
            onClick={onClose}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Search SR */}
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchSr}
                onChange={(e) => setSearchSr(e.target.value)}
                placeholder="Enter SR Number (e.g. SR-AXIS-DSP-33491 or SR-AXIS-LIM-98241)"
                className="w-full pl-9.5 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono font-bold text-slate-800 focus:outline-none focus:border-[#97144D]"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl transition-all shadow-xs cursor-pointer"
            >
              Track
            </button>
          </form>

          {/* Recent SRs in session */}
          {serviceRequests.length > 0 && (
            <div className="space-y-2">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Your Recent Active Requests ({serviceRequests.length})</span>
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {serviceRequests.map((sr) => (
                  <button
                    key={sr.id}
                    onClick={() => setSelectedSr(sr)}
                    className={`p-2.5 rounded-xl border text-left shrink-0 w-48 transition-all cursor-pointer ${
                      selectedSr?.id === sr.id
                        ? 'border-[#97144D] bg-rose-50/70 ring-1 ring-[#97144D]'
                        : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="text-[11px] font-mono font-bold text-[#97144D]">{sr.srNumber}</div>
                    <div className="text-xs font-bold text-slate-800 truncate">{sr.type}</div>
                    <div className="text-[10px] text-slate-500 mt-1">{sr.status} • {sr.date}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SR Detail Card */}
          {selectedSr ? (
            <div className="border border-slate-200 rounded-2xl p-5 bg-white space-y-5 shadow-xs">
              <div className="flex items-start justify-between pb-4 border-b border-slate-100 gap-3">
                <div>
                  <div className="text-xs text-slate-500 font-mono">SERVICE REQUEST NUMBER</div>
                  <div className="text-lg font-bold font-mono text-[#97144D]">{selectedSr.srNumber}</div>
                  <div className="text-xs font-semibold text-slate-700 mt-0.5">{selectedSr.type} • Card ending with {selectedSr.cardLast4}</div>
                </div>
                <div>{getStatusBadge(selectedSr.status)}</div>
              </div>

              {/* Progress Bar Timeline */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Lifecycle Progress</span>
                  <span className="text-emerald-700">Target ETA: {selectedSr.estimatedResolution}</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-[#97144D] h-full rounded-full transition-all duration-500"
                    style={{
                      width: selectedSr.status === 'Completed' ? '100%' : selectedSr.status === 'Resolution in Progress' ? '70%' : selectedSr.status === 'In Review' ? '40%' : '20%'
                    }}
                  />
                </div>
              </div>

              {/* Details & Summary */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1 text-xs text-slate-700">
                <span className="font-bold text-slate-900 block">Case Summary:</span>
                <p className="leading-relaxed">{selectedSr.description}</p>
              </div>

              {/* Detailed Activity Logs */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-slate-900 block">Activity Log & Audit Trail</span>
                <div className="space-y-3 border-l-2 border-slate-200 ml-2 pl-4">
                  {selectedSr.updates.map((update, idx) => (
                    <div key={idx} className="relative">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#97144D] absolute -left-[21.5px] top-1 ring-4 ring-white" />
                      <div className="text-[11px] font-semibold text-slate-500">{update.date}</div>
                      <div className="text-xs text-slate-800 font-medium mt-0.5">{update.message}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="py-8 text-center text-slate-400 space-y-2">
              <FileText className="w-8 h-8 mx-auto text-slate-300" />
              <p className="text-xs">Enter a Service Request number above or submit a new service to track.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
