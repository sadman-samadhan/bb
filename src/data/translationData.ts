export interface TranslationPassage {
  id: string;
  title: string;
  sourceText: string;
  targetTranslation: string;
  vocabularyList: { word: string; meaning: string }[];
  sentenceBreakdown: { sentenceBng: string; sentenceEng: string; tip: string }[];
}

export const TRANSLATION_PASSAGES: TranslationPassage[] = [
  {
    id: 't1',
    title: 'Monetary Policy & Inflation (মূল্যস্ফীতি ও মুদ্রানীতি)',
    sourceText: 'মূল্যস্ফীতি নিয়ন্ত্রণ এবং সামষ্টিক অর্থনৈতিক স্থিতিশীলতা বজায় রাখা বাংলাদেশ ব্যাংকের প্রধান লক্ষ্য। বিশ্ববাজারে জ্বালানি ও খাদ্যপণ্যের মূল্য বৃদ্ধির ফলে আমদানিজনিত মূল্যস্ফীতি বৃদ্ধি পেয়েছিল। এই পরিস্থিতি সামাল দিতে কেন্দ্রীয় ব্যাংক কঠোর সংকোচনমূলক মুদ্রানীতি গ্রহণ করেছে এবং নীতি সুদহার বৃদ্ধি করেছে। ব্যাংক খাতের তারল্য সংকট নিরসনে ব্যাংকগুলোকে নির্দেশিকা দেওয়া হয়েছে।',
    targetTranslation: 'Controlling inflation and maintaining macroeconomic stability are the primary objectives of Bangladesh Bank. Due to rising energy and food prices in the global market, imported inflation experienced a sharp increase. To tackle this situation, the central bank adopted a strict contractionary monetary policy and hiked the policy interest rate. Guidelines have also been issued to commercial banks to resolve the liquidity crunch in the banking sector.',
    vocabularyList: [
      { word: 'সামষ্টিক অর্থনীতি', meaning: 'Macroeconomics' },
      { word: 'সংকোচনমূলক মুদ্রানীতি', meaning: 'Contractionary Monetary Policy' },
      { word: 'নীতি সুদহার', meaning: 'Policy Interest Rate (Repo Rate)' },
      { word: 'তারল্য সংকট', meaning: 'Liquidity Crunch / Deficit' },
      { word: 'আমদানিজনিত মূল্যস্ফীতি', meaning: 'Imported Inflation' }
    ],
    sentenceBreakdown: [
      {
        sentenceBng: 'মূল্যস্ফীতি নিয়ন্ত্রণ এবং সামষ্টিক অর্থনৈতিক স্থিতিশীলতা বজায় রাখা বাংলাদেশ ব্যাংকের প্রধান লক্ষ্য।',
        sentenceEng: 'Controlling inflation and maintaining macroeconomic stability are the primary objectives of Bangladesh Bank.',
        tip: 'Use gerunds ("Controlling", "maintaining") as subject complement.'
      },
      {
        sentenceBng: 'এই পরিস্থিতি সামাল দিতে কেন্দ্রীয় ব্যাংক কঠোর সংকোচনমূলক মুদ্রানীতি গ্রহণ করেছে এবং নীতি সুদহার বৃদ্ধি করেছে।',
        sentenceEng: 'To tackle this situation, the central bank adopted a strict contractionary monetary policy and hiked the policy interest rate.',
        tip: 'Translate "সামাল দিতে" as "To tackle / To manage / To mitigate".'
      }
    ]
  },
  {
    id: 't2',
    title: 'Bank Mergers & Non-Performing Loans (ব্যাংক একত্রীকরণ ও খেলাপি ঋণ)',
    sourceText: 'খেলাপি ঋণের পরিমাণ অস্বাভাবিক বৃদ্ধি পাওয়ায় ব্যাংক খাতের ভিত্তি দুর্বল হয়ে পড়েছে। দুর্বল ব্যাংকগুলোকে শক্তিশালী ব্যাংকের সাথে একত্রীকরণের উদ্যোগ নেওয়া হয়েছে। এই প্রক্রিয়ায় আমানতকারীদের স্বার্থ সুরক্ষা করা এবং অকার্যকর ঋণ পুনরুদ্ধারকে অগ্রাধিকার দেওয়া হচ্ছে। খেলাপিদের বিরুদ্ধে কঠোর আইনি ব্যবস্থা না নিলে কোনো সংস্কারই স্থায়ী হবে না।',
    targetTranslation: 'The foundation of the banking sector has weakened due to an abnormal rise in non-performing loans. Initiatives have been undertaken to merge weak banks with stronger ones. In this process, safeguarding depositors’ interests and recovering distressed loans are being given priority. Unless strict legal action is enforced against defaulters, no reform will be sustainable.',
    vocabularyList: [
      { word: 'অস্বাভাবিক বৃদ্ধি', meaning: 'Abnormal rise / Unprecedented surge' },
      { word: 'একত্রীকরণ', meaning: 'Merger / Consolidation' },
      { word: 'আমানতকারী', meaning: 'Depositor' },
      { word: 'স্বার্থ সুরক্ষা', meaning: 'Safeguarding interests' },
      { word: 'অকার্যকর ঋণ', meaning: 'Distressed / Non-performing loans' },
      { word: 'স্থায়ী সংস্কার', meaning: 'Sustainable reform' }
    ],
    sentenceBreakdown: [
      {
        sentenceBng: 'দুর্বল ব্যাংকগুলোকে শক্তিশালী ব্যাংকের সাথে একত্রীকরণের উদ্যোগ নেওয়া হয়েছে।',
        sentenceEng: 'Initiatives have been undertaken to merge weak banks with stronger ones.',
        tip: 'Use passive voice "have been undertaken" for official government actions.'
      }
    ]
  },
  {
    id: 't3',
    title: 'Forex Reserves & Remittance Inflows (বৈদেশিক মুদ্রার রিজার্ভ ও রেমিট্যান্স)',
    sourceText: 'প্রবাসীদের প্রেরিত রেমিট্যান্স দেশের বৈদেশিক মুদ্রার রিজার্ভ পুনরুদ্ধারে গুরুত্বপূর্ণ ভূমিকা পালন করছে। বৈধ ব্যাংকিং চ্যানেলে রেমিট্যান্স প্রেরণে সরকার ও কেন্দ্রীয় ব্যাংক প্রণোদনা প্রদান বৃদ্ধি করেছে। রিজার্ভ বৃদ্ধি পেলে আন্তর্জাতিক বাণিজ্য পরিচালনায় দেশের মর্যাদা ও ঋণমান বৃদ্ধি পায়।',
    targetTranslation: 'Remittances sent by expatriates are playing a vital role in restoring the country\'s foreign exchange reserves. The government and the central bank have enhanced incentives for sending remittances through formal banking channels. An increase in foreign exchange reserves elevates the nation\'s prestige and credit rating in conducting international trade.',
    vocabularyList: [
      { word: 'প্রবাসীদের প্রেরিত রেমিট্যান্স', meaning: 'Remittances sent by expatriates' },
      { word: 'বৈধ ব্যাংকিং চ্যানেল', meaning: 'Formal banking channels' },
      { word: 'আন্তর্জাতিক বাণিজ্য', meaning: 'International trade' },
      { word: 'ঋণমান', meaning: 'Credit rating' }
    ],
    sentenceBreakdown: [
      {
        sentenceBng: 'রিজার্ভ বৃদ্ধি পেলে আন্তর্জাতিক বাণিজ্য পরিচালনায় দেশের মর্যাদা ও ঋণমান বৃদ্ধি পায়।',
        sentenceEng: 'An increase in foreign exchange reserves elevates the nation\'s prestige and credit rating in conducting international trade.',
        tip: 'Use "elevates" or "enhances" for "বৃদ্ধি পায়".'
      }
    ]
  }
];
