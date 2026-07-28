export interface BankingTerm {
  id: string;
  category: 'Monetary Policy' | 'Banking Operations' | 'Regulatory & Basel' | 'Financial Markets & FinTech';
  term: string;
  acronym?: string;
  shortDefinition: string;
  detailedExplanation: string;
  keyExamFact: string;
}

export interface GKPoint {
  id: string;
  category: 'Bangladesh Governance' | 'Bangladesh Bank History' | 'Economic Indicators' | 'International Financial Institutions';
  title: string;
  keyDetails: string[];
  examRelevance: string;
}

export const BANKING_TERMS: BankingTerm[] = [
  {
    id: 'b1',
    category: 'Monetary Policy',
    term: 'Repo Rate (Repurchase Option)',
    acronym: 'Repo',
    shortDefinition: 'The interest rate at which commercial banks borrow short-term funds from Bangladesh Bank against government securities.',
    detailedExplanation: 'When commercial banks face a short-term liquidity deficit, they pledge government treasury bills/bonds to Bangladesh Bank to borrow funds. A higher Repo rate increases borrowing costs for banks, restricting credit growth to curb inflation.',
    keyExamFact: 'Bangladesh Bank policy (Repo) rate is currently 10.0% (held tight to control inflation).'
  },
  {
    id: 'b2',
    category: 'Monetary Policy',
    term: 'Cash Reserve Ratio',
    acronym: 'CRR',
    shortDefinition: 'The percentage of total demand and time liabilities (NDTL) that commercial banks must maintain as unremunerated cash reserves with Bangladesh Bank.',
    detailedExplanation: 'CRR is a direct liquidity control tool. Increasing CRR drains excess liquidity directly out of the commercial banking channel into central bank vaults, reducing loanable funds.',
    keyExamFact: 'Bi-weekly CRR requirement is 4.0% (daily minimum 3.5%) in Bangladesh.'
  },
  {
    id: 'b3',
    category: 'Monetary Policy',
    term: 'Statutory Liquidity Ratio',
    acronym: 'SLR',
    shortDefinition: 'The proportion of total deposits commercial banks must maintain in specified liquid assets (cash, gold, unencumbered government securities).',
    detailedExplanation: 'Unlike CRR which is held exclusively in cash at BB, SLR assets are held by the commercial bank itself in yield-bearing sovereign paper (T-bills & T-bonds) or vault cash.',
    keyExamFact: 'SLR for conventional commercial banks is 13.0%; for Islamic banks it is 5.5%.'
  },
  {
    id: 'b4',
    category: 'Banking Operations',
    term: 'Non-Performing Loan',
    acronym: 'NPL',
    shortDefinition: 'A loan or advance where payment of principal or interest has remained overdue for 90 days or more.',
    detailedExplanation: 'BB classifies NPLs into three categories based on overdue period: Substandard (SS - 3 to 6 mos), Doubtful (DF - 6 to 9 mos), and Bad/Loss (B/L - over 9 mos). Banks must maintain provisioning from 20% to 100% against these assets.',
    keyExamFact: 'High NPL ratio (~12-14%) is the primary driver of capital erosion in state-owned commercial banks (SOCBs).'
  },
  {
    id: 'b5',
    category: 'Regulatory & Basel',
    term: 'CAMELS Rating System',
    acronym: 'CAMELS',
    shortDefinition: 'An international supervisory rating system used by BB to evaluate a bank’s overall financial health.',
    detailedExplanation: 'CAMELS stands for: Capital Adequacy, Asset Quality, Management Capability, Earnings Performance, Liquidity position, and Sensitivity to market risk. Ratings range from 1 (Strong) to 5 (Unsatisfactory).',
    keyExamFact: 'Used by Bangladesh Bank Department of Off-Site Supervision (DOS) for Early Warning.'
  },
  {
    id: 'b6',
    category: 'Regulatory & Basel',
    term: 'Basel III Accord',
    acronym: 'Basel III',
    shortDefinition: 'Global regulatory framework on bank capital adequacy, stress testing, and market liquidity risk.',
    detailedExplanation: 'Requires banks to maintain a minimum Capital Adequacy Ratio (CAR) of 10% of Risk-Weighted Assets (RWA) plus a Capital Conservation Buffer (CCB) of 2.5%, totaling 12.5%. Introduces Liquidity Coverage Ratio (LCR) and Net Stable Funding Ratio (NSFR).',
    keyExamFact: 'Minimum CAR in Bangladesh is 10.0% + 2.5% CCB = 12.5% of RWA.'
  },
  {
    id: 'b7',
    category: 'Financial Markets & FinTech',
    term: 'Call Money Rate',
    acronym: 'Call Money',
    shortDefinition: 'The interest rate paid on overnight interbank borrowing to meet immediate reserve requirements.',
    detailedExplanation: 'When a bank experiences a sudden cash shortfall at the end of a business day, it borrows from surplus banks in the call money market. Spikes in call money rates indicate interbank liquidity stress.',
    keyExamFact: 'Call money rate reflects short-term liquidity tightness in Bangladesh\'s money market.'
  },
  {
    id: 'b8',
    category: 'Banking Operations',
    term: 'Letter of Credit',
    acronym: 'L/C',
    shortDefinition: 'A financial guarantee issued by an opening bank assuring payment to a seller/exporter upon presentation of compliant shipping documents.',
    detailedExplanation: 'Essential instrument in international trade finance. Regulated globally by ICC Uniform Customs and Practice for Documentary Credits (UCP 600). Margin requirements on L/C opening are adjusted by BB to control import demand.',
    keyExamFact: 'Types: Irrevocable, Confirmed, Sight, Deferred/Usance L/C.'
  },
  {
    id: 'b9',
    category: 'Regulatory & Basel',
    term: 'Financial Intelligence Unit & AML/CFT',
    acronym: 'BFIU',
    shortDefinition: 'The central agency responsible for analyzing suspicious transaction reports (STRs) and preventing money laundering.',
    detailedExplanation: 'Established under the Money Laundering Prevention Act, 2012. BFIU monitors Cash Transaction Reports (CTRs) over Tk 10 Lakh and enforces Know Your Customer (KYC) / Uniform Account Opening Forms.',
    keyExamFact: 'BFIU operates as an autonomous unit within Bangladesh Bank.'
  },
  {
    id: 'b10',
    category: 'Financial Markets & FinTech',
    term: 'Deposit Insurance Scheme',
    acronym: 'DIS',
    shortDefinition: 'A safety net administered by BB to protect small depositors in the event of a bank liquidation.',
    detailedExplanation: 'Enacted under the Deposit Insurance Act 2000. Premium is collected from banks into the Deposit Insurance Trust Fund (DITF).',
    keyExamFact: 'Current coverage limit is up to Tk 2,00,000 (2 Lakh Taka) per depositor per bank.'
  }
];

