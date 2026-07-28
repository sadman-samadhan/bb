export interface ModelEssay {
  id: string;
  language: 'English' | 'Bangla';
  category: 'Focus Writing' | 'Argumentative Writing';
  title: string;
  targetMarks: number;
  wordCount: number;
  timeLimitMinutes: number;
  keyStatistics: string[];
  outline: string[];
  essayContent: string;
}

export interface EconomicStat {
  indicator: string;
  value: string;
  asOfDate: string;
  source: string;
  relevance: string;
}

export const ECONOMIC_STATS: EconomicStat[] = [
  {
    indicator: 'BB Monetary Policy Repo Rate',
    value: '10.0%',
    asOfDate: 'Held tight through 2026',
    source: 'Bangladesh Bank MPS',
    relevance: 'Quote in inflation control, contractionary policy, interest rate corridor.'
  },
  {
    indicator: 'Standing Deposit Facility (SDF) / Standing Lending Facility (SLF)',
    value: 'SDF: 7.5% | SLF: 11.5%',
    asOfDate: '2026',
    source: 'Bangladesh Bank Policy Brief',
    relevance: 'Quote when explaining liquidity management corridors.'
  },
  {
    indicator: 'Inflation Rate (CPI)',
    value: '8.5% – 9.5%',
    asOfDate: '2026',
    source: 'BBS / Bangladesh Bank',
    relevance: 'Quote in cost of living, monetary tightening, purchasing power.'
  },
  {
    indicator: 'Foreign Exchange Reserves (Gross / BPM6)',
    value: '~$29 – 31 Billion (Gross) / ~$20-22 Billion (BPM6)',
    asOfDate: '2026',
    source: 'Bangladesh Bank Reserve Statement',
    relevance: 'Quote in balance of payments, import cover, currency stabilization.'
  },
  {
    indicator: 'Remittance Inflow Record',
    value: '$3.75 Billion (Monthly High)',
    asOfDate: 'March 2026',
    source: 'Bangladesh Bank FX Dept',
    relevance: 'Quote in FX inflows, expatriate contribution, reserve buildup.'
  },
  {
    indicator: 'FY 2026-27 National Budget Outlay',
    value: 'Tk 9.38 Lakh Crore',
    asOfDate: '11 June 2026',
    source: 'Ministry of Finance',
    relevance: 'Quote in fiscal policy, revenue targets, public sector expenditure.'
  },
  {
    indicator: 'Non-Performing Loans (NPL) Ratio',
    value: '~12.5% – 14.0% of total loans',
    asOfDate: '2026',
    source: 'Bangladesh Bank Banking Inspection',
    relevance: 'Quote in bank mergers, default culture, asset quality, financial reform.'
  },
  {
    indicator: 'LDC Graduation Timeline',
    value: 'November 2026',
    asOfDate: 'UN CDP',
    source: 'UN Committee for Development Policy (CDP)',
    relevance: 'Quote in trade concessions loss, export diversification, post-LDC strategy.'
  },
  {
    indicator: 'Cash Reserve Ratio (CRR) & Statutory Liquidity Ratio (SLR)',
    value: 'CRR: 4.0% | SLR: 13.0% (5.5% Islamic)',
    asOfDate: '2026',
    source: 'Bangladesh Bank DOS Circular',
    relevance: 'Quote in statutory liquidity requirements for commercial banks.'
  },
  {
    indicator: 'IMF Extended Facility Program',
    value: '$5.5 Billion Package',
    asOfDate: '2026',
    source: 'IMF Press Release',
    relevance: 'Quote in macroeconomic stabilization, Crawling Peg, fiscal consolidation.'
  }
];

