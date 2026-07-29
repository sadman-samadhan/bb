export interface BankingTerm {
  id: string;
  category: 'Monetary Policy' | 'Banking Operations' | 'Regulatory & Basel' | 'Financial Markets & FinTech';
  term: string;
  acronym?: string;
  fullForm: string;
  shortDefinition: string;
  detailedExplanation: string;
  updatedNews2026: string;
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
    id: 'b-crr',
    category: 'Monetary Policy',
    term: 'Cash Reserve Ratio',
    acronym: 'CRR',
    fullForm: 'Cash Reserve Ratio',
    shortDefinition: 'The minimum percentage of total demand and time liabilities (NDTL) commercial banks must deposit as cash reserves with Bangladesh Bank.',
    detailedExplanation: 'CRR is an unremunerated direct liquidity control tool. Increasing CRR forces banks to transfer cash into BB vaults, draining excess money supply from the banking system to curb demand-pull inflation.',
    updatedNews2026: 'Bi-weekly CRR requirement is maintained at 4.0% (daily minimum 3.5%) in Bangladesh.',
    keyExamFact: 'CRR is held exclusively in cash with Bangladesh Bank and earns zero interest income.'
  },
  {
    id: 'b-slr',
    category: 'Monetary Policy',
    term: 'Statutory Liquidity Ratio',
    acronym: 'SLR',
    fullForm: 'Statutory Liquidity Ratio',
    shortDefinition: 'The proportion of total deposits commercial banks must maintain in liquid assets (cash, gold, unencumbered government treasury paper).',
    detailedExplanation: 'Unlike CRR which is deposited in BB vaults, SLR assets remain in the bank’s own vault or portfolio as yield-bearing sovereign paper (T-bills & T-bonds).',
    updatedNews2026: 'SLR for conventional commercial banks is 13.0%; for Shariah-compliant Islamic banks it is 5.5%.',
    keyExamFact: 'SLR assets earn interest through government treasury securities.'
  },
  {
    id: 'b-repo',
    category: 'Monetary Policy',
    term: 'Repo Rate (Repurchase Agreement)',
    acronym: 'Repo',
    fullForm: 'Repurchase Agreement / Repo Rate',
    shortDefinition: 'The key central bank policy rate at which commercial banks borrow short-term liquidity from Bangladesh Bank against sovereign securities.',
    detailedExplanation: 'When banks experience liquidity shortfalls, they sell government securities to BB with an agreement to repurchase them at a specified future date and rate. A higher Repo rate elevates borrowing costs across the economy.',
    updatedNews2026: 'Bangladesh Bank policy (Repo) rate is anchored at 10.0% as part of a contractionary stance to combat inflation.',
    keyExamFact: 'Repo rate acts as the main benchmark rate of Bangladesh monetary policy.'
  },
  {
    id: 'b-sdf',
    category: 'Monetary Policy',
    term: 'Standing Deposit Facility',
    acronym: 'SDF',
    fullForm: 'Standing Deposit Facility (formerly Reverse Repo)',
    shortDefinition: 'The lower bound rate of BB monetary policy corridor at which commercial banks deposit surplus liquidity with BB without collateral.',
    detailedExplanation: 'SDF replaces the traditional Reverse Repo facility. It allows commercial banks to park excess un-invested cash at the central bank, setting a floor rate for interbank interest rates.',
    updatedNews2026: 'Standing Deposit Facility (SDF) rate is 7.5% per annum.',
    keyExamFact: 'SDF forms the lower floor (7.5%) of the 10.0% Repo monetary policy corridor.'
  },
  {
    id: 'b-slf',
    category: 'Monetary Policy',
    term: 'Standing Lending Facility',
    acronym: 'SLF',
    fullForm: 'Standing Lending Facility (formerly Special Repo)',
    shortDefinition: 'The upper bound ceiling rate of the monetary policy corridor at which BB provides emergency liquidity assistance to commercial banks.',
    detailedExplanation: 'SLF acts as a lender-of-last-resort facility for banks facing acute liquidity stress at the end of a clearing cycle.',
    updatedNews2026: 'Standing Lending Facility (SLF) rate is 11.5% per annum.',
    keyExamFact: 'SLF forms the upper ceiling (11.5%) of the monetary policy corridor.'
  },
  {
    id: 'b-npl',
    category: 'Banking Operations',
    term: 'Non-Performing Loans',
    acronym: 'NPL',
    fullForm: 'Non-Performing Loans',
    shortDefinition: 'Loans or advances where principal or interest payments remain overdue for 90 days or more.',
    detailedExplanation: 'BB classifies NPLs into three categories: Substandard (SS: 3-6 mos overdue), Doubtful (DF: 6-9 mos overdue), and Bad/Loss (B/L: over 9 mos overdue). Banks must maintain provisioning from 20% to 100% against these assets.',
    updatedNews2026: 'NPL ratio in Bangladesh banking sector stands at ~12.5% - 14.0% of total loans, prompting BB asset quality reviews.',
    keyExamFact: 'Bad/Loss loans require 100% provisioning from bank capital.'
  },
  {
    id: 'b-camels',
    category: 'Regulatory & Basel',
    term: 'CAMELS Rating System',
    acronym: 'CAMELS',
    fullForm: 'Capital adequacy, Asset quality, Management, Earnings, Liquidity, Sensitivity to market risk',
    shortDefinition: 'An international supervisory rating framework used by BB to evaluate a commercial bank’s overall health.',
    detailedExplanation: 'CAMELS evaluates 6 core dimensions: Capital adequacy, Asset quality, Management capability, Earnings performance, Liquidity position, and Sensitivity to market risk. Banks receive composite ratings from 1 (Strong) to 5 (Unsatisfactory).',
    updatedNews2026: 'Enforced by Bangladesh Bank Department of Off-Site Supervision (DOS) for early warning bank inspection.',
    keyExamFact: 'Used for early warning intervention before bank insolvency or merger.'
  },
  {
    id: 'b-basel3',
    category: 'Regulatory & Basel',
    term: 'Basel III Accord',
    acronym: 'Basel III',
    fullForm: 'Third Basel Accord on Bank Capital & Liquidity Standards',
    shortDefinition: 'Global regulatory framework on bank capital adequacy, stress testing, and liquidity risk.',
    detailedExplanation: 'Basel III mandates a minimum Capital Adequacy Ratio (CAR) of 10% of Risk-Weighted Assets (RWA) plus a Capital Conservation Buffer (CCB) of 2.5%, totaling 12.5%. Introduces Liquidity Coverage Ratio (LCR) and Net Stable Funding Ratio (NSFR).',
    updatedNews2026: 'Minimum CAR in Bangladesh is 10.0% + 2.5% CCB = 12.5% of RWA.',
    keyExamFact: 'LCR requires 100% high-quality liquid assets to survive 30 days stress scenario.'
  },
  {
    id: 'b-swift',
    category: 'Banking Operations',
    term: 'SWIFT Code / Messaging',
    acronym: 'SWIFT',
    fullForm: 'Society for Worldwide Interbank Financial Telecommunication',
    shortDefinition: 'A secure global messaging network used by financial institutions to transmit international payment orders.',
    detailedExplanation: 'SWIFT assigns an 8 or 11 character BIC code (Bank Identifier Code) to each bank. It handles international wire transfers, Letters of Credit, and foreign exchange confirmations.',
    updatedNews2026: 'SWIFT messaging integration with Bangladesh Bank forex reserve tracking & anti-money laundering monitoring.',
    keyExamFact: 'SWIFT does not transfer funds directly; it sends encrypted secure payment instructions.'
  },
  {
    id: 'b-lc',
    category: 'Banking Operations',
    term: 'Letter of Credit',
    acronym: 'L/C',
    fullForm: 'Letter of Credit',
    shortDefinition: 'A financial guarantee issued by an opening bank assuring payment to an exporter upon presentation of compliant shipping documents.',
    detailedExplanation: 'Governed globally by ICC Uniform Customs and Practice for Documentary Credits (UCP 600). Margin requirements (10% to 100%) are set by BB to manage import foreign exchange outflows.',
    updatedNews2026: 'BB relaxed L/C margin requirements for essential food items and fuel imports while monitoring luxury goods.',
    keyExamFact: 'Primary types: Irrevocable L/C, Confirmed L/C, Sight L/C, Deferred/Usance L/C.'
  },
  {
    id: 'b-callmoney',
    category: 'Financial Markets & FinTech',
    term: 'Call Money Rate',
    acronym: 'Call Money',
    fullForm: 'Call Money Rate (Overnight Interbank Rate)',
    shortDefinition: 'The interest rate paid on overnight interbank borrowing to meet immediate daily clearing and reserve shortfalls.',
    detailedExplanation: 'When a bank experiences a cash deficit at the end of a business day, it borrows overnight funds from surplus banks in the call money market. Spikes in call money rates indicate severe market liquidity stress.',
    updatedNews2026: 'Weighted average Call Money Rate fluctuates between 8.5% and 9.5% in line with the 10% Repo policy rate.',
    keyExamFact: 'Reflects immediate overnight liquidity conditions in the interbank market.'
  },
  {
    id: 'b-tbills',
    category: 'Financial Markets & FinTech',
    term: 'Treasury Bills & Treasury Bonds',
    acronym: 'T-Bills & T-Bonds',
    fullForm: 'Treasury Bills (Short-term) & Treasury Bonds (Long-term)',
    shortDefinition: 'Sovereign debt instruments issued by Bangladesh Bank on behalf of the government to fund fiscal budget deficits.',
    detailedExplanation: 'T-Bills have maturities of 91-day, 182-day, and 364-day issued at a discount. T-Bonds have maturities of 2, 5, 10, 15, and 20 years paying coupon interest semi-annually.',
    updatedNews2026: 'BB conducts regular auctions of T-bills and T-bonds; yield rates have risen above 11-12% due to tight monetary policy.',
    keyExamFact: 'T-Bills are zero-coupon short-term discount instruments; T-Bonds are coupon-bearing long-term bonds.'
  },
  {
    id: 'b-agent',
    category: 'Financial Markets & FinTech',
    term: 'Agent Banking',
    acronym: 'Agent Banking',
    fullForm: 'Agent Banking Services',
    shortDefinition: 'Providing banking services to unbanked rural populations through third-party agents using biometric authorization.',
    detailedExplanation: 'Regulated under BB Agent Banking Guidelines 2013. Agents offer account opening, cash deposit/withdrawal, remittance disbursement, utility bill payment, and loan processing on behalf of commercial banks.',
    updatedNews2026: 'Over 21,000 agent banking outlets operate across Bangladesh, disbursing substantial rural remittances.',
    keyExamFact: 'Biometric fingerprint authorization is mandatory for all agent banking transactions.'
  },
  {
    id: 'b-mfs',
    category: 'Financial Markets & FinTech',
    term: 'Mobile Financial Services',
    acronym: 'MFS',
    fullForm: 'Mobile Financial Services (e.g. bKash, Nagad, Rocket)',
    shortDefinition: 'Bank-led electronic financial services allowing account maintenance and fund transfers via mobile phones.',
    detailedExplanation: 'Regulated under BB Bangladesh Mobile Financial Services Regulations 2022. MFS providers operate under a bank-led model or subsidiary structure to drive financial inclusion.',
    updatedNews2026: 'Daily MFS transactions in Bangladesh exceed Tk 4,000 Crore, driving digital financial inclusion.',
    keyExamFact: 'MFS accounts must be linked to NID and verified through National Identity database API.'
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
