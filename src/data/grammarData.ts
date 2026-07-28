export interface BanglaGrammarCategory {
  id: string;
  name: string;
  weight: string;
  description: string;
  rules: {
    ruleTitle: string;
    explanation: string;
    examples: { target: string; breakdown: string; meaning?: string }[];
  }[];
}

export interface EnglishGrammarRule {
  id: string;
  topic: string;
  ruleTitle: string;
  explanation: string;
  incorrectExample: string;
  correctExample: string;
  examTip: string;
}

export const BANGLA_GRAMMAR_MODULES: BanglaGrammarCategory[] = [
  {
    id: 'bg-karok',
    name: '১. কারক ও বিভক্তি (৬টি কারক নির্ণয়ের মাস্টার গাইড)',
    weight: '২-৩ নম্বর',
    description: 'ক্রিয়াপদের সাথে নামপদের সরাসরি সম্পর্ককে কারক বলে। কারক ৬ প্রকার।',
    rules: [
      {
        ruleTitle: '১.১ কর্তৃকারক (ক্রিয়াকে "কে/কারা" দিয়ে প্রশ্ন)',
        explanation: 'যে বাক্যটির ক্রিয়া সম্পাদন করে তাকে কর্তাকারক বলে।',
        examples: [
          { target: 'পাগলে কিনা বলে, ছাগলে কিনা খায়', breakdown: 'পাগল + এ = কর্তৃকারকে ৭মী বিভক্তি' },
          { target: 'রহিম বই পড়ে', breakdown: 'রহিম = ০০/শূন্য বিভক্তি' },
          { target: 'গরুতে দুধ দেয়', breakdown: 'গরু + তে = ৭মী বিভক্তি' },
          { target: 'আমার যাওয়া হয়নি', breakdown: 'আমার = ৬ষ্ঠী বিভক্তি (কর্তৃকারকে ৬ষ্ঠী)' }
        ]
      },
      {
        ruleTitle: '১.২ কর্মকারক (ক্রিয়াকে "কী/কাকে" দিয়ে প্রশ্ন)',
        explanation: 'যাকে আশ্রয় করে কর্তা ক্রিয়া সম্পাদন করে তাকে কর্মকারক বলে।',
        examples: [
          { target: 'ডাক্তার ডাকো', breakdown: 'ডাক্তার = শূন্য বিভক্তি (কর্মকারকে শূন্য)' },
          { target: 'আমাকে একটি বই দাও', breakdown: 'আমাকে = ২য়া বিভক্তি (কর্মকারকে ২য়া)' },
          { target: 'ধোপাকে কাপড় দাও', breakdown: 'ধোপা + কে = ২য়া বিভক্তি (স্বত্ব ত্যাগ না হওয়ায় কর্ম)' },
          { target: 'বুলবুলিতে ধান খেয়েছে', breakdown: 'ধান = শূন্য বিভক্তি' }
        ]
      },
      {
        ruleTitle: '১.৩ করণকারক (ক্রিয়াকে "কী দিয়ে/কিসের দ্বারা" দিয়ে প্রশ্ন)',
        explanation: 'করণ শব্দের অর্থ যন্ত্র, সহায় বা উপায়। ক্রিয়া সাধনের মাধ্যম বা উপায়ই করণ কারক।',
        examples: [
          { target: 'কলমে লেখা হয়', breakdown: 'কলম + এ = করণকারকে ৭মী' },
          { target: 'টাকায় কিনা হয়', breakdown: 'টাকা + ায় = করণকারকে ৭মী' },
          { target: 'শিকারি বিড়াল গোঁফে চেনা যায়', breakdown: 'গোঁফ + এ = করণকারকে ৭মী' },
          { target: 'মন দিয়ে কর সবে বিদ্যা উপার্জনে', breakdown: 'মন দিয়ে = ৩য়া বিভক্তি' }
        ]
      },
      {
        ruleTitle: '১.৪ সম্প্রদানকারক (স্বত্ব ত্যাগ করে দান)',
        explanation: 'যাকে সম্পূর্ণ স্বত্ব (অধিকার) ত্যাগ করে কিছু দান বা সাহায্য করা হয়।',
        examples: [
          { target: 'সৎপাত্রে কন্যা দাও', breakdown: 'সৎপাত্র + এ = সম্প্রদানে ৭মী' },
          { target: 'ভিখারিকে ভিক্ষা দাও', breakdown: 'ভিখারি + কে = সম্প্রদানে ৪্থী (বা ২য়া)' },
          { target: 'অন্ধজনে দেহ আলো', breakdown: 'অন্ধজন + এ = সম্প্রদানে ৭মী' }
        ]
      },
      {
        ruleTitle: '১.৫ অপাদানকারক (চলন, ভয়, বিচ্যুত, জাত, গৃহিত, উৎপন্ন)',
        explanation: 'যা থেকে কিছু বিচ্যুত, জাত, গৃহীত, ভীত, আরম্ভ বা উৎপন্ন হয়।',
        examples: [
          { target: 'গাছ থেকে পাতা পড়ে', breakdown: 'গাছ থেকে = অপাদানে ৫মী বিভক্তি' },
          { target: 'তিলে তেল হয়', breakdown: 'তিল + এ = অপাদানে ৭মী (উৎপন্ন অর্থে)' },
          { target: 'বাঘকে ভয় পায় না কে?', breakdown: 'বাঘ + কে = অপাদানে ২য়া (ভয় অর্থে)' },
          { target: 'পাপে বিরত হও', breakdown: ' পাপ + এ = অপাদানে ৭মী' }
        ]
      },
      {
        ruleTitle: '১.৬ অধিকরণকারক (স্থান, কাল, বিষয়)',
        explanation: 'ক্রিয়া সম্পাদনের সময় (কাল) এবং আধারকে (স্থান/বিষয়) অধিকরণ কারক বলে।',
        examples: [
          { target: 'পুকুরে মাছ আছে', breakdown: 'পুকুর + এ = স্থানাধিকরণে ৭মী' },
          { target: 'প্রভাতে সূর্য ওঠে', breakdown: 'প্রভাত + এ = কালাধিকরণে ৭মী' },
          { target: 'সে ব্যাকরণে পণ্ডিত কিন্তু গণিতে কাঁচা', breakdown: 'ব্যাকরণ + এ = বিষয়াধিকরণে ৭মী' },
          { target: 'হাতে কলমে কাজ শেখো', breakdown: 'হাতে = অধিকরণে ৭মী' }
        ]
      }
    ]
  },
  {
    id: 'bg-somas',
    name: '২. সমাস (ব্যাসবাক্য সহ ৬টি সমাস নির্ণয়)',
    weight: '২ নম্বর',
    description: 'পরস্পর অর্থসঙ্গতিবিশিষ্ট একাধিক পদকে একপদে পরিণত করার প্রক্রিয়াকে সমাস বলে।',
    rules: [
      {
        ruleTitle: '২.১ দ্বন্দ্ব সমাস (উভয় পদের অর্থ প্রধান)',
        explanation: 'পূর্বপদ ও পরপদ উভয়ের অর্থই প্রাধান্য পায়। ব্যাসবাক্যে ‘ও, এবং, আর’ থাকে।',
        examples: [
          { target: 'মা-বাবা', breakdown: 'মা ও বাবা (দ্বন্দ্ব সমাস)' },
          { target: 'দম্পতি', breakdown: 'জায়া ও পতি (দ্বন্দ্ব সমাস)' },
          { target: 'হাট-বাজার', breakdown: 'হাট ও বাজার (সমার্থক দ্বন্দ্ব)' },
          { target: 'ওহি-নাকুড়', breakdown: 'ওহি ও নাকুড় (বিরোধার্থক দ্বন্দ্ব)' }
        ]
      },
      {
        ruleTitle: '২.২ কর্মধারয় সমাস (পরপদের অর্থ প্রধান: উপমান, উপমিত, রূপক)',
        explanation: 'বিশেষণ ও বিশেষ্য পদের সমাস। পরপদের অর্থ প্রাধান্য পায়।',
        examples: [
          { target: 'নীলপদ্ম', breakdown: 'নীল যে পদ্ম (সাধারণ কর্মধারয়)' },
          { target: 'তুষারশুভ্র', breakdown: 'তুষারের ন্যায় শুভ্র (উপমান কর্মধারয় - প্রত্যক্ষ গুণ আছে)' },
          { target: 'মুখচন্দ্র', breakdown: 'মুখ চন্দ্রের ন্যায় (উপমিত কর্মধারয় - কাল্পনিক তুলনা)' },
          { target: 'মনমাঝি', breakdown: 'মন রূপ মাঝি (রূপক কর্মধারয় - অভেদ কল্পনা)' },
          { target: 'স্মৃতিসৌধ', breakdown: 'স্মৃতি রক্ষার্থে সৌধ (মধ্যপদলোপী কর্মধারয়)' }
        ]
      },
      {
        ruleTitle: '২.৩ তৎপুরুষ সমাস (পূর্বপদের বিভক্তি লোপ)',
        explanation: 'পূর্বপদের ২য়া থেকে ৯মা বিভক্তি লোপ পেয়ে পরপদের অর্থ প্রাধান্য পায়।',
        examples: [
          { target: 'বিপদাপন্ন', breakdown: 'বিপদকে আপন্ন (২য়া তৎপুরুষ)' },
          { target: 'গুরুভক্তি', breakdown: 'গুরুকে ভক্তি (৪র্থী তৎপুরুষ)' },
          { target: 'রাজহাঁস', breakdown: 'হাঁসের রাজা (৬ষ্ঠী তৎপুরুষ)' },
          { target: 'বিয়েপাগলা', breakdown: 'বিয়ের জন্য পাগলা (৪র্থী তৎপুরুষ)' }
        ]
      },
      {
        ruleTitle: '২.৪ বহুব্রীহি সমাস (অন্য পদ/তৃতীয় ব্যক্তি প্রধান)',
        explanation: 'পূর্বপদ বা পরপদ কোনোটির অর্থ না বুঝিয়ে ভিন্ন ৩য় কোনো ব্যক্তি বা বস্তুকে বোঝায়।',
        examples: [
          { target: 'পীতাম্বর', breakdown: 'পীত (হলুদ) অম্বার (বস্ত্র) যার = শ্রীকৃষ্ণ' },
          { target: 'দশানন', breakdown: 'দশ আনন (মুখ) যার = রাবণ' },
          { target: 'বীণাপাণি', breakdown: 'বীণা পাণিতে (হাতে) যার = দেবী সরস্বতী' },
          { target: 'নীলকণ্ঠ', breakdown: 'নীল কণ্ঠ যার = শিব' }
        ]
      }
    ]
  },
  {
    id: 'bg-banan',
    name: '৩. বানান ও বাক্য শুদ্ধিকরণ (৫০টি ব্যাংক পরীক্ষার কমন অশুদ্ধি)',
    weight: '২-৩ নম্বর',
    description: 'বাংলা একাডেমির প্রমিত বানান রীতি অনুযায়ী সঠিক রূপ।',
    rules: [
      {
        ruleTitle: 'ব্যাংক পরীক্ষার লিখিত অংশের কমন অশুদ্ধ ও শুদ্ধ রূপ',
        explanation: 'গত ১০ বছরের ব্যাংক লিখিত পরীক্ষায় বারবার আসা শব্দমালা।',
        examples: [
          { target: 'অশুদ্ধ: শশুড়', breakdown: 'শুদ্ধ: শ্বশুর' },
          { target: 'অশুদ্ধ: সহযোগীতা', breakdown: 'শুদ্ধ: সহযোগিতা (তা প্রত্যয়ে ই-কার)' },
          { target: 'অশুদ্ধ: প্রতিযোগীতা', breakdown: 'শুদ্ধ: প্রতিযোগিতা' },
          { target: 'অশুদ্ধ: মুহুর্ত', breakdown: 'শুদ্ধ: মুহূর্ত (হ-এ হ্রস্ব-উ, র-এ দীর্ঘ-ঊ)' },
          { target: 'অশুদ্ধ:ায়ত্বশাসন', breakdown: 'শুদ্ধ: স্বায়ত্তশাসন' },
          { target: 'অশুদ্ধ: সমিচিন', breakdown: 'শুদ্ধ: সমীচীন (উভয়টি দীর্ঘ-ঈ)' },
          { target: 'অশুদ্ধ: শান্তনা', breakdown: 'শুদ্ধ: সান্ত্বনা' },
          { target: 'অশুদ্ধ: দরীদ্রতা', breakdown: 'শুদ্ধ: দারিদ্র্য বা দরিদ্রতা' },
          { target: 'অশুদ্ধ: মুমুর্ষু', breakdown: 'শুদ্ধ: মুমূর্তু (হ্রস্ব-উ, দীর্ঘ-ঊ, হ্রস্ব-উ)' },
          { target: 'অশুদ্ধ: আাকাংখা', breakdown: 'শুদ্ধ: আকাঙ্ক্ষা (ঙ-ক্ষ)' }
        ]
      }
    ]
  },
  {
    id: 'bg-bagdhara',
    name: '৪. বাগধারা ও প্রবাদ-প্রবচনের অর্থ ও বাক্য প্রয়োগ',
    weight: '২ নম্বর',
    description: 'ব্যাংক লিখিত পরীক্ষায় বাগধারার অর্থ লিখে বাক্য গঠন করতে বলা হয়।',
    rules: [
      {
        ruleTitle: 'উচ্চ-ফ্রিকোয়েন্সি ব্যাংক বাগধারা সংকলন',
        explanation: 'অর্থ ও বাক্যে সঠিক প্রয়োগ।',
        examples: [
          { target: 'আকাশ কুসুম (অসম্ভব কল্পনা)', breakdown: 'আকাশ কুসুম ভেবে সময় নষ্ট করা বুদ্ধিমানের কাজ নয়।' },
          { target: 'আটকপালে (হতভাগ্য)', breakdown: 'ছেলেটার চাকরি হলো না, সত্যিই সে এক আটকপালে।' },
          { target: 'বিড়াল তপস্বী (ভণ্ড সাধু)', breakdown: 'সমাজ রূপী বিড়াল তপস্বীদের থেকে সাবধানে থাকা উচিত।' },
          { target: 'আকাশের চাঁদ (দুর্লভ বস্তু)', breakdown: 'বাংলাদেশ ব্যাংকের এডির চাকরি যেন তার কাছে আকাশের চাঁদ।' },
          { target: 'কূল কাঠের আগুন (তীব্র যন্ত্রণা)', breakdown: 'খেলাপি ঋণের চাপে ব্যাংকটির অবস্থা কূল কাঠের আগুনের মতো।' }
        ]
      }
    ]
  }
];

