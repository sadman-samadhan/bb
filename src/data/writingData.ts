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
  // 10 ENGLISH FOCUS ESSAYS
  {
    id: 'we1',
    language: 'English',
    category: 'Focus Writing',
    title: 'Monetary Policy Stance of Bangladesh Bank & Inflation Management',
    targetMarks: 30,
    wordCount: 360,
    timeLimitMinutes: 18,
    keyStatistics: ['Repo Rate held at 10.0%', 'Inflation range 8.5% - 9.5%', 'SLF 11.5%, SDF 7.5%'],
    outline: ['Introduction', 'Monetary Stance', 'Transmission Channels', 'Supply-Side Bottlenecks', 'Conclusion'],
    essayContent: `Controlling inflation while safeguarding financial stability remains the central objective of monetary management in Bangladesh. In response to persistent headline consumer price inflation fluctuating between 8.5% and 9.5%, Bangladesh Bank (BB) has adopted a decisively contractionary monetary policy stance. By anchoring the policy (Repo) rate at an elevated 10.0%, flanked by a Standing Deposit Facility (SDF) of 7.5% and a Standing Lending Facility (SLF) of 11.5%, the central bank has signaled its unyielding commitment to cooling aggregate demand.

The transmission of this tight stance relies on making credit costlier across the financial system. Following the full deregulation of interest rates, commercial bank lending rates have adjusted upwards, discouraging non-essential credit expansion and private sector over-borrowing. This shift aims to compress demand-pull inflation by curtailing money supply growth. Furthermore, BB's move toward market-driven exchange rates helps mitigate imported inflation by stabilizing the Taka and narrowing the balance of payments deficit.

However, monetary policy in developing economies faces structural limitations. A significant portion of Bangladesh’s inflationary pressure stems from supply-side bottlenecks, including elevated global commodity prices, supply chain disruptions, and market inefficiencies. Relying solely on interest rate hikes without addressing fiscal expansion risks dampening real GDP growth (projected around 4.0%) and constraining productive investment.

To achieve sustainable price stability, monetary tightening must be reinforced by strict fiscal discipline. The government must curtail non-priority public expenditure while expanding targeted social safety nets for vulnerable populations. In conclusion, while Bangladesh Bank’s 10% repo stance is a necessary anti-inflationary anchor, achieving a durable return to the 6-7% inflation target demands synchronized monetary-fiscal coordination and structural supply-chain reforms.`
  },
  {
    id: 'we2',
    language: 'English',
    category: 'Focus Writing',
    title: 'Non-Performing Loans (NPLs) and Financial Sector Governance in Bangladesh',
    targetMarks: 30,
    wordCount: 370,
    timeLimitMinutes: 18,
    keyStatistics: ['NPL ratio ~12.5% - 14.0%', '100% provisioning for Bad/Loss', 'Special Mention Account (SMA) monitoring'],
    outline: ['Introduction', 'Causes of NPL Accumulation', 'Economic Ramifications', 'BB Regulatory Interventions', 'Conclusion'],
    essayContent: `The banking sector serves as the lifeline of Bangladesh’s economy, yet it remains burdened by an alarming volume of Non-Performing Loans (NPLs). With the NPL ratio escalating between 12.5% and 14.0% of total disbursed loans, non-performing assets pose a direct threat to capital adequacy, bank liquidity, and systemic stability.

The root causes of high NPLs stem from chronic governance deficiencies, improper credit evaluation, political interference, and the misuse of loan restructuring facilities. Wilful defaulters have exploited legal loopholes and repeated deferrals, creating a moral hazard across the financial system. Consequently, banks face severe provisioning shortfalls, which erode their capital base and inflate lending rates for genuine borrowers.

To address this structural crisis, Bangladesh Bank has initiated stringent supervisory reforms, enforcing tighter asset classification guidelines and initiating Asset Quality Reviews (AQRs). Enforcing 100% provisioning against Bad/Loss accounts and establishing Special Bench Courts for rapid Money Loan Court (Artha Rin Adalat) disposals are essential steps to recover distressed assets.

In conclusion, resolving the NPL crisis requires uncompromised central bank autonomy and firm political will. Eliminating governance loopholes and punishing wilful defaulters are indispensable for building a resilient, transparent banking sector.`
  },
  {
    id: 'we3',
    language: 'English',
    category: 'Focus Writing',
    title: 'Bank Mergers and Financial Sector Consolidation: Opportunities & Risks',
    targetMarks: 30,
    wordCount: 380,
    timeLimitMinutes: 18,
    keyStatistics: ['Asset Quality Review (AQR)', 'Prompt Corrective Action (PCA) framework', 'CAR requirement 12.5%'],
    outline: ['Introduction', 'Rationale for Consolidation', 'Key Operational Risks', 'Regulatory Safeguards', 'Conclusion'],
    essayContent: `The central bank’s initiative to merge weak, capital-starved commercial banks with healthier balance sheets marks a pivotal shift in Bangladesh’s financial regulatory strategy. Designed to eliminate systemic fragility, bank consolidation aims to restore public confidence and protect depositor interests.

Proponents of consolidation highlight economies of scale, capital base strengthening, and operational efficiency gains. Merging troubled institutions into larger entities prevents catastrophic bank runs and expands branch networks without relying on direct taxpayer bailouts. Furthermore, consolidated banks can meet Basel III capital adequacy ratios (12.5%) more effectively.

However, rushed administrative mergers carry substantial contagion risks. Pairing a toxic, NPL-burdened bank with a sound institution without prior debt write-offs risks diluting the asset quality of the acquiring bank. Cultural friction, CBS software integration issues, and employee seniority disputes present additional operational hurdles.

To ensure successful consolidation, Bangladesh Bank must mandate comprehensive Asset Quality Reviews (AQRs) before unifying balance sheets. Offloading toxic assets to Asset Management Companies (AMCs) prior to mergers is critical. Ultimately, bank mergers can stabilize the financial landscape provided they are driven by transparency, market discipline, and strict regulatory oversight.`
  },
  {
    id: 'we4',
    language: 'English',
    category: 'Focus Writing',
    title: 'LDC Graduation in 2026: Trade Preferences Loss & Strategic Roadmaps',
    targetMarks: 30,
    wordCount: 375,
    timeLimitMinutes: 18,
    keyStatistics: ['Graduation Date: November 2026', 'Tariff hike 12-14% post-EBA/GSP', 'TRIPS pharma patent expiration'],
    outline: ['Introduction', 'Trade Vulnerabilities', 'RMG & Pharma Impacts', 'Strategic Mitigation', 'Conclusion'],
    essayContent: `Bangladesh’s upcoming graduation from the Least Developed Country (LDC) category in November 2026 represents a landmark achievement in its economic development. However, graduating into a developing nation exposes the economy to major international trade hurdles that require immediate policy realignment.

The primary vulnerability is the loss of Duty-Free Quota-Free (DFQF) market access under Everything But Arms (EBA) and Generalized System of Preferences (GSP) schemes. Post-graduation, Bangladeshi exports to the European Union and UK will face standard Most Favored Nation (MFN) tariffs averaging 12% to 14%, threatening the price competitiveness of Ready-Made Garments (RMG). Furthermore, the expiration of TRIPS patent waivers will raise domestic pharmaceutical manufacturing costs.

To offset these disruptions, Bangladesh must negotiate bilateral Free Trade Agreements (FTAs) and Comprehensive Economic Partnership Agreements (CEPAs) with key trading partners including Japan, India, China, and ASEAN nations. Simultaneously, diversifying export sectors into electronics, leather, and software services is vital.

In conclusion, LDC graduation is a catalyst for economic modernization. Improving port infrastructure, adopting green manufacturing, and streamlining logistics will ensure Bangladesh transitions smoothly into a competitive global trading economy.`
  },
  {
    id: 'we5',
    language: 'English',
    category: 'Focus Writing',
    title: 'Foreign Exchange Reserve Management and Remittance Dynamics',
    targetMarks: 30,
    wordCount: 365,
    timeLimitMinutes: 18,
    keyStatistics: ['$3.75B monthly remittance record', 'BPM6 Gross Reserves ~$29-31B', 'Crawling Peg exchange rate'],
    outline: ['Introduction', 'Remittance Channel Incentives', 'Exchange Rate Reform', 'Reserve Preservation', 'Conclusion'],
    essayContent: `Foreign exchange reserves and worker remittances form the twin pillars of Bangladesh’s external macroeconomic stability. Following severe balance of payments pressures, managing foreign reserves through formal remittance channel incentives has become a top priority for Bangladesh Bank.

Worker remittances reached a monthly high of $3.75 Billion, driven by government cash incentives and BB’s transition toward a market-aligned Crawling Peg exchange rate system. Narrowing the curb market (Hundi) premium encouraged expatriates to remit funds through official banking channels, providing vital foreign exchange to replenish reserves under BPM6 accounting standards.

Maintaining adequate forex reserves (currently around $29–31 Billion gross) is essential for covering at least 3 to 4 months of import bills and servicing external sovereign debt obligations. BB’s judicious import monitoring and export proceeds repatriation directives have further eased current account deficits.

In conclusion, sustaining remittance inflows requires continuous exchange rate flexibility, lower interbank transfer fees, and combatting illegal hundi networks. Robust remittance inflows combined with disciplined reserve management will ensure external financial resilience.`
  },
  {
    id: 'we6',
    language: 'English',
    category: 'Focus Writing',
    title: 'Cashless Bangladesh, Smart Banking, and FinTech Integration',
    targetMarks: 30,
    wordCount: 360,
    timeLimitMinutes: 18,
    keyStatistics: ['Bangla QR universal payment', 'Daily MFS transactions Tk 4,000+ Crore', 'Digital Bank licensing'],
    outline: ['Introduction', 'Digital Payment Ecosystem', 'Socio-Economic Benefits', 'Infrastructure Challenges', 'Conclusion'],
    essayContent: `The digital transformation of financial services is reshaping Bangladesh’s economy. Under Bangladesh Bank’s ‘Cashless Bangladesh’ vision, expanding interoperable digital payment networks is accelerating the transition toward a transparent, efficient cashless society.

The widespread adoption of Mobile Financial Services (MFS), Agent Banking, and universal 'Bangla QR' standards enables micro-vendors, retail shoppers, and rural citizens to execute digital transactions seamlessly. Daily MFS transaction volumes exceeding Tk 4,000 Crore demonstrate rapid public adoption. Cashless banking minimizes paper currency printing costs, curbs informal hundi transactions, and enhances national tax revenue collection.

However, building a fully digital financial ecosystem requires overcoming key infrastructure hurdles. Cyber fraud risks, digital illiteracy in rural pockets, and merchant transaction fees remain impediments. The recent introduction of Digital Bank licensing by BB promises to bridge these gaps by offering branchless digital credit and deposit services.

In conclusion, achieving a Cashless Bangladesh requires robust cybersecurity standards, zero-cost micro-merchant payment gateways, and widespread digital financial literacy. Digital banking is the cornerstone of a modern, inclusive economy.`
  },
  {
    id: 'we7',
    language: 'English',
    category: 'Focus Writing',
    title: 'RMG Industry Resilience, Export Diversification, and Post-LDC Challenges',
    targetMarks: 30,
    wordCount: 370,
    timeLimitMinutes: 18,
    keyStatistics: ['RMG accounts for ~84% export earnings', 'LEED-certified green garment factories', '12-14% post-LDC tariff shock'],
    outline: ['Introduction', 'RMG Dominance & Vulnerability', 'Green Manufacturing Leadership', 'Export Diversification Strategy', 'Conclusion'],
    essayContent: `The Ready-Made Garments (RMG) sector is the undisputed engine of Bangladesh’s export economy, generating over 84% of national export revenue and employing millions. However, extreme reliance on a single sector poses structural vulnerabilities as the nation prepares for 2026 LDC graduation.

Bangladeshi garment manufacturers have established international leadership in sustainable apparel production, boasting the highest number of LEED-certified green factories globally. Despite this achievement, post-LDC tariff increases averaging 12% to 14% in European and Western markets threaten export margins unless productivity and automation improve dramatically.

To sustain growth, Bangladesh must transition from low-value cotton garments to high-value man-made fiber (MMF) apparel and technical textiles. Simultaneously, policy focus must shift toward diversifying secondary export industries such as leather goods, pharmaceuticals, shipbuilding, and software services.

In conclusion, while the RMG sector will remain the industrial backbone, long-term economic resilience depends on aggressive export diversification. Strengthening trade logistics and signing regional trade agreements will safeguard Bangladesh's trade competitiveness.`
  },
  {
    id: 'we8',
    language: 'English',
    category: 'Focus Writing',
    title: 'Green Banking, Sustainable Finance, and Climate Resilient Economy',
    targetMarks: 30,
    wordCount: 365,
    timeLimitMinutes: 18,
    keyStatistics: ['5% mandatory green finance target', 'Sustainable Finance Indicator rating', 'Climate vulnerability index'],
    outline: ['Introduction', 'BB Green Banking Policy Guidelines', 'Renewable & Eco-Friendly Financing', 'Climate Risk Integration', 'Conclusion'],
    essayContent: `As one of the world’s most climate-vulnerable nations, Bangladesh faces severe economic risks from rising sea levels, cyclones, and extreme weather events. In response, Bangladesh Bank has pioneered comprehensive Green Banking and Sustainable Finance Policy guidelines to align the financial sector with environmental resilience.

Central bank directives mandate commercial banks and financial institutions to allocate at least 5% of their total loan disbursements directly to green finance initiatives, such as solar energy projects, effluent treatment plants (ETPs), energy-efficient machinery, and bio-degradable product manufacturing. BB’s Sustainable Finance Rating systematically evaluates banks based on green lending performance and ESG compliance.

Green financing not only mitigates environmental damage but also reduces portfolio risk for commercial banks. Financing eco-friendly infrastructure builds long-term economic resilience and attracts international climate finance facilities from global institutions like the Green Climate Fund (GCF).

In conclusion, green banking is essential for sustainable economic development. Expanding green credit guarantees and incentivizing eco-friendly investments will ensure Bangladesh builds a low-carbon, climate-resilient economy.`
  },
  {
    id: 'we9',
    language: 'English',
    category: 'Focus Writing',
    title: 'Agent Banking and Microfinance: Driving Rural Financial Inclusion',
    targetMarks: 30,
    wordCount: 360,
    timeLimitMinutes: 18,
    keyStatistics: ['21,000+ Agent Outlets', 'Biometric security authorization', 'Rural deposit & remittance share'],
    outline: ['Introduction', 'Agent Banking Expansion', 'Synergy with Microfinance', 'Socio-Economic Benefits', 'Conclusion'],
    essayContent: `Financial inclusion is a prerequisite for equitable socio-economic development. In Bangladesh, the rapid expansion of Agent Banking alongside established Microfinance Institutions (MFIs) has revolutionized rural access to formal financial services.

Regulated under Bangladesh Bank guidelines, agent banking outlets operate in remote rural unions where full commercial bank branches are financially unviable. Utilizing biometric thumbprint authentication, rural citizens can open accounts, deposit savings, receive foreign remittances, and apply for micro-agricultural loans securely at nearby agent outlets. Over 21,000 active outlets now process a major share of rural remittance inflows.

This model creates strong synergies with microfinance. By integrating unbanked smallholders and women entrepreneurs into the formal banking channel, agent banking reduces dependence on informal moneylenders and fosters rural micro-enterprises.

In conclusion, agent banking and microfinance are powerful drivers of rural poverty alleviation. Strengthening agent monitoring, upgrading digital connectivity, and expanding rural financial literacy will deepen economic empowerment across Bangladesh.`
  },
  {
    id: 'we10',
    language: 'English',
    category: 'Focus Writing',
    title: 'Cybersecurity Infrastructure and Artificial Intelligence in Banking',
    targetMarks: 30,
    wordCount: 375,
    timeLimitMinutes: 18,
    keyStatistics: ['BFIU cyber monitoring', 'SWIFT Alliance Gateway security', 'AI fraud detection systems'],
    outline: ['Introduction', 'Emerging Cyber Threat Landscape', 'AI Applications in Banking', 'BB Security Mandates', 'Conclusion'],
    essayContent: `As Bangladesh’s financial sector rapidly digitizes, robust cybersecurity infrastructure and Artificial Intelligence (AI) integration have become critical imperatives for central bank oversight and commercial bank operations.

Following high-profile global cyber threats, Bangladesh Bank has mandated strict IT security protocols, requiring financial institutions to establish 24/7 Security Operations Centers (SOCs), implement multi-factor authentication, and secure SWIFT alliance gateways. Simultaneously, commercial banks are adopting AI algorithms to detect suspicious transactions, automate credit scoring, and prevent credit card fraud in real time.

Artificial Intelligence enhances operational efficiency through intelligent chatbots, automated customer onboarding (e-KYC), and predictive risk modeling. However, AI adoption also introduces risks related to algorithmic bias, data privacy breaches, and sophisticated phishing attacks that demand continuous technological upgrades.

In conclusion, securing the digital financial ecosystem requires proactive cybersecurity investments and continuous workforce training. By combining BB’s regulatory vigilance with advanced AI threat monitoring, Bangladesh Bank can build a secure, world-class digital banking infrastructure.`
  },

  // 10 BANGLA FOCUS ESSAYS
  {
    id: 'wb1',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'মূল্যস্ফীতি নিয়ন্ত্রণ ও বাংলাদেশ ব্যাংকের সংকোচনমূলক মুদ্রানীতি',
    targetMarks: 30,
    wordCount: 375,
    timeLimitMinutes: 18,
    keyStatistics: ['নীতি সুদহার (Repo) ১০.০%', 'মূল্যস্ফীতি ৮.৫% - ৯.৫%', 'এসডিএফ ৭.৫%, এসএলএফ ১১.৫%'],
    outline: ['ভূমিকা', 'সংকোচনমূলক মুদ্রানীতি', 'ঋণের সুদের হার ও ঋণ প্রবাহ', 'সরবরাহজনিত মূল্যস্ফীতি ও রাজস্ব নীতি', 'উপসংহার'],
    essayContent: `সামষ্টিক অর্থনৈতিক স্থিতিশীলতা বজায় রাখার জন্য মূল্যস্ফীতি নিয়ন্ত্রণ বাংলাদেশ ব্যাংকের প্রধান অগ্রাধিকার। দেশে পয়েন্ট-টু-পয়েন্ট মূল্যস্ফীতি দীর্ঘদিন ৮.৫% থেকে ৯.৫% এর উচ্চঘরে অবস্থান করায় কেন্দ্রীয় ব্যাংক সংকোচনমূলক মুদ্রানীতি কঠোরভাবে প্রয়োগ করে চলেছে। নীতি (Repo) সুদহার ১০.০% এ নির্ধারণ করার পাশাপাশি স্ট্যান্ডিং ডিপোজিট ফ্যাসিলিটি (SDF) ৭.৫% এবং স্ট্যান্ডিং ল্যান্ডিং ফ্যাসিলিটি (SLF) ১১.৫% এ কড়াকড়ি করে বাজারে টাকার সরবরাহ কমানোর নীতি বজায় রাখা হয়েছে।

সুদহারের ওপর সীমা তুলে নেওয়ার পর ব্যাংক ঋণের সুদের হার বাজারভিত্তিক ও বৃদ্ধি পেয়েছে। এর ফলে বেসরকারি খাতে অনাবশ্যক ঋণ বিস্তার নিরুৎসাহিত হচ্ছে এবং বাজারে ভোক্তা চাহিদা কমার মাধ্যমে মূল্যস্ফীতি নিয়ন্ত্রণের পথ সুগম হচ্ছে। পাশাপাশি ফরেন এক্সচেঞ্জ মার্কেটে বাজারভিত্তিক বিনিময় হার প্রবর্তন করায় আমদানিজনিত মূল্যস্ফীতির চাপ কিছুটা প্রশমিত হচ্ছে।

তবে বিকাশমান অর্থনীতিতে কেবল মুদ্রানীতি দিয়ে মূল্যস্ফীতি পুরোপুরি দমন করা কঠিন। মূল্যস্ফীতির বড় একটি অংশ আসে সরবরাহ শৃঙ্খলের বিঘ্ন, বিশ্ববাজারের উচ্চ মূল্য এবং বাজার সিন্ডিকেটের কারণে। তাই কেবল সুদের হার বাড়িয়ে মুদ্রাসংযোগ কমালে তা বেসরকারি বিনিয়োগ এবং কর্মসংস্থানে স্থবিরতা তৈরি করতে পারে।

উপসংহারে বলা যায়, মূল্যস্ফীতি কাঙ্ক্ষিত ৬-৭% এ নামিয়ে আনতে কেন্দ্রীয় ব্যাংকের ১০% রেপো নীতির পাশাপাশি সরকারের অপ্রয়োজনীয় পরিচালন ব্যয় কমাতে হবে এবং বাজার মনিটরিং জোরদার করতে হবে। নীতি সমন্বয়ের মাধ্যমেই কেবল দীর্ঘমেয়াদী মূল্যস্থিরতা অর্জন সম্ভব।`
  },
  {
    id: 'wb2',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'খেলাপি ঋণ সংকট, ব্যাংক খাতের সুশাসন ও টেকসই সংস্কার',
    targetMarks: 30,
    wordCount: 380,
    timeLimitMinutes: 18,
    keyStatistics: ['খেলাপি ঋণ (NPL) ১২.৫% - ১৪.০%', 'ব্যাংক মার্জার ও একীভূতকরণ নীতি', 'ক্যামেলস (CAMELS) রেটিং'],
    outline: ['ভূমিকা', 'খেলাপি ঋণের মূল কারণ', 'আর্থিক প্রভাব', 'বাংলাদেশ ব্যাংকের সংস্কার পদক্ষেপ', 'উপসংহার'],
    essayContent: `বাংলাদেশের অর্থনৈতিক অগ্রযাত্রার প্রধান অর্থায়নকারী মাধ্যম হলো এর ব্যাংকিং খাত। কিন্তু দীর্ঘদিন ধরে অনিয়ন্ত্রিত খেলাপি ঋণ (Non-Performing Loans - NPL) বৃদ্ধি দেশের আর্থিক খাতের স্থিতিশীলতাকে মারাত্মক হুমকির মুখে ফেলেছে। ব্যাংকিং খাতে খেলাপি ঋণের পরিমাণ মোট ঋণের ১২.৫% থেকে ১৪.০% অতিক্রম করা মূলধন সংরক্ষণ ও আমানত নিরাপত্তার জন্য চরম ঝুঁকিপূর্ণ।

খেলাপি ঋণ বৃদ্ধির মূল নেপথ্যে রয়েছে সুশাসনের অভাব, দুর্বল ঋণ মূল্যায়ন, রাজনৈতিক প্রভাব এবং পুনঃতফসিলীকরণ সুবিধার অপব্যবহার। ইচ্ছাকৃত ঋণখেলাপিদের বিরুদ্ধে কঠোর আইনি পদক্ষেপ না নেওয়ার ফলে ব্যাংকগুলোতে এক ধরণের নৈতিক ঝুঁকির (Moral Hazard) সৃষ্টি হয়েছে। এর ফলে ব্যাংকগুলোর প্রভিশনিং ঘাটতি বাড়ে এবং ভালো উদ্যোক্তাদের উচ্চ সুদে ঋণ নিতে বাধ্য হতে হয়।

এই সংকট কাটাতে বাংলাদেশ ব্যাংক ব্যাংক মার্জার বা একত্রীকরণ নীতি, অ্যাসেট কোয়ালিটি রিভিউ (AQR) এবং ইচ্ছাকৃত খেলাপিদের চিহ্নিত করার উদ্যোগ নিয়েছে। অর্থঋণ আদালতের মাধ্যমে দ্রুত বন্ধকী সম্পত্তি বাজেয়াপ্ত করা এবং শতভাগ প্রভিশনিং নিশ্চিত করা ব্যাংক খাতের সুস্থতার জন্য আবশ্যিক।

উপসংহারে বলা যায়, খেলাপি ঋণ কমাতে হলে বাংলাদেশ ব্যাংকের তদারকি ক্ষমতা সম্পূর্ণ স্বাধীন রাখতে হবে এবং ব্যাংক পরিচালনা পর্ষদে দলীয় বা প্রভাবশালীদের হস্তক্ষেপ বন্ধ করতে হবে। নীতিমালার কঠোর প্রয়োগই পারে ব্যাংকিং খাতকে শক্তিশালী ভিত্তির ওপর পুনঃপ্রতিষ্ঠা করতে।`
  },
  {
    id: 'wb3',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'ব্যাংক মার্জার বা একত্রীকরণ: আর্থিক খাতের স্থায়িত্ব বনাম ঝুঁকি',
    targetMarks: 30,
    wordCount: 385,
    timeLimitMinutes: 18,
    keyStatistics: ['অ্যাসেট কোয়ালিটি রিভিউ (AQR)', 'ব্যাংক একীভূতকরণ নীতিমালা', 'আমানতকারীর সুরক্ষা'],
    outline: ['ভূমিকা', 'একত্রীকরণের যৌক্তিকতা', 'পরিচালনগত ও আর্থিক ঝুঁকি', 'বাংলাদেশ ব্যাংকের ভূমিকা', 'উপসংহার'],
    essayContent: `দেশের দুর্বল ও মূলধন ঘাটতিতে থাকা ব্যাংকগুলোকে সবল ব্যাংকের সাথে একত্রীকরণ বা মার্জ করার বাংলাদেশ ব্যাংকের নীতিগত সিদ্ধান্ত ব্যাংকিং খাতে ব্যাপক আলোচনার জন্ম দিয়েছে। আর্থিক খাতের তারল্য সংকট ও খেলাপি ঋণের চাপ কমানোর লক্ষ্যেই এই একীভূতকরণের উদ্যোগ গ্রহণ করা হয়েছে।

একত্রীকরণের প্রধান সুবিধা হলো দুর্বল ব্যাংকের পতন রোধ করা, পরিচালন ব্যয় কমানো এবং আমানতকারীদের আমানত সুরক্ষিত রাখা। সবল ব্যাংকের সাথে যুক্ত হলে মূলধনী ভিত্তি (Capital Adequacy Ratio) শক্তিশালী হয় এবং নতুন প্রযুক্তি ও বড় স্কেলে ঋণ বিতরণের সক্ষমতা তৈরি হয়। এতে করে কেন্দ্রীয় ব্যাংকের সরাসরি বেইল-আউট দেওয়ার প্রয়োজন কমে যায়।

তবে পূর্বপ্রস্তুতি ছাড়া জোরপূর্বক একত্রীকরণ সবল ব্যাংকের ব্যালেন্স শিটকেও দূষিত করতে পারে। দুর্বল ব্যাংকের গোপন খারাপ সম্পদ বা খেলাপি ঋণ যদি আগেই সঠিক অডিট বা Asset Quality Review (AQR) দ্বারা নিরূপণ না করা হয়, তবে তা ভালো ব্যাংকের ওপর বড় বোঝা হয়ে দাঁড়ায়। এছাড়া দুই ব্যাংকের ভিন্ন করপোরেট সংস্কৃতি ও কর্মকর্তা-কর্মচারীদের জ্যেষ্ঠতা সংক্রান্ত জটিলতা বড় চ্যালেঞ্জ তৈরি করে।

অতএব, ব্যাংক মার্জার সফল করতে হলে প্রতিটি ব্যাংকের নিরপেক্ষ অডিট নিশ্চিত করতে হবে এবং খারাপ ঋণগুলোকে অ্যাসেট ম্যানেজমেন্ট কোম্পানির (AMC) কাছে হস্তান্তর করা যেতে পারে। সুশাসন নিশ্চিতের মাধ্যমেই ব্যাংক একত্রীকরণ দেশের অর্থনীতিতে সুফল আনবে।`
  },
  {
    id: 'wb4',
    language: 'Bangla',
    category: 'Focus Writing',
    title: '২০২৬ সালে এলডিসি উত্তরণ: বৈদেশিক বাণিজ্যে চ্যালেঞ্জ ও নীতিগত রূপরেখা',
    targetMarks: 30,
    wordCount: 375,
    timeLimitMinutes: 18,
    keyStatistics: ['উত্তরণের সময়: নভেম্বর ২০২৬', '১২-১৪% শুল্ক বৃদ্ধি', 'ট্রিপস (TRIPS) সুবিধা সমাপ্তি'],
    outline: ['ভূমিকা', 'উত্তরণ পরবর্তী বাণিজ্যিক বাধা', 'তৈরি পোশাক ও ওষুধ খাতের প্রভাব', 'কৌশলগত রূপরেখা', 'উপসংহার'],
    essayContent: `২০২৬ সালের নভেম্বরে স্বল্পোন্নত দেশের (LDC) তালিকা থেকে আনুষ্ঠানিকভাবে বাংলাদেশের উত্তরণ ঘটতে যাচ্ছে। এটি বাংলাদেশের অর্থনৈতিক উন্নয়ন ও সামাজিক অগ্রগতির এক ঐতিহাসিক স্বীকৃতি হলেও উত্তরণ-পরবর্তী বাণিজ্য প্রতিযোগিতায় আন্তর্জাতিক বাজারে নতুন চ্যালেঞ্জের মুখোমুখি হতে হবে।

উত্তরণের ফলে ইউরোপীয় ইউনিয়ন ও যুক্তরাজ্যে পাওয়া ‘এভরিথিং বাট আর্মস’ (EBA) এবং অন্যান্য দেশে পাওয়া জিএসপি (GSP) শুল্কমুক্ত সুবিধা বাতিল হয়ে যাবে। ফলে বাংলাদেশি পণ্যে গড়ে ১২% থেকে ১৪% সাধারণ শুল্ক আরোপ হবে, যা তৈরি পোশাক খাতের মূল্য প্রতিযোগিতাকে কঠিন করে তুলবে। এছাড়া ট্রিপস (TRIPS) চুক্তির আওতায় ওষুধ খাতে পাওয়া প্যাটেন্ট ছাড়ের মেয়াদ শেষ হওয়ায় বিশ্ববাজারে দেশীয় ওষুধের দাম বাড়তে পারে।

এই চ্যালেঞ্জ মোকাবেলায় বাংলাদেশকে বিভিন্ন দেশের সাথে দ্বিপাক্ষিক অবাধ বাণিজ্য চুক্তি (FTA) এবং কমপ্রিহেনসিভ ইকোনমিক পার্টনারশিপ এগ্রিমেন্ট (CEPA) স্বাক্ষর করতে হবে। পাশাপাশি পোশাক খাতের পাশাপাশি ইলেকট্রনিক্স, চামড়াজাত পণ্য, কৃষি প্রক্রিয়াজাতকরণ ও তথ্যপ্রযুক্তি খাতের রপ্তানি বৃদ্ধি করতে হবে।

পরিশেষে বলা যায়, এলডিসি উত্তরণ কেবল সুবিধা হারানোর বিষয় নয়, বরং এটি অর্থনীতিকে আরও প্রতিযোগিতামূলক করার সুযোগ। বন্দরের দক্ষতা বৃদ্ধি, লজিস্টিকস আধুনিকায়ন ও উৎপাদনশীলতা বাড়িয়ে বাংলাদেশ এই উত্তরণকে সফল করতে পারে।`
  },
  {
    id: 'wb5',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'বৈদেশি মুদ্রার রিজার্ভ ব্যালেন্স, রেমিট্যান্স প্রবাহ ও হুন্ডি প্রতিরোধ',
    targetMarks: 30,
    wordCount: 370,
    timeLimitMinutes: 18,
    keyStatistics: ['মাসিক রেমিট্যান্স ৩.৭৫ বিলিয়ন ডলার', 'রিজার্ভ ২৯-৩১ বিলিয়ন (BPM6)', 'ক্রলিং পেগ বিনিময় হার'],
    outline: ['ভূমিকা', 'রেমিট্যান্স ও রিজার্ভের সম্পর্ক', 'হুন্ডি প্রতিরোধের উপায়', 'বাংলাদেশ ব্যাংকের পদক্ষেপ', 'উপসংহার'],
    essayContent: `বৈদেশিক মুদ্রার রিজার্ভ ও প্রবাসীদের পাঠানো রেমিট্যান্স বাংলাদেশের সামষ্টিক অর্থনৈতিক স্থিতিশীলতার অন্যতম প্রধান ভিত্তি। সাম্প্রতিক বছরগুলোতে আমদানি ব্যয় বৃদ্ধি এবং রিজার্ভ কমে যাওয়ার প্রেক্ষাপটে বৈধ উপায়ে রেমিট্যান্স আনা এবং রিজার্ভ পুনর্গঠন কেন্দ্রীয় ব্যাংকের অন্যতম শীর্ষ অগ্রাধিকার।

মার্চ ২০২৬ এ রেকর্ড ৩.৭৫ বিলিয়ন ডলার রেমিট্যান্স অর্জিত হয়েছে, যার পেছনে ছিল ব্যাংকিং চ্যানেলে রেমিট্যান্স পাঠানোর প্রণোদনা এবং কেন্দ্রীয় ব্যাংক কর্তৃক বাজারভিত্তিক ‘ক্রলিং পেগ’ বিনিময় হার প্রবর্তন। এর ফলে কার্ব মার্কেট ও অফিশিয়াল হারের মধ্যকার পার্থক্য কমে আসায় প্রবাসীরা বৈধ পথে অর্থ পাঠাতে উৎসাহিত হচ্ছেন।

একটি দেশের ন্যূনতম ৩ থেকে ৪ মাসের আমদানি ব্যয় মেটানোর জন্য পর্যাপ্ত রিজার্ভ রাখা আবশ্যক। বাংলাদেশ ব্যাংক আন্তর্জাতিক মুদ্রা তহবিলের (IMF) বিপিএম-৬ (BPM6) পদ্ধতি অনুযায়ী রিজার্ভের হিসাব হিসাবায়ন করছে এবং অপ্রয়োজনীয় বিলাসবহুল পণ্য আমদানিতে তদারকি জোরদার করেছে।

উপসংহারে বলা যায়, রেমিট্যান্স প্রবাহ দীর্ঘস্থায়ী করতে হলে হুন্ডি সিন্ডিকেট সম্পূর্ণরূপে ধ্বংস করতে হবে, প্রবাসী শ্রমিকদের ব্যাংকিং চার্জ কমাতে হবে এবং দক্ষ জনশক্তি বিদেশে পাঠাতে হবে। শক্তিশালী রেমিট্যান্স প্রবাহই দেশের বৈদেশিক মুদ্রার রিজার্ভকে টেকসই রূপ দেবে।`
  },
  {
    id: 'wb6',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'ক্যাশলেস বাংলাদেশ, স্মার্ট ব্যাংকিং ও ডিজিটাল ফিনটেক বিপ্লব',
    targetMarks: 30,
    wordCount: 365,
    timeLimitMinutes: 18,
    keyStatistics: ['বাংলা কিউআর (Bangla QR)', 'এমএফএস লেনদেন দৈনিক ৪,০০০+ কোটি টাকা', 'ডিজিটাল ব্যাংক লাইসেন্স'],
    outline: ['ভূমিকা', 'ডিজিটাল পেমেন্ট অবকাঠামো', 'অর্থনৈতিক উপকারিতা', 'বিদ্যমান বাধা ও নিরাপত্তা', 'উপসংহার'],
    essayContent: `নগদ টাকার ওপর নির্ভরতা কমিয়ে একটি নিরবচ্ছিন্ন, স্বচ্ছ ও আধুনিক অর্থনৈতিক ব্যবস্থা গড়ে তোলাই হলো ‘ক্যাশলেস বাংলাদেশ’ ধারণার মূল লক্ষ্য। বাংলাদেশ ব্যাংকের নেতৃত্বে ক্যাশলেস পেপারলেস পেমেন্ট ব্যবস্থা গড়ে তোলার মাধ্যমে দেশের ব্যাংকিং ও আর্থিক খাত এক নতুন যুগে প্রবেশ করেছে।

মোবাইল ফিন্যান্সিয়াল সার্ভিস (MFS), এজেন্ট ব্যাংকিং এবং সার্বজনীন ‘বাংলা কিউআর’ (Bangla QR) এর মাধ্যমে ক্ষুদ্র চা-দোকানি থেকে শুরু করে সুপার শপ পর্যন্ত লেনদেন ডিজিটাল উপায়ে সম্পন্ন হচ্ছে। প্রতিদিন এমএফএস-এর মাধ্যমে ৪,০০০ কোটি টাকার বেশি লেনদেন দেশের প্রান্তিক জনগোষ্ঠীকে আর্থিক অন্তর্ভুক্তির আওতায় এনেছে। ক্যাশলেস ব্যবস্থার ফলে নোট ছাপানো ও বিতরণের বিপুল ব্যয় সাশ্রয় হয় এবং কালো টাকা ও অনানুষ্ঠানিক লেনদেন কমে আসে।

তবে ক্যাশলেস সমাজ গঠনের পথে সাইবার অপরাধের ঝুঁকি এবং সাধারণ মানুষের প্রযুক্তিগত শিক্ষার অভাব বড় বাধা। অনেক ক্ষুদ্র ব্যবসায়ী মার্চেন্ট ডিসকাউন্ট রেটের (MDR) কারণে ডিজিটাল পেমেন্ট নিতে দ্বিধা করেন। সম্প্রতি বাংলাদেশ ব্যাংক কর্তৃক 'ডিজিটাল ব্যাংক' লাইসেন্স প্রদান এই ডিজিটাল বিপ্লবকে আরও তরান্বিত করবে।

পরিশেষে বলা যায়, সাইবার নিরাপত্তা নিশ্চিতকরণ, ক্ষুদ্র ব্যবসায়ীদের ডিজিটাল পেমেন্টে ফি শিথিল করা এবং ব্যাপক সচেতনতা তৈরির মাধ্যমেই বাংলাদেশকে একটি পুরোপুরি স্মার্ট ও ক্যাশলেস সমাজে রূপান্তর করা সম্ভব।`
  },
  {
    id: 'wb7',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'তৈরি পোশাক খাত, রপ্তানি বহুমুখীকরণ ও পোস্ট-এলডিসি প্রস্তুতি',
    targetMarks: 30,
    wordCount: 370,
    timeLimitMinutes: 18,
    keyStatistics: ['পোশাক খাতের অবদান ৮৪%', 'গ্রিন ফ্যাক্টরির বিশ্ব রেকর্ড (LEED-certified)', '১২-১৪% সম্ভাব্য শুল্ক বৃদ্ধি'],
    outline: ['ভূমিকা', 'পোশাক খাতের অবদান ও একক নির্ভরতা', 'পরিবেশবান্ধব সবুজ কারখানা', 'বহুমুখীকরণের প্রয়োজনীয়তা', 'উপসংহার'],
    essayContent: `বাংলাদেশের অর্থনৈতিক প্রবৃদ্ধি, কর্মসংস্থান ও বৈদেশি মুদ্রা অর্জনের মূল স্তম্ভ হলো তৈরি পোশাক (RMG) শিল্প। দেশের মোট রপ্তানি আয়ের প্রায় ৮৪% আসে এই একটি খাত থেকে। তবে বিশ্ববাজারের পরিবর্তিত পরিস্থিতি এবং ২০২৬ সালের এলডিসি উত্তরণের প্রেক্ষাপটে কেবল একটি খাতের ওপর অতি-নির্ভরতা দীর্ঘমেয়াদে ঝুঁকিপূর্ণ।

বাংলাদেশি পোশাক শিল্প সবুজ ও টেকসই উৎপাদনে বিশ্বে নেতৃত্ব দিচ্ছে; বিশ্বে সবচেয়ে বেশি ইউএস গ্রিন বিল্ডিং কাউন্সিল (LEED) প্রত্যয়িত কারখানা এখন বাংলাদেশে। তা সত্ত্বেও, এলডিসি উত্তরণের পর ইউরোপীয় বাজারে ১২-১৪% শুল্ক আরোপ হলে ঐতিহ্যবাহী সুতি পোশাকের বাজারে মুনাফার মার্জিন কমে আসবে।

এই পরিস্থিতি মোকাবেলায় সুতি পোশাকের পাশাপাশি কৃত্রিম তন্তু (Man-Made Fiber) এবং উচ্চমূল্যের ফ্যাশন পোশাকে মনোযোগ বাড়াতে হবে। একইসাথে চামড়াজাত পণ্য, ওষুধ, তথ্যপ্রযুক্তি, প্লাস্টিক ও কৃষি প্রক্রিয়াজাত পণ্য রপ্তানি বাড়িয়ে একক-খাত নির্ভরতা কমাতে হবে।

উপসংহারে বলা যায়, তৈরি পোশাক শিল্পের সাফল্যকে কাজে লাগিয়ে অন্যান্য উদীয়মান শিল্পে নীতিগত সহায়তা দিতে হবে। লজিস্টিকস খাতের উন্নয়ন এবং আঞ্চলিক বাণিজ্য চুক্তি সম্পাদনের মাধ্যমেই বাংলাদেশ তার রপ্তানি সক্ষমতা বজায় রাখতে পারবে।`
  },
  {
    id: 'wb8',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'গ্রিন ব্যাংকিং, পরিবেশবান্ধব অর্থায়ন ও জলবায়ু সহনশীল অর্থনীতি',
    targetMarks: 30,
    wordCount: 365,
    timeLimitMinutes: 18,
    keyStatistics: ['৫% সবুজ অর্থায়নের বাধ্যতামূলক লক্ষ্যমাত্রা', 'সাস্টেইনেবল ফিন্যান্স রেটিং', 'জলবায়ু ঝুঁকি তহবিল'],
    outline: ['ভূমিকা', 'বাংলাদেশ ব্যাংকের গ্রিন ব্যাংকিং নীতি', 'পরিবেশবান্ধব প্রকল্পে অর্থায়ন', 'ঝুঁকি ব্যবস্থাপনা', 'উপসংহার'],
    essayContent: `জলবায়ু পরিবর্তনের ক্ষতিকর প্রভাবের দিক থেকে বাংলাদেশ বিশ্বের অন্যতম শীর্ষ ঝুঁকিপূর্ণ দেশ। এই প্রেক্ষাপটে অর্থনৈতিক উন্নয়নকে পরিবেশবান্ধব ও টেকসই করতে বাংলাদেশ ব্যাংক প্রবর্তিত ‘গ্রিন ব্যাংকিং’ ও গ্রিন ফিন্যান্স উদ্যোগ দেশের আর্থিক খাতে অত্যন্ত গুরুত্বপূর্ণ ভূমিকা রাখছে।

কেন্দ্রীয় ব্যাংকের নির্দেশনা অনুযায়ী বাণিজ্যিক ব্যাংক ও আর্থিক প্রতিষ্ঠানগুলোকে তাদের মোট মেয়াদী ঋণের অন্তত ৫% সরাসরি পরিবেশবান্ধব বা সবুজ প্রকল্পে বিতরণ করতে হয়। এর আওতায় সৌর বিদ্যুৎ, বর্জ্য শোধনাগার (ETP), শক্তি-সাশ্রয়ী প্রযুক্তি, বায়োগ্যাস ও পুনর্ব্যবহারযোগ্য বর্জ্য ব্যবস্থাপনা প্রকল্পে কম সুদে ঋণ প্রদান করা হচ্ছে। বাংলাদেশ ব্যাংক প্রতি বছর ব্যাংকগুলোর জন্য ‘সাস্টেইনেবল ফিন্যান্স রেটিং’ প্রকাশ করে সবুজ অর্থায়নে উৎসাহিত করছে।

গ্রিন ব্যাংকিং কেবল পরিবেশ রক্ষা করে না, বরং ব্যাংকগুলোর ক্রেডিট রিস্ক বা ঋণ ঝুঁকিও কমায়। পরিবেশবান্ধব কারখানা ও স্থাপনায় ঋণ দিলে আন্তর্জাতিক ক্রেতাদের আস্থা বাড়ে এবং গ্রিন ক্লাইমেট ফান্ড (GCF) এর মতো আন্তর্জাতিক তহবিল থেকে সহজে অর্থায়ন পাওয়া যায়।

উপসংহারে বলা যায়, জলবায়ু সহনশীল টেকসই অর্থনীতি গড়তে সবুজ অর্থায়নের পরিধি আরও বাড়াতে হবে। ব্যাংকগুলোর পাশাপাশি ব্যাংক বহির্ভূত আর্থিক প্রতিষ্ঠান ও ক্ষুদ্রঋণ সংস্থাসমূহকে গ্রিন ফিন্যান্সে যুক্ত করার মাধ্যমে পরিবেশবান্ধব উন্নয়ন নিশ্চিত করা সম্ভব।`
  },
  {
    id: 'wb9',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'এজেন্ট ব্যাংকিং ও মোবাইল ফিন্যান্সিয়াল সার্ভিস (MFS): গ্রামীণ আর্থিক অন্তর্ভুক্তি',
    targetMarks: 30,
    wordCount: 360,
    timeLimitMinutes: 18,
    keyStatistics: ['২১,০০০+ এজেন্ট ব্যাংকিং আউটলেট', 'বায়োমেট্রিক আঙুলের ছাপ নিরাপত্তা', 'গ্রামীণ আমানত ও রেমিট্যান্স বিতরণ'],
    outline: ['ভূমিকা', 'এজেন্ট ব্যাংকিং ও এমএফএস বিস্তার', 'আর্থিক অন্তর্ভুক্তিতে ভূমিকা', 'গ্রামীণ অর্থনীতিতে প্রভাব', 'উপসংহার'],
    essayContent: `একটি দেশের অন্তর্ভুক্তিমূলক অর্থনৈতিক প্রবৃদ্ধির পূর্বশর্ত হলো সমাজের সর্বস্তরের মানুষকে আনুষ্ঠানিক আর্থিক সেবার আওতায় আনা। বাংলাদেশে ‘এজেন্ট ব্যাংকিং’ এবং ‘মোবাইল ফিন্যান্সিয়াল সার্ভিস’ (MFS) এর দ্রুত প্রসার গ্রামীণ অর্থনীতির চিত্র পুরোপুরি বদলে দিয়েছে।

বাংলাদেশ ব্যাংকের নীতিমালা অনুযায়ী, যেখানে পূর্ণাঙ্গ ব্যাংক শাখা খোলা লাভজনক নয়, সেখানে বায়োমেট্রিক আঙুলের ছাপ নিরাপত্তার মাধ্যমে এজেন্ট আউটলেট পরিচালিত হচ্ছে। গ্রামের সাধারণ মানুষ, কৃষক ও ক্ষুদ্র ব্যবসায়ীরা অনায়াসে সঞ্চয়ী হিসাব খোলা, নগদ জমা-উত্তোলন, প্রবাসী রেমিট্যান্স গ্রহণ এবং ক্ষুদ্র কৃষি ঋণ সুবিধা পাচ্ছেন। বর্তমানে দেশজুড়ে ২১,০০০ এর বেশি এজেন্ট আউটলেট গ্রামীণ আর্থিক প্রবাহ বৃদ্ধি করেছে।

এমএফএস এবং এজেন্ট ব্যাংকিং এর যৌথ প্রভাবে মহাজনী সুদের ওপর গ্রামীণ মানুষের নির্ভরতা অনেকাংশে কমেছে। এটি নারীদের আর্থিক ক্ষমতায়ন বৃদ্ধি করেছে এবং গ্রামীণ ক্ষুদ্র উদ্যোক্তাদের প্রাতিষ্ঠানিক আর্থিক ব্যবস্থার সাথে যুক্ত করেছে।

উপসংহারে বলা যায়, এজেন্ট ব্যাংকিং ও এমএফএস বাংলাদেশের আর্থিক অন্তর্ভুক্তির সফল রোল মডেল। এজেন্টদের তদারকি জোরদার করা, সাইবার নিরাপত্তা বাড়ানো এবং ডিজিটাল আর্থিক স্বাক্ষরতা প্রসারের মাধ্যমে এই সেবাগুলোকে আরও জনবান্ধব করতে হবে।`
  },
  {
    id: 'wb10',
    language: 'Bangla',
    category: 'Focus Writing',
    title: 'ব্যাংক খাতে সাইভার নিরাপত্তা ব্যবস্থা ও কৃত্রিম বুদ্ধিমত্তা (AI) এর প্রয়োগ',
    targetMarks: 30,
    wordCount: 375,
    timeLimitMinutes: 18,
    keyStatistics: ['সিকিউরিটি অপারেশনস সেন্টার (SOC)', 'স্মার্ট ই-কেওয়াইসি (e-KYC)', 'সোসাইটি ফর ওয়ার্ল্ডওয়াইড ইন্টারব্যাংক (SWIFT) নিরাপত্তা'],
    outline: ['ভূমিকা', 'সাইবার ঝুঁকি ও নিরাপত্তা অবকাঠামো', 'কৃত্রিম বুদ্ধিমত্তা (AI) এর ভূমিকা', 'কেন্দ্রীয় ব্যাংকের নির্দেশনা', 'উপসংহার'],
    essayContent: `প্রযুক্তির উৎকর্ষতার সাথে সাথে ব্যাংকিং খাত দ্রুত ডিজিটাল রূপান্তরের মধ্য দিয়ে যাচ্ছে। একইসাথে সাইবার আক্রমণের ঝুঁকি বৃদ্ধি পাওয়ায় ব্যাংকগুলোর সাইবার নিরাপত্তা অবকাঠামো শক্তিশালীকরণ এবং কৃত্রিম বুদ্ধিমত্তা (AI) প্রযুক্তি গ্রহণ অপরিহার্য হয়ে উঠেছে।

বাংলাদেশ ব্যাংক দেশের সকল ব্যাংককে ২৪/৭ সিকিউরিটি অপারেশনস সেন্টার (SOC) স্থাপন, সুইফট (SWIFT) সংযোগের নিরাপত্তা নিশ্চিতকরণ এবং টু-ফ্যাক্টর অথেনটিকেশন (2FA) বাধ্যতামূলক করার নির্দেশ দিয়েছে। ব্যাংকগুলো এখন এআই (AI) ও মেশিন লার্নিং অ্যালগরিদম ব্যবহার করে অস্বাভাবিক বা সন্দেহজনক লেনদেন (STR) রিয়েল-টাইমে সনাক্ত করছে, যা অনলাইন জালিয়াতি ও ক্রেডিট কার্ড ফ্রেড রোধে অত্যন্ত কার্যকর।

কৃত্রিম বুদ্ধিমত্তা ব্যবহারের মাধ্যমে ব্যাংকগুলো গ্রাহক সেবায় চ্যাটবট, স্বয়ংক্রিয় ই-কেওয়াইসি (e-KYC) এবং স্বয়ংক্রিয় ক্রেডিট স্কোরিং পরিচালনা করছে। এতে পরিচালন ব্যয় কমছে এবং সেবার মান দ্রুততর হচ্ছে। তবে এআই ব্যবহারের পাশাপাশি গ্রাহকের ব্যক্তিগত ডেটা সুরক্ষা ও ফিশিং আক্রমণ প্রতিরোধে নিরবচ্ছিন্ন নজরদারি প্রয়োজন।

পরিশেষে বলা যায়, নিরাপদ ডিজিটাল ব্যাংকিং ব্যবস্থা গড়ে তুলতে ব্যাংকিং খাতে উচ্চ প্রশিক্ষিত সাইবার বিশেষজ্ঞ তৈরি এবং অত্যাধুনিক এআই প্রযুক্তি সংযোজন করতে হবে। কেন্দ্রীয় ব্যাংকের কঠোর নজরদারি ও ব্যাংকগুলোর প্রযুক্তিগত বিনিয়োগই সাইবার ঝুঁকি মুক্ত ব্যাংকিং খাত নিশ্চিত করতে পারে।`
  }
];
