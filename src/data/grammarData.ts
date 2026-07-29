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
    id: 'bg-sondhi',
    name: '১. সন্ধি বিচ্ছেদ (৫০টি উচ্চ-ফ্রিকোয়েন্সি ব্যাংক ব্যাকরণ)',
    weight: '২ নম্বর',
    description: 'পরস্পর সন্নিহিত দুটি ধ্বনির মিলনকে সন্ধি বলে। স্বরসন্ধি, ব্যঞ্জনসন্ধি ও নিপাতনে সিদ্ধ সন্ধি বিচ্ছেদ।',
    rules: [
      {
        ruleTitle: '১.১ নিপাতনে সিদ্ধ সন্ধি (নিয়ম বহির্ভূত সন্ধি — পরীক্ষায় ১০০% আসে)',
        explanation: 'যে সন্ধিগুলো ব্যাকরণের সাধারণ নিয়ম মেনে হয় না, তাদের নিপাতনে সিদ্ধ সন্ধি বলে।',
        examples: [
          { target: 'কুলটা', breakdown: 'কুল + অটা (কুলটা)' },
          { target: 'গোস্পদ', breakdown: 'গো + পদ (গোস্পদ)' },
          { target: 'বনস্পতি', breakdown: 'বন + পতি (বনস্পতি)' },
          { target: 'পরস্পর', breakdown: 'পর + পর (পরস্পর)' },
          { target: 'একাদশ', breakdown: 'এক + দশ (একাদশ)' },
          { target: 'বৃহস্পতি', breakdown: 'বৃহৎ + পতি (বৃহস্পতি)' },
          { target: 'মার্তণ্ড', breakdown: 'মার্ত + অণ্ড (মার্তণ্ড)' },
          { target: 'শুভেচ্ছা / প্রৌঢ়', breakdown: 'প্র + ঊঢ় (প্রৌঢ়)' }
        ]
      },
      {
        ruleTitle: '১.২ স্বরসন্ধি ও ব্যঞ্জনসন্ধি (বারঙ্গার আগত ব্যাংক প্রশ্ন)',
        explanation: 'স্বরধ্বনির সাথে স্বরধ্বনি এবং স্বরধ্বনির সাথে ব্যঞ্জনধ্বনি বা ব্যঞ্জন-ব্যঞ্জনের মিলন।',
        examples: [
          { target: 'বিদ্যালয়', breakdown: 'বিদ্যা + আলয়' },
          { target: 'রবীন্দ্র', breakdown: 'রভি + ইন্দ্র' },
          { target: 'পরীক্ষা', breakdown: 'পরি + ঈক্ষা' },
          { target: 'মহৌষধ', breakdown: 'মহা + ঔষধ' },
          { target: 'পাবক', breakdown: 'পৌ + অক' },
          { target: 'নায়ক', breakdown: 'নৈ + অক' },
          { target: 'গাভী / গবাদি', breakdown: 'গো + আদি' },
          { target: 'উচ্ছ্বাস', breakdown: 'উৎ + শ্বাস' },
          { target: 'উজ্জ্বল', breakdown: 'উৎ + জ্বল' },
          { target: 'সংবাদ', breakdown: 'সং + বাদ (সম্ + বাদ)' },
          { target: 'সঞ্চয়', breakdown: 'সম্ + চয়' },
          { target: 'সংস্কৃতি', breakdown: 'সম্ + কৃতি' },
          { target: 'দিগন্ত', breakdown: 'দিক্ + অন্ত' },
          { target: 'জগদীশ', breakdown: 'জগৎ + ঈশ' },
          { target: 'তদ্ধিত', breakdown: 'তৎ + হিত' },
          { target: 'পদ্ধতি', breakdown: 'পৎ + হতি' },
          { target: 'কৃষ্টি', breakdown: 'কৃষ্ + তি' },
          { target: 'বৃষ্টি', breakdown: 'বৃষ্ + তি' }
        ]
      }
    ]
  },
  {
    id: 'bg-bakya-suddhi',
    name: '২. বাক্য শুদ্ধিকরণ (৩০টি বাক্য অশুদ্ধির ব্যাকরণগত ব্যাখ্যা)',
    weight: '২ নম্বর',
    description: 'বাক্যে পদের অপপ্রয়োগ, গুরুচণ্ডালী দোষ, বহুবচনের দ্বিত্ব ও বাহুল্য দোষ সংশোধন।',
    rules: [
      {
        ruleTitle: '২.১ বহুবচনের দ্বিত্ব ও বাহুল্য দোষজনিত অশুদ্ধি',
        explanation: 'একই বাক্যে দুটি বহুবোধক শব্দ বা প্রত্যয় ব্যবহার করা ব্যাকরণগত ভুল।',
        examples: [
          { target: 'অশুদ্ধ: সকল ছাত্রগণ উপস্থিত আছে।', breakdown: 'শুদ্ধ: সকল ছাত্র উপস্থিত আছে। (অথবা: ছাত্রগণ উপস্থিত আছে)' },
          { target: 'অশুদ্ধ: সব মানুষেরাই মরণশীল।', breakdown: 'শুদ্ধ: সব মানুষ মরণশীল। (অথবা: মানুষেরা মরণশীল)' },
          { target: 'অশুদ্ধ: কেবল মাত্র তুমিই যাবে।', breakdown: 'শুদ্ধ: কেবল তুমিই যাবে। (অথবা: মাত্র তুমিই যাবে)' },
          { target: 'অশুদ্ধ: এখানে বিনামূল্যে চিকিৎসালয় খোলা হয়েছে।', breakdown: 'শুদ্ধ: এখানে বিনামূল্যে চিকিৎসা দেওয়া হয়।' }
        ]
      },
      {
        ruleTitle: '২.২ বিশেষণ-বিশেষ্যের অপপ্রয়োগ ও লিঙ্গজনিত অশুদ্ধি',
        explanation: 'বিশেষ্যের লিঙ্গ ও বিশেষণের মাত্রা অনুযায়ী সঠিক শব্দ নির্বাচন।',
        examples: [
          { target: 'অশুদ্ধ: সে অত্যন্ত বুদ্ধিমান নারী।', breakdown: 'শুদ্ধ: সে অত্যন্ত বুদ্ধিমতী নারী। (নারী লিঙ্গে বুদ্ধিমতী)' },
          { target: 'অশুদ্ধ: সুজন ব্যক্তিরা সৎ হন।', breakdown: 'শুদ্ধ: সুজনেরা সৎ হন। (অথবা: সৎ ব্যক্তিরা সুজন)' },
          { target: 'অশুদ্ধ: বিদ্বান মহিলাকে সবাই শ্রদ্ধা করে।', breakdown: 'শুদ্ধ: বিদুষী মহিলাকে সবাই শ্রদ্ধা করে।' },
          { target: 'অশুদ্ধ: তাহার সৌহার্দ্যতায় আমি মুগ্ধ।', breakdown: 'শুদ্ধ: তাহার সৌহার্দ্যে আমি মুগ্ধ। (সৌহার্দ্য নিজে বিশেষ্য)' },
          { target: 'অশুদ্ধ: আকণ্ঠ পর্যন্ত ভোজন করা অনুচিত।', breakdown: 'শুদ্ধ: আকণ্ঠ ভোজন করা অনুচিত। (আকণ্ঠ অর্থই কণ্ঠ পর্যন্ত)' }
        ]
      }
    ]
  },
  {
    id: 'bg-ek-kothay',
    name: '৩. এক কথায় প্রকাশ (৫০টি অতি গুরুত্বপূর্ণ ব্যাংক ব্যাকরণ)',
    weight: '২ নম্বর',
    description: 'বাক্য বা বাক্যাংশকে এক শব্দে প্রকাশ করার প্রক্রিয়া।',
    rules: [
      {
        ruleTitle: 'উচ্চ-ফ্রিকোয়েন্সি এক কথায় প্রকাশ সংকলন',
        explanation: 'ব্যাংক ও বিসিএস লিখিত পরীক্ষায় বারবার আগত সংক্ষেপণ।',
        examples: [
          { target: 'যা পূর্বে দেখা যায়নি', breakdown: 'অপূর্ব' },
          { target: 'যা পূর্বে শোনেনি', breakdown: 'অশ্রুতপূর্ব' },
          { target: 'যা পূর্বে ঘটেনি', breakdown: 'অভূতপূর্ব' },
          { target: 'অক্ষির সমীপে', breakdown: 'সমক্ষ' },
          { target: 'অক্ষির অগোচরে', breakdown: 'পরোক্ষ' },
          { target: 'অনুসন্ধান করার ইচ্ছা', breakdown: 'অনুসন্ধিৎসা' },
          { target: 'জানার ইচ্ছা', breakdown: 'জিজ্ঞাসা' },
          { target: 'জয়ের ইচ্ছা', breakdown: 'জিগীষা' },
          { target: 'বাঁচবার ইচ্ছা', breakdown: 'জিজীবিষা' },
          { target: 'মুক্তি পাওয়ার ইচ্ছা', breakdown: 'মুমুক্ষা' },
          { target: 'মরে যাওয়ার ইচ্ছা', breakdown: 'মুমূর্ষা' },
          { target: 'পান করার ইচ্ছা', breakdown: 'পিপাসা' },
          { target: 'উপকারের অপকার করে যে', breakdown: 'কৃতঘ্ন' },
          { target: 'উপকারের উপকার স্বীকার করে যে', breakdown: 'কৃতজ্ঞ' },
          { target: 'যে গাছে ফল ধরে কিন্তু ফুল ধরে না', breakdown: 'বনস্পতি' },
          { target: 'যে নারী জীবনে প্রথম সন্তান প্রসব করেছে', breakdown: 'কাকবন্ধ্যা' },
          { target: 'যে নারীর সন্তান বাঁচে না', breakdown: 'মৃতবৎসা' },
          { target: 'যে নারীর কোনো সন্তান হয় নাই', breakdown: 'বন্ধ্যা' },
          { target: 'নদী মাতা যার', breakdown: 'নদীমাতৃক' },
          { target: 'সূর্যের আলো যেখানে পৌঁছায় না', breakdown: 'অসূর্যম্পশ্যা' }
        ]
      }
    ]
  },
  {
    id: 'bg-somoccharito',
    name: '৪. প্রায় সমোচ্চারিত ভিন্নার্থক শব্দ (৩০ জোড়া)',
    weight: '২ নম্বর',
    description: 'উচ্চারণ প্রায় এক কিন্তু বানান ও অর্থ ভিন্ন এমন শব্দজোড়।',
    rules: [
      {
        ruleTitle: 'ব্যাংক পরীক্ষার কনফিউজিং শব্দজোড় ও অর্থভেদ',
        explanation: 'উচ্চারণ সাদৃশ্য সত্ত্বেও বানানের সূক্ষ্ম পার্থক্যে অর্থ পরিবর্তন।',
        examples: [
          { target: 'অন্ন (ভাত) বনাম অন্য (অপর)', breakdown: 'অন্ন = খাবার/ভাত; অন্য = দ্বিতীয় কোনো ব্যক্তি' },
          { target: 'অনিল (বাতাস) বনাম অনল (আগুন)', breakdown: 'অনিল = বায়ু/বাতাস; অনল = অগ্নি/আগুন' },
          { target: 'অশ্ব (ঘোড়া) বনাম অশ্ম (পাথর)', breakdown: 'অশ্ব = ঘোটক/ঘোড়া; অশ্ম = প্রস্তর/পাথর' },
          { target: 'কূল (নদীর তীর/বংশ) বনাম কুল (ফল/সমস্ত)', breakdown: 'কূল = তীর বা বংশ; কুল = ফল বিশেষ বা সকল' },
          { target: 'নীড় (পাখির বাসা) বনাম নীর (জল/পানি)', breakdown: 'নীড় = পাখির আলয়; নীর = জল' },
          { target: 'স্বর্গ (দেবলোক) বনাম সর্গ (গ্রন্থের অধ্যায়)', breakdown: 'স্বর্গ = বেহেশত/দেবালয়; সর্গ = অধ্যায়/খণ্ড' },
          { target: 'কৃতি (কাজ/সফলতা) বনাম কৃতী (সফল ব্যক্তি)', breakdown: 'কৃতি = কর্ম/রচনা; কৃতী = সফল/যোগ্য ব্যক্তি' },
          { target: 'প্রাসাদ (অট্টালিকা) বনাম প্রসাদ (দেবতার ভোগ/অনুগ্রহ)', breakdown: 'প্রাসাদ = বড় রাজবাড়ি; প্রসাদ = কৃপা বা নৈবেদ্য' },
          { target: 'সুত (পুত্র) বনাম সূত (সারথি/সুতা)', breakdown: 'সুত = ছেলে; সূত = রথ চালক' }
        ]
      }
    ]
  },
  {
    id: 'bg-karok',
    name: '৫. কারক ও বিভক্তি (৬টি কারক নির্ণয়ের মাস্টার গাইড)',
    weight: '২ নম্বর',
    description: 'ক্রিয়াপদের সাথে নামপদের সরাসরি সম্পর্ককে কারক বলে। কারক ৬ প্রকার।',
    rules: [
      {
        ruleTitle: '৫.১ কর্ত কারক ও কর্ম কারক',
        explanation: 'ক্রিয়া সম্পাদনকারী কর্তা এবং যাকে আশ্রয় করে ক্রিয়া সম্পন্ন হয়।',
        examples: [
          { target: 'পাগলে কিনা বলে, ছাগলে কিনা খায়', breakdown: 'পাগল + এ = ৯মা বিভক্তি (কর্তৃ)' },
          { target: 'ডাক্তার ডাকো', breakdown: 'ডাক্তার = শূন্য বিভক্তি (কর্ম)' },
          { target: 'ধোপাকে কাপড় দাও', breakdown: 'ধোপা + কে = ২য়া বিভক্তি (কর্ম)' }
        ]
      },
      {
        ruleTitle: '৫.২ করণ, অপাদান ও অধিকরণ কারক',
        explanation: 'ক্রিয়ার মাধ্যম, উৎপত্তিস্থল/ভয় এবং স্থান/সময়।',
        examples: [
          { target: 'কলমে লেখা হয়', breakdown: 'কলম + এ = করণকারকে ৭মী' },
          { target: 'গাছ থেকে পাতা পড়ে', breakdown: 'গাছ থেকে = অপাদানে ৫মী' },
          { target: 'পুকুরে মাছ আছে', breakdown: 'পুকুর + এ = অধিকরণে ৭মী' }
        ]
      }
    ]
  },
  {
    id: 'bg-somas',
    name: '৬. সমাস (ব্যাসবাক্য সহ ৬টি সমাস)',
    weight: '২ নম্বর',
    description: 'পরস্পর অর্থসঙ্গতিবিশিষ্ট একাধিক পদকে একপদে পরিণত করা।',
    rules: [
      {
        ruleTitle: '৬.১ দ্বন্দ্ব, কর্মধারয়, তৎপুরুষ ও বহুব্রীহি',
        explanation: 'ব্যাসবাক্য সহ সমাসবদ্ধ পদ চেনার সহজ নিয়ম।',
        examples: [
          { target: 'মা-বাবা', breakdown: 'মা ও বাবা (দ্বন্দ্ব সমাস)' },
          { target: 'তুষারশুভ্র', breakdown: 'তুষারের ন্যায় শুভ্র (উপমান কর্মধারয়)' },
          { target: 'মনমাঝি', breakdown: 'মন রূপ মাঝি (রূপক কর্মধারয়)' },
          { target: 'পীতাম্বর', breakdown: 'পীত অম্বার যার = শ্রীকৃষ্ণ (বহুব্রীহি)' }
        ]
      }
    ]
  },
  {
    id: 'bg-bagdhara',
    name: '৭. বাগধারা ও প্রবাদ-প্রবচন (৫০টি বাক্যে প্রয়োগ সহ)',
    weight: '২ নম্বর',
    description: 'অর্থ ও বাক্যে প্রয়োগ সহ ব্যাংক লিখিত ব্যাকরণ।',
    rules: [
      {
        ruleTitle: 'ব্যাংক পরীক্ষার উচ্চ-ফ্রিকোয়েন্সি বাগধারা',
        explanation: 'অর্থ ও স্পষ্ট বাক্য প্রয়োগ।',
        examples: [
          { target: 'আকাশ কুসুম (অসম্ভব কল্পনা)', breakdown: 'আকাশ কুসুম ভেবে সময় নষ্ট করা বুদ্ধিমানের কাজ নয়।' },
          { target: 'আটকপালে (হতভাগ্য)', breakdown: 'ছেলেটার চাকরি হলো না, সত্যিই সে এক আটকপালে।' },
          { target: 'বিড়াল তপস্বী (ভণ্ড সাধু)', breakdown: 'সমাজ রূপী বিড়াল তপস্বীদের থেকে সাবধানে থাকা উচিত।' },
          { target: 'আকাশের চাঁদ (দুর্লভ বস্তু)', breakdown: 'বাংলাদেশ ব্যাংকের এডির চাকরি যেন তার কাছে আকাশের চাঁদ।' },
          { target: 'কূল কাঠের আগুন (তীব্র যন্ত্রণা)', breakdown: 'খেলাপি ঋণের চাপে ব্যাংকটির অবস্থা কূল কাঠের আগুনের মতো।' }
        ]
      }
    ]
  },
  {
    id: 'bg-banan-list',
    name: '৮. ভুল ও শুদ্ধ বানান (৫০টি কমন ভুল ও শুদ্ধ রূপ)',
    weight: '২ নম্বর',
    description: 'বাংলা একাডেমির প্রমিত বানান নিয়ম।',
    rules: [
      {
        ruleTitle: 'ব্যাংক লিখিত পরীক্ষার বানান শুদ্ধি সংকলন',
        explanation: 'অশুদ্ধ ও শুদ্ধ শব্দের রূপভেদ।',
        examples: [
          { target: 'অশুদ্ধ: শশুড়', breakdown: 'শুদ্ধ: শ্বশুর' },
          { target: 'অশুদ্ধ: সহযোগীতা', breakdown: 'শুদ্ধ: সহযোগিতা' },
          { target: 'অশুদ্ধ: প্রতিযোগীতা', breakdown: 'শুদ্ধ: প্রতিযোগিতা' },
          { target: 'অশুদ্ধ: মুহুর্ত', breakdown: 'শুদ্ধ: মুহূর্ত' },
          { target: 'অশুদ্ধ:ায়ত্বশাসন', breakdown: 'শুদ্ধ: স্বায়ত্তশাসন' },
          { target: 'অশুদ্ধ: সমিচিন', breakdown: 'শুদ্ধ: সমীচীন' },
          { target: 'অশুদ্ধ: শান্তনা', breakdown: 'শুদ্ধ: সান্ত্বনা' },
          { target: 'অশুদ্ধ: দরীদ্রতা', breakdown: 'শুদ্ধ: দারিদ্র্য বা দরিদ্রতা' },
          { target: 'অশুদ্ধ: মুমুর্ষু', breakdown: 'শুদ্ধ: মুমূর্তু' },
          { target: 'অশুদ্ধ: আাকাংখা', breakdown: 'শুদ্ধ: আকাঙ্ক্ষা' }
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