export const ENGLISH_GRAMMAR_RULES: EnglishGrammarRule[] = [
  {
    id: 'eg1',
    topic: 'Subject-Verb Agreement',
    ruleTitle: 'Neither...Nor and Either...Or Proximity Rule',
    explanation: 'When subjects are connected by neither...nor or either...or, the verb agrees with the subject closest to it.',
    incorrectExample: 'Neither the manager nor the directors is attending the conference.',
    correctExample: 'Neither the manager nor the directors ARE attending the conference.',
    examTip: 'Look at the noun immediately preceding the verb.'
  },
  {
    id: 'eg2',
    topic: 'Right Forms of Verbs',
    ruleTitle: 'No Sooner Had... Than & Scarcely Had... When',
    explanation: 'Clauses introduced by "No sooner had" require past participle verb in the first clause, inverted subject-verb structure, followed by "than" + past simple.',
    incorrectExample: 'No sooner had I reached the station when the train left.',
    correctExample: 'No sooner had I reached the station THAN the train left.',
    examTip: 'Never use "when" or "then" after "No sooner had". Always use "than".'
  },
  {
    id: 'eg3',
    topic: 'Transformation of Sentences',
    ruleTitle: 'Too... To into So... That... Cannot',
    explanation: 'Simple sentences with "too... to" transform into complex sentences with "so... that + subject + cannot/could not + verb".',
    incorrectExample: 'He is too weak to walk -> He is so weak that he can walk.',
    correctExample: 'He is so weak that he CANNOT walk.',
    examTip: 'Check present vs past tense: "is too weak" -> "cannot walk"; "was too weak" -> "could not walk".'
  },
  {
    id: 'eg4',
    topic: 'Group Verbs / Phrasal Verbs',
    ruleTitle: 'High-Yield Bank Phrasal Verbs',
    explanation: 'Commonly tested phrasal verbs in Bank written grammar sections.',
    incorrectExample: 'The strike was called offed yesterday.',
    correctExample: 'The strike was CALLED OFF yesterday (cancelled).',
    examTip: 'Bear out = confirm; Call off = cancel; Carry out = execute; Put up with = tolerate; Look into = investigate.'
  },
  {
    id: 'eg5',
    topic: 'Clauses & Phrases',
    ruleTitle: 'Identifying Noun Clause vs Adjective Clause',
    explanation: 'A clause that replaces a noun or object is a Noun Clause (can be replaced by "it"). A clause modifying a preceding noun is an Adjective Clause.',
    incorrectExample: 'That he is honest is known to all (Adjective Clause).',
    correctExample: 'That he is honest is a NOUN CLAUSE (functions as subject of "is known").',
    examTip: 'Replace the clause with "it". If the sentence still makes sense, it is a Noun Clause.'
  }
];
