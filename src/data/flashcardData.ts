export interface Flashcard {
  id: string;
  category: 'Bangla Grammar' | 'Banking & Finance' | 'English Grammar & Idioms' | 'Economic Statistics';
  frontPrompt: string;
  backAnswer: string;
  explanation?: string;
  tags: string[];
}

export const FLASHCARD_DECKS: Flashcard[] = [
  {
    id: 'fc1',
    category: 'Bangla Grammar',
    frontPrompt: 'পাগলে কিনা বলে — "পাগলে" কোন কারকে কোন বিভক্তি?',
    backAnswer: 'কর্তৃকারকে ৭মী (এ) বিভক্তি',
    explanation: 'কে বলে? পাগল। পাগল + এ = ৭মী বিভক্তি।',
    tags: ['কারক', 'বাংলা ব্যাকরণ']
  },
  {
    id: 'fc2',
    category: 'Bangla Grammar',
    frontPrompt: 'তুষারশুভ্র — এটি কোন ধরনের সমাস?',
    backAnswer: 'উপমান কর্মধারয় সমাস (ব্যাসবাক্য: তুষারের ন্যায় শুভ্র)',
    explanation: 'পরপদের সাধারণ ধর্ম (শুভ্রতা) প্রত্যক্ষভাবে বিদ্যমান থাকলে উপমান কর্মধারয় হয়।',
    tags: ['সমাস', 'বাংলা ব্যাকরণ']
  },
  {
    id: 'fc3',
    category: 'Bangla Grammar',
    frontPrompt: 'সঠিক বানান কোনটি: (ক) স্বায়ত্তশাসন নাকি (খ) স্বায়ত্বশাসন?',
    backAnswer: 'সঠিক বানান: (ক) স্বায়ত্তশাসন',
    explanation: 'স্বায়ত্ত + শাসন = স্বায়ত্তশাসন (ত-এ ত-ব ফলা)।',
    tags: ['বানান শুদ্ধি']
  },
  {
    id: 'fc4',
    category: 'Bangla Grammar',
    frontPrompt: 'মুমূর্ষু শব্দের সঠিক বানান বিশ্লেষণ করো।',
    backAnswer: 'মুমূর্ষু (ম-এ হ্রস্ব-উ, ম-এ দীর্ঘ-ঊ, ষ-এ হ্রস্ব-উ রেফ)',
    explanation: 'হ্রস্ব-উ + দীর্ঘ-ঊ + হ্রস্ব-উ (উ-ঊ-উ প্যাটার্ন)।',
    tags: ['বানান শুদ্ধি']
  },
  {
    id: 'fc5',
    category: 'Bangla Grammar',
    frontPrompt: 'উপমিত কর্মধারয় সমাসের ব্যাসবাক্য রূপ: "মুখচন্দ্র"',
    backAnswer: 'মুখ চন্দ্রের ন্যায় (কাল্পনিক তুলনা)',
    explanation: 'উপমান ও উপমেয়ের মধ্যে গুণ উল্লেখ না থাকলে উপমিত কর্মধারয় হয়।',
    tags: ['সমাস']
  },
  {
    id: 'fc6',
    category: 'Banking & Finance',
    frontPrompt: 'What is the current policy (Repo) rate of Bangladesh Bank?',
    backAnswer: '10.0% per annum',
    explanation: 'Held tight at 10% since October 2024 to combat inflation.',
    tags: ['Monetary Policy', 'Banking']
  },
  {
    id: 'fc7',
    category: 'Banking & Finance',
    frontPrompt: 'What is the Cash Reserve Ratio (CRR) requirement in Bangladesh?',
    backAnswer: '4.0% bi-weekly (daily minimum 3.5%)',
    explanation: 'Unremunerated cash reserve deposited directly with BB.',
    tags: ['CRR', 'Liquidity']
  },
  {
    id: 'fc8',
    category: 'Banking & Finance',
    frontPrompt: 'What is the Statutory Liquidity Ratio (SLR) for conventional commercial banks?',
    backAnswer: '13.0% (5.5% for Islamic banks)',
    explanation: 'Held by commercial banks in cash, gold, or T-bills/bonds.',
    tags: ['SLR', 'Liquidity']
  },
  {
    id: 'fc9',
    category: 'Banking & Finance',
    frontPrompt: 'What is the minimum Capital Adequacy Ratio (CAR) under Basel III in Bangladesh?',
    backAnswer: '12.5% of Risk-Weighted Assets (10.0% CAR + 2.5% CCB)',
    explanation: 'Enforced by BB to absorb financial losses.',
    tags: ['Basel III', 'Capital']
  },
  {
    id: 'fc10',
    category: 'Banking & Finance',
    frontPrompt: 'What is the coverage limit of Deposit Insurance Scheme (DIS) in Bangladesh?',
    backAnswer: 'Up to Tk 2,00,000 (2 Lakh Taka) per depositor per bank',
    explanation: 'Administered under Deposit Insurance Trust Fund (DITF).',
    tags: ['Deposit Insurance', 'BB Rules']
  },
  {
    id: 'fc11',
    category: 'Economic Statistics',
    frontPrompt: 'Who is the current Governor of Bangladesh Bank (2026)?',
    backAnswer: 'Md Mostaqur Rahman',
    explanation: 'Succeeded Dr. Ahsan H. Mansur as 14th Governor.',
    tags: ['BB Governor', 'GK']
  },
  {
    id: 'fc12',
    category: 'Economic Statistics',
    frontPrompt: 'When is Bangladesh scheduled to officially graduate from LDC status?',
    backAnswer: 'November 2026',
    explanation: 'As per UN Committee for Development Policy (CDP) recommendation.',
    tags: ['LDC Graduation', 'GK']
  }
];
