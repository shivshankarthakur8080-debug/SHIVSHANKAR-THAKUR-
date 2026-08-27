export interface CardProduct {
  id: string;
  name: string;
  category: 'Cashback' | 'Travel & Luxury' | 'Shopping & Lifestyle' | 'Fuel & Utilities' | 'Entry Level';
  tagline: string;
  annualFee: string;
  joiningFee: string;
  rewardRate: string;
  welcomeBenefit: string;
  loungeAccess: string;
  gradient: string;
  textColor: string;
  accentColor: string;
  badge?: string;
  features: string[];
}

export interface ServiceRequest {
  id: string;
  srNumber: string;
  type: 'Card Block' | 'Limit Enhancement' | 'Transaction Dispute' | 'PIN Reset' | 'Statement Request' | 'EMI Conversion' | 'CPP Activation' | 'CPP Deactivation';
  cardLast4: string;
  customerName: string;
  date: string;
  status: 'Received' | 'In Review' | 'Resolution in Progress' | 'Completed' | 'Rejected';
  description: string;
  estimatedResolution: string;
  updates: { date: string; message: string }[];
}

export interface FAQItem {
  id: string;
  category: 'Card Activation & PIN' | 'Blocking & Security' | 'Limits & Upgrades' | 'Disputes & Billing' | 'Rewards & Lounges' | 'EMI & Payments';
  question: string;
  answer: string;
  relatedService?: string;
}

export interface DisputeFormState {
  cardLast4: string;
  holderName: string;
  mobileNumber: string;
  transactionDate: string;
  amount: string;
  merchantName: string;
  disputeReason: 'unauthorized_transaction' | 'duplicate_charge' | 'atm_cash_not_dispensed' | 'merchant_cancelled_no_refund' | 'incorrect_amount' | 'card_charged_cash_paid';
  description: string;
  cardBlocked: boolean;
}

export interface LimitRequestState {
  cardLast4: string;
  holderName: string;
  mobileNumber: string;
  currentLimit: number;
  requestedLimit: number;
  monthlyIncome: string;
  employmentType: 'Salaried' | 'Self Employed' | 'Professional';
  reason: 'High Upcoming Expenses' | 'Travel Plans' | 'Medical Emergency' | 'Better Credit Utilization';
}
