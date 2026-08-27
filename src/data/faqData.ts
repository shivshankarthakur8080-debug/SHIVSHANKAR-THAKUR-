import { FAQItem } from '../types';

export const CARD_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Blocking & Security',
    question: 'How do I immediately block my lost or stolen Axis Bank card?',
    answer: 'You can immediately block your card in 3 ways: 1) Click the "Instant Block Card" button in this self-service portal, 2) Send SMS "BLOCK <Last 4 digits of Card>" to 5676782 from your registered mobile number, or 3) Call our 24x7 toll-free customer care at 1800-419-5959 / 1860-419-5555. You will receive an immediate reference number.',
    relatedService: 'block'
  },
  {
    id: 'faq-2',
    category: 'Blocking & Security',
    question: 'How can I identify genuine Axis Bank websites and avoid phishing fraud?',
    answer: 'Always verify the domain in the address bar ends strictly with .axisbank.com or .axisbank.in. Axis Bank NEVER uses personal domains, free hosting subdomains (e.g. .vercel.app, .firebaseapp.com, .glitch.me, .web.app), or asks for confidential credentials like CVV, ATM PIN, OTP, or NetBanking password over phone/email/links. If you suspect fraud, report immediately to Cyber Crime Helpline 1930.',
    relatedService: 'phishing-advisory'
  },
  {
    id: 'faq-3',
    category: 'Card Activation & PIN',
    question: 'How do I generate or reset my Credit Card Green PIN?',
    answer: 'You can generate your 4-digit PIN instantly through: 1) Axis Mobile App > Services > Credit Card > Set PIN, 2) Axis NetBanking > Credit Cards > Set/Reset PIN, or 3) Visit any Axis Bank ATM > Insert Card > Select Set PIN using OTP received on your registered mobile number.',
    relatedService: 'pin'
  },
  {
    id: 'faq-4',
    category: 'Limits & Upgrades',
    question: 'How can I request a Credit Card limit enhancement?',
    answer: 'Limit enhancement eligibility is evaluated based on your credit score, repayment track record, and income updates. You can submit a limit enhancement request via our self-service portal with your latest salary slips or ITR. Check the "Limit Enhancement" section to test your eligibility.',
    relatedService: 'limit'
  },
  {
    id: 'faq-5',
    category: 'Disputes & Billing',
    question: 'What should I do if I see an unauthorized charge on my card?',
    answer: 'Immediately block your card using the "Instant Block Card" feature to prevent further unauthorized attempts, then file a dispute using our "Dispute & Fraud Report" wizard within 30 days of the transaction date. An official Service Request (SR) number will be generated for tracking.',
    relatedService: 'dispute'
  },
  {
    id: 'faq-6',
    category: 'Disputes & Billing',
    question: 'ATM did not dispense cash but money was deducted. How long does refund take?',
    answer: 'Per RBI guidelines, failed ATM transactions where cash was not dispensed are automatically auto-reversed within 5 working days (T+5). If not reversed within 5 days, the bank pays a compensation of ₹100 per day of delay once a dispute SR is lodged.',
    relatedService: 'dispute'
  },
  {
    id: 'faq-7',
    category: 'Rewards & Lounges',
    question: 'How do I access airport lounges using my Axis Credit Card?',
    answer: 'Present your physical Axis Bank Credit Card at the lounge reception counter along with your boarding pass. A nominal authorization charge of ₹2 (for Visa/Mastercard) or ₹25 (for RuPay) is temporarily deducted and reversed to validate card status.',
    relatedService: 'lounge'
  },
  {
    id: 'faq-8',
    category: 'EMI & Payments',
    question: 'Can I convert my credit card purchase into monthly EMIs?',
    answer: 'Yes! Any settled purchase of ₹2,500 or more can be converted into 3, 6, 9, 12, 18, or 24 months EMI through this portal, Axis Mobile App, or by sending SMS "EMI <Amount>" to 5676782. You can use our EMI Calculator to review interest rates and monthly amortization.',
    relatedService: 'emi'
  },
  {
    id: 'faq-9',
    category: 'Card Activation & PIN',
    question: 'Why are online / e-commerce or international transactions declining on my new card?',
    answer: 'Per RBI security guidelines, all new credit/debit cards are issued with online, contactless (tap & pay), and international usage disabled by default. You can enable these controls instantly in Card Controls > Usage & Limits toggle.',
    relatedService: 'controls'
  },
  {
    id: 'faq-10',
    category: 'Limits & Upgrades',
    question: 'What is the grievance escalation matrix if my issue is not resolved?',
    answer: 'Level 1: Branch Manager / Phone Banking (Resolution in 7 days). Level 2: Circle Nodal Officer (Resolution in 10 days). Level 3: Principal Nodal Officer (pno@axisbank.com). Level 4: RBI Banking Ombudsman via cms.rbi.org.in if unaddressed after 30 days.',
    relatedService: 'grievance'
  },
  {
    id: 'faq-11',
    category: 'Blocking & Security',
    question: 'What is Card Protection Plan (CPP) and how does it protect my cards?',
    answer: 'Card Protection Plan (CPP) provides comprehensive fraud coverage up to ₹3,00,000 for unauthorized transactions, phishing, theft, counterfeit cards, and ATM skimming. With a single phone call, all your credit and debit cards across any bank can be instantly blocked. It also includes 24x7 emergency cash advance, travel assistance, and free document replacement.',
    relatedService: 'controls'
  },
  {
    id: 'faq-12',
    category: 'Blocking & Security',
    question: 'How do I deactivate or cancel my Card Protection Plan (CPP) and stop auto-debit?',
    answer: 'You can deactivate CPP directly via the Deactivate CPP portal by selecting your active membership policy, choosing your cancellation reason, and verifying with 2-Factor OTP. Upon submission, the NPCI recurring e-mandate is revoked immediately. If cancelled within the 30-day Free-Look window, you are entitled to a 100% full premium refund.',
    relatedService: 'cpp-deactivate'
  }
];

