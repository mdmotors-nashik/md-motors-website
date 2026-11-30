export interface FaqItem {
  id: string;
  category: 'Showroom & Test Drive' | 'Inspection & History' | 'MH15 RC Transfer' | 'Loan & Finance' | 'Exchange & Selling';
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'showroom-location',
    category: 'Showroom & Test Drive',
    question: 'Where is MD Motors showroom located in Nashik?',
    answer:
      'MD Motors – The Best Used Car Mall in Nashik is located on Aurangabad Road, Nandur Naka, Nashik, Maharashtra 422003, India. The showroom is easily accessible from Nashik Road, Panchavati, Indira Nagar, and Cidco via the Aurangabad Highway corridor.',
  },
  {
    id: 'book-test-drive',
    category: 'Showroom & Test Drive',
    question: 'How can I book a test drive for a second hand car at MD Motors Nashik?',
    answer:
      'You can book a test drive directly by calling or messaging +91 74982 65885 on WhatsApp, or by submitting an enquiry on any car detail page. Our advisors confirm availability and arrange a scheduled inspection and road test at our Nandur Naka showroom.',
  },
  {
    id: 'vehicle-inspection',
    category: 'Inspection & History',
    question: 'Are used cars at MD Motors inspected before sale?',
    answer:
      'Yes. Every pre-owned hatchback, sedan, and SUV undergoes a multi-point mechanical, suspension, engine, electrical, tyre, battery, and bodyline inspection before being listed. You are also welcome to bring your own trusted mechanic or request an independent diagnostic check before purchase.',
  },
  {
    id: 'odometer-service-history',
    category: 'Inspection & History',
    question: 'How do you verify odometer readings and service history?',
    answer:
      'We prioritize single-owner (1st-owner) vehicles with verifiable authorized service records. Before finalizing any deal, we share available service history details, ownership count, insurance status, and physical chassis/engine documentation so Nashik buyers have complete clarity.',
  },
  {
    id: 'mh15-rc-transfer',
    category: 'MH15 RC Transfer',
    question: 'Does MD Motors handle MH15 Nashik RTO RC transfer paperwork?',
    answer:
      'Yes. Our documentation team coordinates end-to-end RC transfer at the MH15 Nashik RTO, including Form 29, Form 30, KYC verification, buyer-seller signatures, insurance endorsement, and smart card RC dispatch tracking.',
  },
  {
    id: 'non-mh15-registration',
    category: 'MH15 RC Transfer',
    question: 'Can I buy a Maharashtra-registered car (such as MH02 or MH46) and transfer it to MH15 Nashik?',
    answer:
      'Yes. Any Maharashtra-registered pre-owned car (including MH02 Mumbai or MH46 Panvel/Navi Mumbai vehicles in our stock) can be legally transferred to a Nashik buyer with address proof under MH15 Nashik RTO without paying state road tax again. We assist with the complete inter-district transfer/NOC formality.',
  },
  {
    id: 'used-car-loan-emi',
    category: 'Loan & Finance',
    question: 'Is used car loan or EMI financing available in Nashik?',
    answer:
      'Yes. MD Motors assists eligible salaried and self-employed buyers in Nashik with pre-owned car loan applications through leading banks and NBFC partners. Depending on the vehicle manufacturing year and your credit profile, financing is available with flexible 12 to 60-month EMI tenures.',
  },
  {
    id: 'down-payment-documents',
    category: 'Loan & Finance',
    question: 'What documents are required for used car finance and RC transfer in Nashik?',
    answer:
      'For RC transfer, buyers need Aadhaar Card, PAN Card, Nashik local address proof, and passport-size photographs. For used car loan/EMI processing, lenders typically request the last 3–6 months of bank statements, income proof (salary slips or ITR), and KYC documents.',
  },
  {
    id: 'pricing-negotiation',
    category: 'Showroom & Test Drive',
    question: 'Are prices fixed or negotiable at MD Motors Nashik?',
    answer:
      'We price our pre-owned vehicles transparently based on condition, service history, tyre/battery condition, and local Nashik market value. Most vehicles carry a fair asking price with room for reasonable on-table negotiation after you inspect and test drive the car in person.',
  },
  {
    id: 'sell-or-exchange-car',
    category: 'Exchange & Selling',
    question: 'Can I exchange my existing car when upgrading at MD Motors?',
    answer:
      'Yes. If you own a well-maintained car in Nashik and wish to upgrade to another hatchback or SUV from our showroom, bring your vehicle and RC/insurance papers to Nandur Naka—or share photos on WhatsApp +91 74982 65885—for an exchange valuation.',
  },
];