export const MODEL_ESSAYS: ModelEssay[] = [
  {
    id: 'we1',
    language: 'English',
    category: 'Focus Writing',
    title: 'Monetary Policy Stance of Bangladesh Bank & Inflation Management',
    targetMarks: 30,
    wordCount: 360,
    timeLimitMinutes: 18,
    keyStatistics: [
      'Repo Rate held at 10.0%',
      'Inflation range 8.5% - 9.5%',
      'SLF 11.5%, SDF 7.5%'
    ],
    outline: [
      'Introduction: Dual challenge of high persistent inflation vs slowing economic growth.',
      'Monetary Stance: Contractionary monetary policy (Repo 10%) & interest rate corridor tightening.',
      'Transmission Channels: Bank liquidity, lending rate caps removal, consumer demand reduction.',
      'Supply-Side Bottlenecks & Fiscal Coordination: Why monetary tightening alone is insufficient.',
      'Conclusion & Way Forward: Targeted social safety nets + disciplined fiscal spending.'
    ],
    essayContent: `Controlling inflation while safeguarding financial stability remains the central objective of monetary management in Bangladesh. In response to persistent headline consumer price inflation fluctuating between 8.5% and 9.5%, Bangladesh Bank (BB) has adopted a decisively contractionary monetary policy stance. By anchoring the policy (Repo) rate at an elevated 10.0%, flanked by a Standing Deposit Facility (SDF) of 7.5% and a Standing Lending Facility (SLF) of 11.5%, the central bank has signaled its unyielding commitment to cooling aggregate demand.

The transmission of this tight stance relies on making credit costlier across the financial system. Following the full deregulation of interest rates, commercial bank lending rates have adjusted upwards, discouraging non-essential credit expansion and private sector over-borrowing. This shift aims to compress demand-pull inflation by curtailing money supply growth. Furthermore, BB's move toward market-driven exchange rates helps mitigate imported inflation by stabilizing the Taka and narrowing the balance of payments deficit.

However, monetary policy in developing economies faces structural limitations. A significant portion of Bangladesh’s inflationary pressure stems from supply-side bottlenecks, including elevated global commodity prices, supply chain disruptions, and market inefficiencies. Relying solely on interest rate hikes without addressing fiscal expansion risks dampening real GDP growth (projected around 4.0%) and constraining productive investment.

To achieve sustainable price stability, monetary tightening must be reinforced by strict fiscal discipline. The government must curtail non-priority public expenditure while expanding targeted social safety nets for vulnerable populations. In conclusion, while Bangladesh Bank’s 10% repo stance is a necessary anti-inflationary anchor, achieving a durable return to the 6-7% inflation target demands synchronized monetary-fiscal coordination and structural supply-chain reforms.`
  },
  {
    id: 'we2',
    language: 'English',
    category: 'Focus Writing',
    title: 'LDC Graduation in 2026: Challenges and Strategic Roadmaps for Bangladesh',
    targetMarks: 30,
    wordCount: 375,
    timeLimitMinutes: 18,
    keyStatistics: [
      'Graduation Date: November 2026',
      'Loss of EBA (Everything But Arms) & GSP preferences',
      'TRIPS flexibility expiration for Pharma sector'
    ],
    outline: [
      'Introduction: Milestones of Bangladesh reaching LDC graduation criteria in Nov 2026.',
      'Major Challenges: Erosion of tariff preferences (12-14% average tariff hike in EU/UK), TRIPS patent exemptions loss for pharmaceuticals.',
      'Strategic Imperatives: Free Trade Agreements (FTAs), Comprehensive Economic Partnership Agreements (CEPAs), export diversification beyond RMG.',
      'Conclusion: Transitioning from preference-reliant trade to productivity-driven competitiveness.'
    ],
    essayContent: `Bangladesh’s upcoming graduation from the Least Developed Country (LDC) category in November 2026 represents a historic milestone in its socio-economic transformation. However, transitioning into a developing nation presents formidable trade and policy challenges that demand immediate structural adjustment. 

The primary vulnerability lies in the erosion of preferential market access. Currently, over 70% of Bangladesh’s exports benefit from duty-free quota-free (DFQF) schemes under Everything But Arms (EBA) in the European Union and Generalized System of Preferences (GSP) in other markets. Upon graduation, Bangladeshi exports will face standard Most Favored Nation (MFN) tariffs averaging 12% to 14%, severely threatening the price competitiveness of the Ready-Made Garments (RMG) sector. Furthermore, the expiration of TRIPS flexibility will end patent exemptions for the domestic pharmaceutical industry, escalating production costs for life-saving drugs.

To navigate post-LDC reality, Bangladesh must aggressively pursue bilateral Free Trade Agreements (FTAs) and Comprehensive Economic Partnership Agreements (CEPAs) with key trade partners including Japan, India, China, and ASEAN nations. Simultaneously, the country must diversify its export basket into high-value electronics, leather goods, agro-processing, and IT-enabled services. 

In conclusion, LDC graduation is not merely a loss of trade privileges, but a catalyst for structural modernization. By improving port logistics, enhancing labor standards, and attracting Foreign Direct Investment (FDI), Bangladesh can build an agile, productivity-driven economy capable of thriving in global markets.`
  },
  {
    id: 'wb1',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'বাংলাদেশের ব্যাংক খাতে খেলাপি ঋণ ও টেকসই সংস্কারের রূপরেখা',
    targetMarks: 30,
    wordCount: 380,
    timeLimitMinutes: 18,
    keyStatistics: [
      'খেলাপি ঋণ (NPL) মোট ঋণের ১২-১৪%',
      'বাংলাদেশ ব্যাংকের স্বাধীন তদারকি ও ব্যাংক মার্জার নীতি',
      'ক্যামেলস (CAMELS) রেটিং ও সিআরআর ৪%'
    ],
    outline: [
      'ভূমিকা: অর্থনীতিতে ব্যাংক খাতের ভূমিকা ও খেলাপি ঋণের বর্তমান পরিস্থিতি।',
      'খেলাপি ঋণের মূল কারণ: সুশাসনের অভাব, রাজনৈতিক প্রভাব, ভুয়া জামানত ও ঋণ পুনর্গঠনের অপব্যবহার।',
      'অর্থনৈতিক প্রভাব: ব্যাংকের তারল্য সংকট, মূলধন ঘাটতি, ঋণের সুদের হার বৃদ্ধি ও বিনিয়োগে স্থবিরতা।',
      'বাংলাদেশ ব্যাংকের সংস্কার পদক্ষেপ: ব্যাংক একত্রীকরণ (Merger), সম্পদ পর্যালোচনা ও স্বাধীন নিয়ন্ত্রণ ব্যবস্থা।',
      'উপসংহার: বিচারিক প্রক্রিয়ার দ্রুততা ও রাজনৈতিক সদিচ্ছার মাধ্যমে টেকসই ব্যাংক খাত গঠন।'
    ],
    essayContent: `বাংলাদেশের অর্থনৈতিক অগ্রযাত্রার মূল চালিকাশক্তি হলো এর ব্যাংকিং খাত। কিন্তু সাম্প্রতিক বছরগুলোতে ব্যাংক খাতের জন্য সবচেয়ে বড় বিষফোড়া হিসেবে দেখা দিয়েছে অনিয়ন্ত্রিত খেলাপি ঋণ (Non-Performing Loans - NPL)। খেলাপি ঋণের হার মোট বিতরণকৃত ঋণের ১২% থেকে ১৪% অতিক্রম করা দেশের সামষ্টিক অর্থনৈতিক স্থিতিশীলতা ও আর্থিক শৃঙ্খলার জন্য এক মারাত্মক হুমকি।

খেলাপি ঋণ বৃদ্ধির নেপথ্যে রয়েছে দীর্ঘদিন ধরে বিদ্যমান সুশাসনের ঘাটতি, ঋণ দেওয়ার ক্ষেত্রে পর্যাপ্ত জামানত যাচাই না করা, ভুয়া ও বেনামি প্রতিষ্ঠানের নামে ঋণ বিতরণ এবং পুনঃতফসিলীকরণ সুবিধার অপব্যবহার। ইচ্ছাকৃত ঋণখেলাপিদের বিরুদ্ধে কঠোর আইনি পদক্ষেপ না নেওয়া এবং নীতিগত ছাড়ের কারণে ব্যাংক খাতে এক ধরণের নৈতিক ঝুঁকির (Moral Hazard) সৃষ্টি হয়েছে।

এর প্রভাব অত্যন্ত ব্যাপক ও বহুমাত্রিক। উচ্চ খেলাপি ঋণের ফলে ব্যাংকগুলোর আমানত নিরাপত্তা ঝুঁকিতে পড়ে এবং মূলধন সংরক্ষণ (Capital Adequacy) বজায় রাখতে হিমশিম খেতে হয়। ব্যাংকের প্রভিশনিং ঘাটতি দেখা দেওয়ায় মূলধনী ভিত্তি দুর্বল হয় এবং ব্যাংক তারল্য সংকটে পড়ে। ফলশ্রুতিতে ভালো উদ্যোক্তাদের ক্ষেত্রে ঋণের সুদের হার বৃদ্ধি পায়, যা সার্বিক বেসরকারি বিনিয়োগ এবং কর্মসংস্থান সৃষ্টিকে ব্যাহত করে।

এই সঙ্কট নিরসনে বাংলাদেশ ব্যাংক খেলাপি ঋণ পুনরুদ্ধারে ব্যাংক মার্জার বা একত্রীকরণ নীতি এবং ড্রেসিং বা অলঙ্কৃত ব্যালেন্স শিট বন্ধের উদ্যোগ নিয়েছে। তবে টেকসই সংস্কার নিশ্চিত করতে প্রথমত, ইচ্ছাকৃত খেলাপিদের বিরুদ্ধে দেউলিয়া আইন ও অর্থঋণ আদালতের মাধ্যমে দ্রুত কঠোর ব্যবস্থা নিতে হবে। দ্বিতীয়ত, ব্যাংক পরিচালনা পর্ষদে স্বাধীন পরিচালক নিয়োগ ও বাংলাদেশ ব্যাংকের তদারকি ক্ষমতা সম্পূর্ণ স্বাধীন রাখতে হবে। উপসংহারে বলা যায়, কেবল নীতিমালার কঠোর প্রয়োগ এবং রাজনৈতিক সদিচ্ছাই পারে বাংলাদেশের ব্যাংক খাতকে আবার শক্ত ভিত্তির ওপর দাঁড় করাতে।`
  },
  {
    id: 'wb2',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'ক্যাশলেস বাংলাদেশ ও ডিজিটাল ব্যাংকিংয়ের সম্ভাবনা ও চ্যালেঞ্জ',
    targetMarks: 30,
    wordCount: 365,
    timeLimitMinutes: 18,
    keyStatistics: [
      'বাংলা কিউআর (Bangla QR) এর সার্বজনীন ব্যবহার',
      'এমএফএস (MFS) ও এজেন্ট ব্যাংকিংয়ের দৈনিক লেনদেন হাজার কোটি টাকা',
      'স্মার্ট বাংলাদেশ ২০৪১ রূপকল্প'
    ],
    outline: [
      'ভূমিকা: নগদ লেনদেনের পরিবর্তে ডিজিটাল পেমেন্ট ও ক্যাশলেস সোসাইটির ধারণা।',
      'সুযোগ ও সুবিধা: লেনদেনের স্বচ্ছতা, রাজস্ব বৃদ্ধি, কাগুজে মুদ্রার স্থায়িত্ব বজায় রাখা ও আর্থিক অন্তর্ভুক্তি।',
      'প্রধান চ্যালেঞ্জ: সাইবার নিরাপত্তা ঝুঁকি, ডিজিটাল স্বাক্ষরতার অভাব ও প্রান্তিক অঞ্চলের অনলাইন অবকাঠামো।',
      'উপসংহার: নিরাপদ পেমেন্ট গেটওয়ে ও সচেতনতা বৃদ্ধির মাধ্যমে ক্যাশলেস সোসাইটি বিনির্মাণ।'
    ],
    essayContent: `ডিজিটাল বিপ্লবের যুগে একটি দেশের অর্থনৈতিক দক্ষতাকে বহুগুণ বাড়িয়ে দিতে পারে ‘ক্যাশলেস’ বা নগদহীন অর্থব্যবস্থা। বাংলাদেশ ব্যাংক ‘ক্যাশলেস বাংলাদেশ’ উদ্যোগের মাধ্যমে পেপার কারেন্সির ওপর নির্ভরতা কমিয়ে ডিজিটাল পেমেন্ট ইকোসিস্টেম গড়ে তোলার যে পদক্ষেপ নিয়েছে, তা দেশের আর্থিক খাতে এক যুগান্তকারী সংযোজন।

ক্যাশলেস সমাজের প্রধান সুবিধা হলো লেনদেনের স্বচ্ছতা ও দ্রুততা। মোবাইল ফিন্যান্সিয়াল সার্ভিস (MFS), এজেন্ট ব্যাংকিং এবং সার্বজনীন ‘বাংলা কিউআর’ (Bangla QR) ব্যবহারের মাধ্যমে ক্ষুদ্র চা-দোকানি থেকে শুরু করে বড় শপিং মল পর্যন্ত সবাই অনায়াসে পেমেন্ট গ্রহণ করতে পারছে। এটি অনানুষ্ঠানিক অর্থনীতিকে আনুষ্ঠানিক রূপ দেয়, যার ফলে সরকারের কর ও রাজস্ব আদায় বাড়ে। এছাড়া কাগুজে নোট ছাপানো, বিতরণ ও রক্ষণাবেক্ষণের বিপুল ব্যয় বেঁচে যায় এবং বাজারে ছায়াটাকা ও অর্থপাচারের সুযোগ কমে আসে।

তবে ক্যাশলেস সমাজ গঠনের পথ সম্পূর্ণ চ্যালেঞ্জমুক্ত নয়। প্রথমত, সাইবার অপরাধ ও অনলাইন প্রতারণার ঝুঁকি গ্রাহকদের মাঝে এক ধরণের অনিরাপত্তাবোধ তৈরি করে। দ্বিতীয়ত, দেশের বিশাল সংখ্যক প্রান্তিক জনসংখ্যার মধ্যে প্রযুক্তিগত ও আর্থিক স্বাক্ষরতার (Financial Literacy) অভাব রয়েছে। তৃতীয়ত, মার্চেন্ট ডিসকাউন্ট রেট (MDR) এবং ইন্টারনেট চার্জও খুচরা বিক্রেতাদের ডিজিটাল পেমেন্টে উৎসাহিত করার ক্ষেত্রে বাধার সৃষ্টি করে।

এই প্রযুক্তিগত রূপান্তরকে সফল করতে হলে বাংলাদেশ ব্যাংক ও বাণিজ্যিক ব্যাংকগুলোকে শক্তিশালী ডেটা সুরক্ষা আইন ও উন্নত ফায়ারওয়াল গড়ে তুলতে হবে। পাশাপাশি গ্রাহক পর্যায়ে চার্জ শিথিলকরণ এবং দেশব্যাপী নির্ভরযোগ্য সাইবার অবকাঠামো নিশ্চিত করতে হবে। পরিশেষে, যথাযথ নিরাপত্তা বিধান ও ব্যাপক জনসচেতনতাই পারে বাংলাদেশকে একটি স্মার্ট ও ক্যাশলেস অর্থনীতিতে রূপান্তর করতে।`
  },
  {
    id: 'we3',
    language: 'English',
    category: 'Argumentative Writing',
    title: 'Bank Mergers in Bangladesh: Solution to Financial Fragility or Operational Risk?',
    targetMarks: 40,
    wordCount: 420,
    timeLimitMinutes: 24,
    keyStatistics: [
      'Forced vs Voluntary Bank Consolidation',
      'NPL contamination of healthy banks',
      'Asset Quality Review (AQR) requirement'
    ],
    outline: [
      'Stance: Bank mergers are a viable resolution tool ONLY IF preceded by transparent Asset Quality Reviews and voluntary governance alignment, rather than forced administrative pairing.',
      'Arguments FOR Mergers: Economies of scale, liquidation avoidance, capital base strengthening.',
      'Arguments AGAINST / Risks: Contagion of bad debts to healthy balance sheets, cultural friction, job security fears.',
      'Rebuttal & Synthesis: Regulatory safeguards, establishing Bad Banks / Asset Management Companies (AMCs) first.'
    ],
    essayContent: `The central bank’s framework for consolidating weak and vulnerable commercial banks with healthier balance sheets has ignited an intense debate in Bangladesh’s financial ecosystem. Proponents hail consolidation as an essential surgical intervention to restore banking stability, while critics warn that rushed administrative mergers threaten to contaminate resilient institutions. A critical evaluation reveals that while bank mergers can mitigate systemic risk, they serve as a cure only when underpinned by rigorous Asset Quality Reviews (AQRs) and voluntary corporate alignment.

Advocates of bank consolidation emphasize its potential to salvage distressed assets and eliminate structural redundancies. By absorbing capital-starved banks into larger entities, merged institutions gain enhanced capital adequacy, broader branch networks, and improved economies of scale. Furthermore, mergers prevent catastrophic bank runs and depositor panic, preserving public trust in the financial system without relying on direct taxpayer-funded bailouts.

Conversely, skeptics argue that forcibly pairing a toxic, NPL-burdened bank with a sound financial institution risks diluting the asset quality of the healthy partner. Without deep governance restructuring, the non-performing loans of the acquired bank can severely drag down the overall return on assets (ROA) of the merged entity. Moreover, integration challenges—ranging from disparate core banking software (CBS) platforms to conflicting corporate cultures and employee seniority disputes—can derail operational efficiency for years.

To synthesize these opposing views, bank mergers must not be executed as a panacea for systemic corruption or regulatory inertia. For consolidation to succeed, Bangladesh Bank must enforce mandatory independent audits prior to transaction finalization, ensuring realistic valuation of bad debts. Distressed assets should ideally be offloaded to Asset Management Companies (AMCs) before balance sheets are unified. Ultimately, bank mergers are a potent resolution mechanism, provided they are driven by market discipline, transparency, and uncompromised regulatory oversight rather than arbitrary administrative enforcement.`
  }
];