export const AIRPORT_LOUNGES = [
  { city: 'New Delhi (DEL)', terminal: 'T3 International', loungeName: 'Encalm Privé & Plaza Premium', eligibleCards: ['Magnus', 'Atlas', 'Select', 'Privilege'] },
  { city: 'New Delhi (DEL)', terminal: 'T3 Domestic', loungeName: 'Encalm Lounge', eligibleCards: ['Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select', 'My Zone', 'Airtel Axis'] },
  { city: 'Mumbai (BOM)', terminal: 'T2 Domestic', loungeName: 'Adani Lounge & Travel Club', eligibleCards: ['Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select', 'Privilege', 'Airtel Axis'] },
  { city: 'Mumbai (BOM)', terminal: 'T2 International', loungeName: 'Adani Lounge (First & Business Class)', eligibleCards: ['Magnus', 'Atlas', 'Select'] },
  { city: 'Bengaluru (BLR)', terminal: 'T1 Domestic', loungeName: '080 Domestic Lounge', eligibleCards: ['Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select', 'Airtel Axis'] },
  { city: 'Bengaluru (BLR)', terminal: 'T2 International', loungeName: '080 International Lounge', eligibleCards: ['Magnus', 'Atlas', 'Select'] },
  { city: 'Hyderabad (HYD)', terminal: 'Domestic Main', loungeName: 'Encalm Domestic Lounge', eligibleCards: ['Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select', 'My Zone', 'Airtel Axis'] },
  { city: 'Chennai (MAA)', terminal: 'T1 Domestic', loungeName: 'Travel Club Lounge', eligibleCards: ['Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select'] },
  { city: 'Kolkata (CCU)', terminal: 'Domestic Terminal', loungeName: 'Travel Club Lounge', eligibleCards: ['Flipkart Axis', 'Ace', 'Magnus', 'Atlas', 'Select', 'My Zone'] }
];
