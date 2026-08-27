import React, { useState } from 'react';
import { Header, TabType } from './components/Header';
import { SelfServiceHub } from './components/SelfServiceHub';
import { RewardsCalculator } from './components/RewardsCalculator';
import { EmiCalculator } from './components/EmiCalculator';
import { LoungeAccessFinder } from './components/LoungeAccessFinder';
import { GrievanceMatrix } from './components/GrievanceMatrix';
import { CardManagementModal } from './components/CardManagementModal';
import { DisputeResolutionModal } from './components/DisputeResolutionModal';
import { LimitEnhancementModal } from './components/LimitEnhancementModal';
import { PinGenerationModal } from './components/PinGenerationModal';
import { CppModal } from './components/CppModal';
import { DeactivateCppPage } from './components/DeactivateCppPage';
import { TrackRequestModal } from './components/TrackRequestModal';
import { PhishingAdvisoryModal } from './components/PhishingAdvisoryModal';
import { Footer } from './components/Footer';
import { ServiceRequest } from './types';
import { Lock, Sliders, ShieldAlert, KeyRound, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Modals state
  const [isCardModalOpen, setIsCardModalOpen] = useState(false);
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState(false);
  const [isLimitModalOpen, setIsLimitModalOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isCppModalOpen, setIsCppModalOpen] = useState(false);
  const [cppInitialMode, setCppInitialMode] = useState<'activate' | 'deactivate'>('activate');
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [isAdvisoryModalOpen, setIsAdvisoryModalOpen] = useState(false);

  const handleOpenCpp = (mode: 'activate' | 'deactivate') => {
    setCppInitialMode(mode);
    setIsCppModalOpen(true);
  };

  // Initial realistic Service Requests
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>([
    {
      id: 'sr-init-1',
      srNumber: 'SR-AXIS-LIM-489201',
      type: 'Limit Enhancement',
      cardLast4: '4892',
      customerName: 'Rajesh Kumar',
      date: '2025-02-24',
      status: 'In Review',
      description: 'Requested limit enhancement from ₹1,20,000 to ₹2,50,000 based on updated income documentation.',
      estimatedResolution: '2-3 Business Days',
      updates: [
        { date: '24 Feb, 09:30 AM', message: 'Application received and verified by Core Banking System.' },
        { date: '24 Feb, 02:15 PM', message: 'CIBIL score check verified successfully (785 Score).' }
      ]
    },
    {
      id: 'sr-init-2',
      srNumber: 'SR-AXIS-DSP-334912',
      type: 'Transaction Dispute',
      cardLast4: '9102',
      customerName: 'Rajesh Kumar',
      date: '2025-02-20',
      status: 'Resolution in Progress',
      description: 'Dispute filed for ₹3,499 duplicate debit at Swiggy Online. Merchant retrieval underway.',
      estimatedResolution: '5-7 Business Days',
      updates: [
        { date: '20 Feb, 11:00 AM', message: 'Dispute registered under Chargeback Code 4834.' },
        { date: '22 Feb, 04:45 PM', message: 'Temporary shadow credit of ₹3,499 provided to customer account.' }
      ]
    }
  ]);

  const handleAddServiceRequest = (newSr: ServiceRequest) => {
    setServiceRequests(prev => [newSr, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-[#97144D] selection:text-white">
      {/* Official Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:py-8">
        {activeTab === 'overview' && (
          <SelfServiceHub
            onOpenCardModal={() => setIsCardModalOpen(true)}
            onOpenDisputeModal={() => setIsDisputeModalOpen(true)}
            onOpenLimitModal={() => setIsLimitModalOpen(true)}
            onOpenPinModal={() => setIsPinModalOpen(true)}
            onOpenAdvisoryModal={() => setIsAdvisoryModalOpen(true)}
            onOpenTrackModal={() => setIsTrackModalOpen(true)}
            onOpenCppModal={handleOpenCpp}
            setActiveTab={setActiveTab}
          />
        )}

        {activeTab === 'controls' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
                  <Lock className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">Card Controls & Limit Permissions</h2>
                  <p className="text-xs text-slate-500">Toggle domestic, international, contactless, and ATM usage channels</p>
                </div>
              </div>
              <button
                onClick={() => setIsCardModalOpen(true)}
                className="px-4 py-2 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Open Interactive Switchboard
              </button>
            </div>
            
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-[#97144D] flex items-center justify-center mx-auto">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Manage Real-Time Security Settings</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                You can configure channel switches (Online, Tap & Pay, ATM, International) or trigger a temporary lock / permanent hotlisting.
              </p>
              <button
                onClick={() => setIsCardModalOpen(true)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl shadow-md transition-all cursor-pointer"
              >
                Launch Card Controls
              </button>
            </div>
          </div>
        )}

        {activeTab === 'dispute' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
                  <ShieldAlert className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">Transaction Dispute & Chargeback Hub</h2>
                  <p className="text-xs text-slate-500">Contest unauthorized charges, duplicate billing, or failed ATM cash withdrawals</p>
                </div>
              </div>
              <button
                onClick={() => setIsDisputeModalOpen(true)}
                className="px-4 py-2 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl shadow-xs transition-all cursor-pointer"
              >
                File New Dispute
              </button>
            </div>

            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-[#97144D] flex items-center justify-center mx-auto">
                <ShieldAlert className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">RBI Zero Liability Dispute Form</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Step-by-step guided wizard to record merchant details, dispute reasons, attach evidence, and receive a formal tracking Service Request.
              </p>
              <button
                onClick={() => setIsDisputeModalOpen(true)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl shadow-md transition-all cursor-pointer"
              >
                Start Dispute Wizard
              </button>
            </div>
          </div>
        )}

        {activeTab === 'limit' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
                  <Sliders className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">Credit Limit Enhancement Portal</h2>
                  <p className="text-xs text-slate-500">Check pre-approved eligibility and request spending limit upgrades</p>
                </div>
              </div>
              <button
                onClick={() => setIsLimitModalOpen(true)}
                className="px-4 py-2 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl shadow-xs transition-all cursor-pointer"
              >
                Apply for Limit Increase
              </button>
            </div>

            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-rose-50 text-[#97144D] flex items-center justify-center mx-auto">
                <Sliders className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-lg text-slate-900">Boost Your Spending Power & CIBIL Score</h3>
              <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
                Calculate credit utilization benefits and submit your limit enhancement application directly to the underwriting team.
              </p>
              <button
                onClick={() => setIsLimitModalOpen(true)}
                className="px-6 py-2.5 text-xs font-bold text-white bg-[#97144D] hover:bg-[#7a103e] rounded-xl shadow-md transition-all cursor-pointer"
              >
                Check Limit Eligibility
              </button>
            </div>
          </div>
        )}

        {activeTab === 'cpp-deactivate' && (
          <DeactivateCppPage
            onBackToOverview={() => setActiveTab('overview')}
            onSubmitCppDeactivation={(newSr) => {
              handleAddServiceRequest(newSr);
            }}
            onOpenTrackRequest={() => setIsTrackModalOpen(true)}
          />
        )}

        {activeTab === 'rewards' && <RewardsCalculator />}
        {activeTab === 'emi' && <EmiCalculator />}
        {activeTab === 'lounges' && <LoungeAccessFinder />}
        {activeTab === 'grievance' && <GrievanceMatrix />}
        
        {activeTab === 'faq' && (
          <SelfServiceHub
            onOpenCardModal={() => setIsCardModalOpen(true)}
            onOpenDisputeModal={() => setIsDisputeModalOpen(true)}
            onOpenLimitModal={() => setIsLimitModalOpen(true)}
            onOpenPinModal={() => setIsPinModalOpen(true)}
            onOpenAdvisoryModal={() => setIsAdvisoryModalOpen(true)}
            onOpenTrackModal={() => setIsTrackModalOpen(true)}
            onOpenCppModal={handleOpenCpp}
            setActiveTab={setActiveTab}
          />
        )}
      </main>

      {/* Modals */}
      <CardManagementModal
        isOpen={isCardModalOpen}
        onClose={() => setIsCardModalOpen(false)}
        onBlockSuccess={(newSr) => {
          handleAddServiceRequest(newSr);
          setIsTrackModalOpen(true);
        }}
      />

      <DisputeResolutionModal
        isOpen={isDisputeModalOpen}
        onClose={() => setIsDisputeModalOpen(false)}
        onSubmitDispute={(newSr) => {
          handleAddServiceRequest(newSr);
        }}
      />

      <LimitEnhancementModal
        isOpen={isLimitModalOpen}
        onClose={() => setIsLimitModalOpen(false)}
        onSubmitLimitRequest={(newSr) => {
          handleAddServiceRequest(newSr);
        }}
      />

      <PinGenerationModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
      />

      <CppModal
        isOpen={isCppModalOpen}
        onClose={() => setIsCppModalOpen(false)}
        initialMode={cppInitialMode}
        onSubmitCppRequest={(newSr) => {
          handleAddServiceRequest(newSr);
          setIsTrackModalOpen(true);
        }}
      />

      <TrackRequestModal
        isOpen={isTrackModalOpen}
        onClose={() => setIsTrackModalOpen(false)}
        serviceRequests={serviceRequests}
      />

      <PhishingAdvisoryModal
        isOpen={isAdvisoryModalOpen}
        onClose={() => setIsAdvisoryModalOpen(false)}
      />

      {/* Official Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenAdvisory={() => setIsAdvisoryModalOpen(true)}
        onInstantBlock={() => setIsCardModalOpen(true)}
      />
    </div>
  );
}
