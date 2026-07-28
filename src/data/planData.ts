export interface DayTask {
  id: string;
  title: string;
  duration: string;
  subject: string;
  marks: number;
  description: string;
  tasks: string[];
  actionType: 'math' | 'writing' | 'grammar' | 'banking' | 'translation' | 'mock' | 'flashcards';
  linkTarget?: string;
}

export interface DayPlan {
  day: number;
  date: string;
  dayOfWeek: string;
  title: string;
  focusArea: string;
  timeBudget: string;
  isWeekend: boolean;
  tasks: DayTask[];
}

export const TEN_DAY_PLAN: DayPlan[] = [
  {
    day: 1,
    date: '28 July 2026',
    dayOfWeek: 'Tuesday',
    title: 'Diagnostic & Syllabus Alignment',
    focusArea: 'Baseline Testing & Syllabus Calibration',
    timeBudget: '2 - 3 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd1-t1',
        title: 'Syllabus & Admit Card Cross-Check',
        duration: '20 mins',
        subject: 'General Strategy',
        marks: 200,
        description: 'Verify official Bangladesh Bank written syllabus (200 marks, 2 hours). Confirm mark weights across all 9 sections.',
        tasks: [
          'Confirm exam date: Friday, 7 August 2026 (10:00 AM - 12:00 PM)',
          'Note 9 section breakdown: Focus Writing Eng (30), Focus Writing Bng (30), Math (30), Analytical/Argumentative (40), Bangla Grammar (10), Eng Proficiency (20), Translation (20), Banking (10), GK (10)'
        ],
        actionType: 'grammar'
      },
      {
        id: 'd1-t2',
        title: 'Cold Timed Baseline Writing Test',
        duration: '45 mins',
        subject: 'Focus Writing',
        marks: 60,
        description: 'Write 1 English paragraph (12 mins) on "Monetary Policy & Inflation in Bangladesh" and 1 Bangla paragraph (15 mins) on "ব্যাংক খাতের সংস্কার ও খেলাপি ঋণ" under strict time limits without prior preparation.',
        tasks: [
          'English Prompt: Challenges of controlling inflation through high repo rates in Bangladesh.',
          'Bangla Prompt: খেলাপি ঋণ নিয়ন্ত্রণে বাংলাদেশ ব্যাংকের নীতি ও বাণিজ্যিক ব্যাংকের ভূমিকা।',
          'Evaluate flow, clarity, paragraph structure, and data usage.'
        ],
        actionType: 'writing'
      },
      {
        id: 'd1-t3',
        title: 'Cold Math Diagnostic (10 Problems)',
        duration: '30 mins',
        subject: 'Mathematics',
        marks: 30,
        description: 'Solve 5 SSC level arithmetic & algebra math problems in full written format under 15 minutes to measure speed & accuracy.',
        tasks: [
          'Solve Profit-Loss & Interest rate written problems.',
          'Identify formatting gaps in step-by-step presentation.'
        ],
        actionType: 'math'
      }
    ]
  },
  {
    day: 2,
    date: '29 July 2026',
    dayOfWeek: 'Wednesday',
    title: 'Bangla Grammar I & Banking Basics',
    focusArea: 'কারক, সমাস, সন্ধি & Monetary Policy Tools',
    timeBudget: '2.5 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd2-t1',
        title: 'Bangla Grammar: কারক ও বিভক্তি, সমাস, সন্ধি বিচ্ছেদ',
        duration: '60 mins',
        subject: 'Bangla Grammar',
        marks: 10,
        description: 'Master core rules and identify examples for কারক ও বিভক্তি, 6 types of সমাস, and গুরুত্বপূর্ণ সন্ধি বিচ্ছেদ.',
        tasks: [
          'Study 6 categories of কারক (কর্তৃ, কর্ম, করণ, সম্প্রদান, অপাদান, অধিকরণ)',
          'Practice identifying 6 primary সমাস (দ্বন্দ্ব, কর্মধারয়, তৎপুরুষ, বহুব্রীহি, দ্বিগু, অব্যয়ীভাব)',
          'Memorize নিপাতনে সিদ্ধ সন্ধি and high-frequency সন্ধি বিচ্ছেদ'
        ],
        actionType: 'grammar'
      },
      {
        id: 'd2-t2',
        title: 'Banking Core Concepts & BB Policy Rates',
        duration: '45 mins',
        subject: 'Financial & Banking Knowledge',
        marks: 10,
        description: 'Memorize monetary policy tools (Repo 10%, SDF 7.5%, SLF 11.5%, CRR 4%, SLR 13%) and key banking terms.',
        tasks: [
          'Learn Repo rate, Reverse Repo, SDF, SLF, Call Money Rate',
          'Review CRR (Cash Reserve Ratio) & SLR (Statutory Liquidity Ratio)',
          'Study NPL (Non-Performing Loan) classifications & Basel III capital framework'
        ],
        actionType: 'banking'
      },
      {
        id: 'd2-t3',
        title: 'Timed English Paragraph Sprint',
        duration: '25 mins',
        subject: 'Focus Writing',
        marks: 30,
        description: 'Write a 200-word structured paragraph on "FinTech & Cashless Society in Bangladesh" in under 15 minutes.',
        tasks: [
          'Use 3-part structure: Thesis statement, 2 body points with data, synthesis conclusion.',
          'Quote key stats: MFS transactions, Agent Banking reach.'
        ],
        actionType: 'writing'
      }
    ]
  },
  {
    day: 3,
    date: '30 July 2026',
    dayOfWeek: 'Thursday',
    title: 'Bangla Grammar II & GK Bangladesh',
    focusArea: 'বানান শুদ্ধি, বাগধারা & National Economic Affairs',
    timeBudget: '2.5 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd3-t1',
        title: 'Bangla Grammar: বানান শুদ্ধি, বাগধারা, এক কথায় প্রকাশ',
        duration: '50 mins',
        subject: 'Bangla Grammar',
        marks: 10,
        description: 'Review 50 commonly misspelled Bangla words (ভুল ও শুদ্ধ বানান), 30 bank-favorite বাগধারা, and এক কথায় প্রকাশ.',
        tasks: [
          'Practice high-frequency spellings: শশধর, সংবর্ধনা, মুহূর্ত, স্বায়ত্তশাসন, অপরাহ্ণ, প্রতিযোগিতা',
          'Memorize bagdhara meanings and sentence formations',
          'Review 30 top এক কথায় প্রকাশ for bank exams'
        ],
        actionType: 'grammar'
      },
      {
        id: 'd3-t2',
        title: 'GK: Feb 2026 Transition & Economic Indicators',
        duration: '45 mins',
        subject: 'General Knowledge',
        marks: 10,
        description: 'Memorize key facts regarding the Feb 2026 elections, Tarique Rahman cabinet swearing-in, current BB Governor Md Mostaqur Rahman, and FY27 budget.',
        tasks: [
          'Swearing in date of Tarique Rahman PM: 17 Feb 2026 (following Feb 12 national elections)',
          'BB Governor: Md Mostaqur Rahman (succeeded Dr. Ahsan H. Mansur)',
          'FY 2026-27 National Budget outlay: Tk 9.38 lakh crore presented by Finance Minister Amir Khosru Mahmud Chowdhury'
        ],
        actionType: 'banking'
      },
      {
        id: 'd3-t3',
        title: 'Timed Bangla Focus Paragraph Sprint',
        duration: '25 mins',
        subject: 'Focus Writing Bangla',
        marks: 30,
        description: 'Write a 200-word paragraph in Bangla on "মূল্যস্ফীতি বনাম সাধারণ মানুষের জীবনযাত্রা" within 15 minutes.',
        tasks: [
          'Structure paragraph with strong introductory thesis',
          'Cite current food inflation figures (~9-10%) and monetary tightening stance'
        ],
        actionType: 'writing'
      }
    ]
  },
  {
    day: 4,
    date: '31 July 2026',
    dayOfWeek: 'Friday',
    title: 'Mock Exam #1 & Math/English Sweep',
    focusArea: 'Full 2-Hour Mock #1 & SSC Math Sweep',
    timeBudget: '5.5 Hours (Weekend Block)',
    isWeekend: true,
    tasks: [
      {
        id: 'd4-t1',
        title: 'Full 2-Hour Mock Exam #1 (200 Marks)',
        duration: '120 mins',
        subject: 'Mock Exam',
        marks: 200,
        description: 'Simulate full 2-hour exam (10:00 AM - 12:00 PM) covering all 9 sections under strict exam conditions.',
        tasks: [
          'Complete short objective sections first: GK, Bangla Grammar, Banking, English Proficiency (50 marks in 30 mins)',
          'Spend 18 mins each on Focus Writing Eng, Focus Writing Bng, Math (30m each)',
          'Spend 24 mins on Analytical Reasoning (40m)'
        ],
        actionType: 'mock'
      },
      {
        id: 'd4-t2',
        title: 'Mock #1 Self-Grading & Time Audit',
        duration: '45 mins',
        subject: 'General Strategy',
        marks: 200,
        description: 'Score your mock attempt objectively against guidelines. Note which sections ran out of time.',
        tasks: [
          'Check math step accuracy and calculations',
          'Evaluate Focus Writing depth and structural organization'
        ],
        actionType: 'mock'
      },
      {
        id: 'd4-t3',
        title: 'SSC Math Topic Sweep (Written Solved Set)',
        duration: '90 mins',
        subject: 'Mathematics',
        marks: 30,
        description: 'Solve 10 classic BB AD written math problems covering Profit-Loss, Interest, Time & Work, Speed & Distance, and Geometry.',
        tasks: [
          'Master equations setup for word problems',
          'Write step-by-step mathematical explanations'
        ],
        actionType: 'math'
      },
      {
        id: 'd4-t4',
        title: 'English Grammar Rules Sweep',
        duration: '45 mins',
        subject: 'English Proficiency',
        marks: 20,
        description: 'Review prescriptive English grammar rules: Right forms of verbs, Subject-verb agreement, Transformation, Phrasal verbs.',
        tasks: [
          'Review active/passive, simple/complex/compound transformation rules',
          'Memorize high-frequency group verbs (bear out, call off, put up with, etc.)'
        ],
        actionType: 'grammar'
      }
    ]
  },
  {
    day: 5,
    date: '1 August 2026',
    dayOfWeek: 'Saturday',
    title: 'Analytical Writing (40 Marks) & Translation',
    focusArea: 'Argumentative Essay Architecture & Translation Reps',
    timeBudget: '5 Hours (Weekend Block)',
    isWeekend: true,
    tasks: [
      {
        id: 'd5-t1',
        title: 'Analytical & Argumentative Writing Mastery (40 Marks)',
        duration: '120 mins',
        subject: 'Analytical Reasoning',
        marks: 40,
        description: 'Master the 4-part argumentative essay template: Introduction with Thesis, Arguments FOR, Counterarguments & Rebuttal, Synthesis Conclusion.',
        tasks: [
          'Study template for taking a clear stance under time pressure',
          'Write 2 full timed argumentative essays (Topic 1: Bank Mergers in Bangladesh - Pro vs Con; Topic 2: Artificial Intelligence in Banking Sector)'
        ],
        actionType: 'writing'
      },
      {
        id: 'd5-t2',
        title: 'Bangla -> English Translation Reps (20 Marks)',
        duration: '90 mins',
        subject: 'Translation',
        marks: 20,
        description: 'Translate 4 classic banking & economic news passages from Bangla to English under timed conditions.',
        tasks: [
          'Focus on maintaining proper tense, sentence structure, and vocabulary',
          'Review bank translation vocabulary (মূল্যস্ফীতি = inflation, সামষ্টিক অর্থনীতি = macroeconomics, রিজার্ভ = forex reserve, দেনাপাওনা = balance of payments)'
        ],
        actionType: 'translation'
      },
      {
        id: 'd5-t3',
        title: 'Flashcard Spaced Repetition Pass',
        duration: '45 mins',
        subject: 'Bangla Grammar & Banking',
        marks: 20,
        description: 'Drill flashcard decks for Bangla grammar rules, error corrections, and financial acronyms.',
        tasks: [
          'Flip through 50 flashcards in Bangla Grammar & Banking Terms',
          'Mark cards needing review'
        ],
        actionType: 'flashcards'
      }
    ]
  },
  {
    day: 6,
    date: '2 August 2026',
    dayOfWeek: 'Sunday',
    title: 'GK/Banking Cheat Sheet & Bangla Focus Writing',
    focusArea: 'Economic Statistics Consolidation & Bangla Essay Reps',
    timeBudget: '3 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd6-t1',
        title: 'Economic & Banking Data Statistics Sheet',
        duration: '45 mins',
        subject: 'Financial & Banking Knowledge',
        marks: 10,
        description: 'Memorize current macroeconomic statistics for instant quoting in Focus Writing.',
        tasks: [
          'GDP Growth FY26 range: ~3.9% - 4.7%',
          'Inflation: ~8.5% - 9.5%',
          'Repo Rate: 10% (tight monetary stance since Oct 2024)',
          'Forex Reserves: ~$30 Billion',
          'Remittance: Record monthly high ~$3.75 Billion in March 2026'
        ],
        actionType: 'banking'
      },
      {
        id: 'd6-t2',
        title: 'Two Timed Bangla Focus Essays (30 Marks)',
        duration: '60 mins',
        subject: 'Focus Writing Bangla',
        marks: 30,
        description: 'Write 2 full Bangla Focus Essays within 18 minutes each.',
        tasks: [
          'Essay 1: খেলাপি ঋণ ও ব্যাংক খাতের টেকসই সংস্কার',
          'Essay 2: এলডিসি উত্তরণ ও বাংলাদেশের বৈদেশিক বাণিজ্যের চ্যালেঞ্জ'
        ],
        actionType: 'writing'
      },
      {
        id: 'd6-t3',
        title: 'Quick-Fire Math Set (5 Problems)',
        duration: '30 mins',
        subject: 'Mathematics',
        marks: 30,
        description: 'Solve 5 quick SSC written math problems focusing on Ratio, Averages, and Algebra.',
        tasks: [
          'Ensure speed stays under 3.5 minutes per math problem.'
        ],
        actionType: 'math'
      }
    ]
  },
  {
    day: 7,
    date: '3 August 2026',
    dayOfWeek: 'Monday',
    title: 'Focus Writing English & Triage',
    focusArea: 'English Focus Essay Reps & Weakness Triage',
    timeBudget: '3 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd7-t1',
        title: 'Two Timed English Focus Essays (30 Marks)',
        duration: '60 mins',
        subject: 'Focus Writing English',
        marks: 30,
        description: 'Write 2 full English Focus Essays within 18 minutes each.',
        tasks: [
          'Essay 1: Bangladesh Bank Tight Monetary Stance vs Economic Growth Trade-off',
          'Essay 2: Smart Banking, Cashless Society & Financial Inclusion in Bangladesh'
        ],
        actionType: 'writing'
      },
      {
        id: 'd7-t2',
        title: 'Targeted Weakness Triage',
        duration: '60 mins',
        subject: 'General Strategy',
        marks: 200,
        description: 'Spend 1 hour on whichever section Mock #1 identified as your weakest link.',
        tasks: [
          'If Bangla Grammar: drill কারক & সমাস exercises',
          'If Math: practice Time & Work equations setup',
          'If Translation: rewrite 2 passages'
        ],
        actionType: 'grammar'
      },
      {
        id: 'd7-t3',
        title: 'Bangla Grammar & Idioms Flashcards',
        duration: '30 mins',
        subject: 'Flashcards',
        marks: 20,
        description: 'Rapid drill pass on flashcard decks.',
        tasks: [
          'Review all red/flagged flashcards from previous days.'
        ],
        actionType: 'flashcards'
      }
    ]
  },
  {
    day: 8,
    date: '4 August 2026',
    dayOfWeek: 'Tuesday',
    title: 'Mock Exam #2 (Final Full Pacing Trial)',
    focusArea: 'Full 2-Hour Timed Simulation #2',
    timeBudget: '3.5 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd8-t1',
        title: 'Full 2-Hour Mock Exam #2 (200 Marks)',
        duration: '120 mins',
        subject: 'Mock Exam',
        marks: 200,
        description: 'Execute second full timed mock paper. Benchmark pacing against Mock #1.',
        tasks: [
          'Strict adherence to time budget per section',
          'No section left blank - partial answers where running out of time'
        ],
        actionType: 'mock'
      },
      {
        id: 'd8-t2',
        title: 'Mock #2 Score & Speed Comparison',
        duration: '40 mins',
        subject: 'General Strategy',
        marks: 200,
        description: 'Compare scores and writing speed. Ensure short sections take under 30 minutes total.',
        tasks: [
          'Verify objective accuracy in GK, Banking, Grammar',
          'Check word counts on Focus Writing & Analytical essays'
        ],
        actionType: 'mock'
      }
    ]
  },
  {
    day: 9,
    date: '5 August 2026',
    dayOfWeek: 'Wednesday',
    title: 'Targeted Repair & Current Affairs Skim',
    focusArea: 'Final Weak Spot Repair & News Skim',
    timeBudget: '2.5 Hours',
    isWeekend: false,
    tasks: [
      {
        id: 'd9-t1',
        title: 'Final Current Affairs & Banking News Skim',
        duration: '45 mins',
        subject: 'General Knowledge',
        marks: 20,
        description: 'Skim latest week economic headlines, Bangladesh Bank circular updates, and policy statements.',
        tasks: [
          'Verify latest forex reserve figures',
          'Review recent Bangladesh Bank directives'
        ],
        actionType: 'banking'
      },
      {
        id: 'd9-t2',
        title: 'Math Formula & Geometry Theorem Review',
        duration: '45 mins',
        subject: 'Mathematics',
        marks: 30,
        description: 'Review key algebraic identities, compound interest formulas, and mensuration/area formulas.',
        tasks: [
          'Memorize compound interest formulas: A = P(1 + r/100)^n',
          'Review circle area, triangle area, trapezium area formulas'
        ],
        actionType: 'math'
      },
      {
        id: 'd9-t3',
        title: 'Final Bangla Grammar Rapid Pass',
        duration: '30 mins',
        subject: 'Bangla Grammar',
        marks: 10,
        description: 'Final review of 50 misspelled words and 30 bagdhara meanings.',
        tasks: [
          'Verify tricky spellings & sentence correction rules'
        ],
        actionType: 'grammar'
      }
    ]
  },
  {
    day: 10,
    date: '6 August 2026',
    dayOfWeek: 'Thursday',
    title: 'Taper, Cheat Sheets & Exam Readiness',
    focusArea: 'Rest, Logistics & High-Level Memory Skim',
    timeBudget: '1.5 Hours (Light Taper)',
    isWeekend: false,
    tasks: [
      {
        id: 'd10-t1',
        title: 'Cheat Sheet & Data Quotes Skim Only',
        duration: '45 mins',
        subject: 'General Strategy',
        marks: 200,
        description: 'Skim your 1-page statistics sheet, math formulas, and essay structure templates. No new learning or heavy mocks.',
        tasks: [
          'Review essay structure templates',
          'Recall economic statistics (Repo 10%, Inflation ~9%, Reserves ~$30B)'
        ],
        actionType: 'flashcards'
      },
      {
        id: 'd10-t2',
        title: 'Exam Day Logistics & Bag Preparation',
        duration: '30 mins',
        subject: 'Logistics',
        marks: 200,
        description: 'Prepare exam permit, black ballpoint pens, transparent pouch, photo ID. Verify exam center venue and transit route.',
        tasks: [
          'Print admit card from erecruitment.bb.org.bd',
          'Prepare 3-4 black ballpoint pens (smooth flow)',
          'Plan travel route to arrive at least 1 hour early (by 9:00 AM for 10:00 AM start)',
          'Sleep early (by 10:30 PM)'
        ],
        actionType: 'mock'
      }
    ]
  }
];