export const GK_POINTS: GKPoint[] = [
  {
    id: 'gk1',
    category: 'Bangladesh Governance',
    title: 'Post-2024 Transition & 2026 National Election',
    keyDetails: [
      'First national parliamentary election following Sheikh Hasina ouster was held on 12 February 2026.',
      'Bangladesh Nationalist Party (BNP) secured landslide victory (~209 seats).',
      'Tarique Rahman took oath as Prime Minister on 17 February 2026, ending the interim government led by Nobel laureate Dr. Muhammad Yunus.'
    ],
    examRelevance: 'Crucial for General Knowledge & Focus Writing political economy context.'
  },
  {
    id: 'gk2',
    category: 'Bangladesh Bank History',
    title: 'Bangladesh Bank Leadership & Governors',
    keyDetails: [
      'Bangladesh Bank was established under the Bangladesh Bank Order, 1972 (P.O. No. 127 of 1972), effective from 16 December 1971.',
      'First Governor: A. N. M. Hamiduullah (1972 – 1974).',
      '13th Governor: Dr. Ahsan H. Mansur (Aug 2024 – Feb 2026).',
      'Current Governor: Md Mostaqur Rahman (appointed Feb 2026).'
    ],
    examRelevance: 'Direct single-word short question candidate in GK (10 marks).'
  },
  {
    id: 'gk3',
    category: 'International Financial Institutions',
    title: 'IMF $5.5B Arrangement & World Bank Support',
    keyDetails: [
      'IMF approved Extended Credit Facility (ECF) / Extended Fund Facility (EFF) / Resilience and Sustainability Facility (RSF) total $4.7B, expanded to $5.5B.',
      'Core conditions: Market-driven Crawling Peg / Floating Exchange Rate, interest rate deregulation, revenue-to-GDP enhancement, quarterly reserve reporting under BPM6.'
    ],
    examRelevance: 'Essential backing data for Analytical & Argumentative essays.'
  },
  {
    id: 'gk4',
    category: 'Economic Indicators',
    title: 'FY 2026-27 National Budget Highlights',
    keyDetails: [
      'Outlay: Tk 9,38,000 Crore (9.38 Lakh Crore Taka) presented on 11 June 2026 by Finance Minister Amir Khosru Mahmud Chowdhury.',
      'Target GDP growth: ~4.5 - 5.0%; Target Inflation: ~6.5 - 7.0%.',
      'NBR Revenue Collection target: ~Tk 4.80 Lakh Crore.'
    ],
    examRelevance: 'Direct short question candidate in GK and banking written papers.'
  }
];
