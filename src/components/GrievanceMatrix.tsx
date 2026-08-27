import React from 'react';
import { FileText, PhoneCall, Mail, Building2, Globe, ShieldCheck, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

export const GrievanceMatrix: React.FC = () => {
  const levels = [
    {
      level: 'Level 1',
      title: 'Branch / Phone Banking / Online Helpdesk',
      turnaround: 'Resolution within 7 Working Days',
      description: 'First point of contact for all credit & debit card inquiries, billing questions, and operational requests.',
      contacts: [
        { label: 'Toll-Free Helpline', value: '1800 419 5959 / 1860 419 5555' },
        { label: 'Customer Email', value: 'customer.service@axisbank.com' },
        { label: 'SMS Service', value: 'SMS "HELP" to 5676782' }
      ]
    },
    {
      level: 'Level 2',
      title: 'Circle / Regional Nodal Officer (CNO)',
      turnaround: 'Resolution within 10 Working Days',
      description: 'If you are not satisfied with Level 1 resolution within 7 days, escalate directly to the Circle Nodal Officer.',
      contacts: [
        { label: 'North Circle (Delhi/NCR)', value: 'nodal.delhi@axisbank.com' },
        { label: 'West Circle (Mumbai/Pune)', value: 'nodal.mumbai@axisbank.com' },
        { label: 'South Circle (BLR/Chennai/HYD)', value: 'nodal.south@axisbank.com' },
        { label: 'East Circle (Kolkata/NE)', value: 'nodal.east@axisbank.com' }
      ]
    },
    {
      level: 'Level 3',
      title: 'Principal Nodal Officer (PNO)',
      turnaround: 'Resolution within 10 Working Days',
      description: 'Apex grievance redressal authority of Axis Bank Limited.',
      contacts: [
        { label: 'Officer Name', value: 'Mr. Principal Nodal Officer' },
        { label: 'Direct Email', value: 'pno@axisbank.com' },
        { label: 'Address', value: 'Axis House, C-2, Wadia International Centre, P.B. Marg, Worli, Mumbai - 400025' }
      ]
    },
    {
      level: 'Level 4',
      title: 'Reserve Bank of India (RBI) Ombudsman',
      turnaround: 'Reserve Bank - Integrated Ombudsman Scheme, 2021',
      description: 'If the complaint is not resolved within 30 days from the initial complaint date, or you are unsatisfied with the bank\'s final response.',
      contacts: [
        { label: 'Online CMS Portal', value: 'https://cms.rbi.org.in' },
        { label: 'RBI Toll-Free', value: '14448 (9:30 AM to 5:15 PM)' },
        { label: 'Email', value: 'crpc@rbi.org.in' }
      ]
    }
  ];

  return (
    <div id="grievance-matrix-section" className="space-y-6">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="p-2 rounded-lg bg-rose-50 text-[#97144D]">
            <FileText className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-xl font-bold font-['Outfit'] text-slate-900">Customer Grievance & Escalation Matrix</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              RBI-mandated 4-tier transparent escalation structure for swift complaint resolution.
            </p>
          </div>
        </div>
      </div>

      {/* Escalation Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {levels.map((item, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 hover:border-[#97144D]/40 transition-all">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#97144D] bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100">
                  {item.level}
                </span>
                <h3 className="font-bold text-base text-slate-900 mt-2">{item.title}</h3>
              </div>
            </div>

            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-100 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{item.turnaround}</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>

            <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
              {item.contacts.map((c, cIdx) => (
                <div key={cIdx} className="flex flex-col sm:flex-row sm:items-center justify-between text-slate-700">
                  <span className="text-slate-400 text-[11px] font-medium">{c.label}:</span>
                  <span className="font-semibold text-slate-900">{c.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
