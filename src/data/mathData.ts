export interface MathProblem {
  id: string;
  category: 'Profit & Loss' | 'Interest Rate' | 'Time & Work' | 'Speed & Distance' | 'Ratio & Proportion' | 'Algebra' | 'Geometry & Mensuration' | 'Averages & Numbers';
  title: string;
  source: string;
  question: string;
  givenData: string[];
  solutionSteps: {
    stepTitle: string;
    explanation: string;
    equation?: string;
  }[];
  finalAnswer: string;
  shortcutOrTip: string;
}

export const MATH_PROBLEMS: MathProblem[] = [
  {
    id: 'm1',
    category: 'Profit & Loss',
    title: 'Markup and Discount with Net Profit Percentage',
    source: 'BB AD Written (Past Exam Pattern)',
    question: 'A shopkeeper marks an article at a price such that after allowing a discount of 12.5% on the marked price, he still makes a profit of 20%. If the cost price of the article is Tk 1,400, find its marked price and the profit earned in Taka.',
    givenData: [
      'Cost Price (CP) = Tk 1,400',
      'Profit Percentage = 20%',
      'Discount Percentage = 12.5%'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Calculate Selling Price (SP)',
        explanation: 'Profit earned is 20% on Cost Price (CP).',
        equation: 'Selling Price (SP) = CP + (20% of CP) = 1400 + (0.20 × 1400) = 1400 + 280 = Tk 1,680'
      },
      {
        stepTitle: 'Step 2: Relate Selling Price to Marked Price (MP)',
        explanation: 'A discount of 12.5% is allowed on Marked Price (MP), so SP is 87.5% of MP.',
        equation: 'SP = MP × (1 - 0.125) = 0.875 × MP'
      },
      {
        stepTitle: 'Step 3: Solve for Marked Price (MP)',
        explanation: 'Equate the calculated SP to the equation involving MP.',
        equation: '0.875 × MP = 1680  =>  MP = 1680 / 0.875 = 1680 / (7/8) = (1680 × 8) / 7 = 240 × 8 = Tk 1,920'
      },
      {
        stepTitle: 'Step 4: Calculate Net Profit in Taka',
        explanation: 'Profit = SP - CP.',
        equation: 'Profit = 1680 - 1400 = Tk 280'
      }
    ],
    finalAnswer: 'Marked Price = Tk 1,920 and Profit Earned = Tk 280.',
    shortcutOrTip: 'Remember formula: MP / CP = (100 + Profit%) / (100 - Discount%). Here: MP / 1400 = (120 / 87.5) => MP = 1920.'
  },
  {
    id: 'm2',
    category: 'Interest Rate',
    title: 'Difference between Compound and Simple Interest',
    source: 'Combined Banks Officer Written',
    question: 'The difference between the compound interest (compounded annually) and simple interest on a certain sum of money for 2 years at 8% per annum is Tk 64. Find the principal sum of money.',
    givenData: [
      'Time period (n) = 2 years',
      'Rate of interest (r) = 8% per annum',
      'Difference (CI - SI) = Tk 64'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Express Simple Interest (SI) in terms of Principal (P)',
        explanation: 'Simple interest formula: SI = (P × r × n) / 100.',
        equation: 'SI = (P × 8 × 2) / 100 = 0.16 P'
      },
      {
        stepTitle: 'Step 2: Express Compound Interest (CI) in terms of Principal (P)',
        explanation: 'Compound Amount A = P(1 + r/100)^n. CI = A - P.',
        equation: 'A = P(1 + 0.08)^2 = 1.1664 P  =>  CI = 1.1664 P - P = 0.1664 P'
      },
      {
        stepTitle: 'Step 3: Set up equation for (CI - SI)',
        explanation: 'Difference given is Tk 64.',
        equation: 'CI - SI = 0.1664 P - 0.16 P = 0.0064 P = 64'
      },
      {
        stepTitle: 'Step 4: Calculate Principal (P)',
        explanation: 'P = 64 / 0.0064.',
        equation: 'P = 64 / (64 / 10000) = Tk 10,000'
      }
    ],
    finalAnswer: 'The principal sum of money is Tk 10,000.',
    shortcutOrTip: 'For 2 years: Difference = P × (r/100)^2. Here: 64 = P × (8/100)^2 => P = 10,000.'
  },
  {
    id: 'm3',
    category: 'Time & Work',
    title: 'Combined Work Efficiency and Leftover Days',
    source: 'BB AD Written Exam',
    question: 'A can complete a piece of work in 15 days, and B can complete the same work in 20 days. They started working together, but after 4 days A left the job. In how many more days will B complete the remaining work?',
    givenData: [
      'A alone takes 15 days',
      'B alone takes 20 days',
      'A and B worked together for 4 days',
      'A leaves after 4 days'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Find 1 day work of A and B',
        explanation: 'A rate = 1/15 per day, B rate = 1/20 per day.',
        equation: 'As 1 day work = 1/15, Bs 1 day work = 1/20'
      },
      {
        stepTitle: 'Step 2: Calculate combined work done in 4 days',
        explanation: 'Work done together per day = (1/15 + 1/20) = 7/60.',
        equation: 'Work done in 4 days = 4 × (7/60) = 28/60 = 7/15 of total work'
      },
      {
        stepTitle: 'Step 3: Calculate remaining work',
        explanation: 'Total work = 1.',
        equation: 'Remaining work = 1 - 7/15 = 8/15 of total work'
      },
      {
        stepTitle: 'Step 4: Time required by B alone to finish remaining work',
        explanation: 'Time = Remaining work / B rate.',
        equation: 'Time = (8/15) / (1/20) = (8/15) × 20 = 32 / 3 = 10 (2/3) days'
      }
    ],
    finalAnswer: 'B will take 10 (2/3) days (or 10 days 16 hours) to complete the remaining work.',
    shortcutOrTip: 'Assume total work = LCM(15, 20) = 60 units. A efficiency = 4 u/d, B = 3 u/d. 4 days work = 4 × 7 = 28 u. Remaining = 32 u. B time = 32/3 = 10 2/3 days.'
  },
  {
    id: 'm4',
    category: 'Speed & Distance',
    title: 'Relative Speed of Two Trains in Opposite Directions',
    source: 'BB Senior Officer Written',
    question: 'Two trains of lengths 180 meters and 220 meters are running on parallel tracks in opposite directions at speeds of 54 km/h and 72 km/h respectively. How long will it take for them to completely cross each other?',
    givenData: [
      'Length of Train 1 (L1) = 180 m',
      'Length of Train 2 (L2) = 220 m',
      'Speed of Train 1 (S1) = 54 km/h',
      'Speed of Train 2 (S2) = 72 km/h'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Calculate total distance to be covered',
        explanation: 'Total Distance = sum of both train lengths.',
        equation: 'Total Distance D = L1 + L2 = 180 + 220 = 400 meters'
      },
      {
        stepTitle: 'Step 2: Calculate relative speed in m/s',
        explanation: 'Opposite direction => relative speed = S1 + S2. Convert km/h to m/s multiplying by (5/18).',
        equation: 'Relative Speed S = 54 + 72 = 126 km/h = 126 × (5/18) = 35 m/s'
      },
      {
        stepTitle: 'Step 3: Calculate time taken to cross',
        explanation: 'Time = Distance / Relative Speed.',
        equation: 'Time T = D / S = 400 / 35 = 80 / 7 = 11 (3/7) seconds ≈ 11.43 seconds'
      }
    ],
    finalAnswer: 'The trains will cross each other in 11 (3/7) seconds.',
    shortcutOrTip: 'Always convert speeds from km/h to m/s using (5/18).'
  },
  {
    id: 'm5',
    category: 'Algebra',
    title: 'System of Simultaneous Equations & Ratio',
    source: 'BB AD Written Math',
    question: 'If x + y = 12 and x - y = 4, find the value of (x^2 + y^2) and the ratio of x to y.',
    givenData: [
      'Equation (1): x + y = 12',
      'Equation (2): x - y = 4'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Solve for x and y',
        explanation: 'Add equation (1) and equation (2).',
        equation: '2x = 16  =>  x = 8. Substitute x=8: 8 + y = 12  =>  y = 4'
      },
      {
        stepTitle: 'Step 2: Calculate (x^2 + y^2)',
        explanation: 'Substitute values of x and y.',
        equation: 'x^2 + y^2 = 8^2 + 4^2 = 64 + 16 = 80'
      },
      {
        stepTitle: 'Step 3: Find ratio of x to y',
        explanation: 'Ratio x : y = 8 : 4 = 2 : 1.',
        equation: 'Ratio x : y = 2 : 1'
      }
    ],
    finalAnswer: 'x^2 + y^2 = 80 and the ratio x : y = 2 : 1.',
    shortcutOrTip: 'Formula alternative: 2(x^2 + y^2) = (x+y)^2 + (x-y)^2 = 144 + 16 = 160 => x^2 + y^2 = 80.'
  },
  {
    id: 'm6',
    category: 'Geometry & Mensuration',
    title: 'Rectangular Park Area and External Surrounding Pathway',
    source: 'Combined 11-Bank SO Written',
    question: 'A rectangular park is 60 meters long and 40 meters wide. A pathway of uniform width 2.5 meters is constructed around the outside of the park. Find the area of the pathway in square meters and the cost of paving it at Tk 150 per sq meter.',
    givenData: [
      'Length of park (l) = 60 m',
      'Width of park (w) = 40 m',
      'Pathway width (x) = 2.5 m',
      'Cost rate = Tk 150 per m^2'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Calculate inner area of the park',
        explanation: 'Inner Area = 60 × 40 = 2,400 m^2.',
        equation: 'Inner Area = 2,400 sq meters'
      },
      {
        stepTitle: 'Step 2: Calculate outer dimensions including external pathway',
        explanation: 'Outer Length = 60 + 2(2.5) = 65 m, Outer Width = 40 + 2(2.5) = 45 m.',
        equation: 'Outer Area = 65 × 45 = 2,925 sq meters'
      },
      {
        stepTitle: 'Step 3: Calculate Pathway Area & Paving Cost',
        explanation: 'Pathway Area = Outer Area - Inner Area = 2925 - 2400 = 525 m^2.',
        equation: 'Pathway Area = 525 sq m. Total Cost = 525 × 150 = Tk 78,750'
      }
    ],
    finalAnswer: 'Pathway area = 525 sq meters; Total cost = Tk 78,750.',
    shortcutOrTip: 'External pathway area formula = 2x(l + w + 2x) = 5(60 + 40 + 5) = 525 m^2.'
  },
  {
    id: 'm7',
    category: 'Profit & Loss',
    title: 'Equivalent Single Discount of Successive Discounts',
    source: 'Bank Officer Written',
    question: 'A trader offers two successive discounts of 20% and 10% on an item. If a customer pays Tk 1,440 for the item, what was the original marked price of the item before discounts?',
    givenData: [
      'First discount = 20%',
      'Second discount = 10%',
      'Final Selling Price (SP) = Tk 1,440'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Express Selling Price in terms of Marked Price (MP)',
        explanation: 'After 20% discount, price becomes 80% of MP. After subsequent 10% discount, price becomes 90% of that.',
        equation: 'SP = MP × (1 - 0.20) × (1 - 0.10) = MP × 0.80 × 0.90 = 0.72 MP'
      },
      {
        stepTitle: 'Step 2: Solve for Marked Price (MP)',
        explanation: 'Given SP = 1440. Equate 0.72 MP = 1440.',
        equation: 'MP = 1440 / 0.72 = 1440 / (72 / 100) = (1440 × 100) / 72 = 20 × 100 = Tk 2,000'
      }
    ],
    finalAnswer: 'The original marked price of the item was Tk 2,000.',
    shortcutOrTip: 'Single equivalent discount = d1 + d2 - (d1 × d2)/100 = 20 + 10 - 2 = 28%. So SP = 72% of MP = 1440 => MP = 2000.'
  },
  {
    id: 'm8',
    category: 'Time & Work',
    title: 'Pipes and Cisterns: Inflow and Leakage Outflow',
    source: 'BB AD Written Past Question',
    question: 'A tank can be filled by Pipe A in 12 hours and by Pipe B in 15 hours. A leak at the bottom can empty the full tank in 20 hours. If Pipe A, Pipe B, and the leak are all opened together, how long will it take to fill the tank completely?',
    givenData: [
      'Pipe A filling rate = 1/12 tank/hr',
      'Pipe B filling rate = 1/15 tank/hr',
      'Leak emptying rate = 1/20 tank/hr'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Calculate net work done in 1 hour',
        explanation: 'Inflow adds work while leak subtracts work.',
        equation: 'Net 1 hr work = 1/12 + 1/15 - 1/20'
      },
      {
        stepTitle: 'Step 2: Simplify fractional calculation',
        explanation: 'LCM of 12, 15, and 20 is 60.',
        equation: 'Net 1 hr work = (5 + 4 - 3) / 60 = 6 / 60 = 1 / 10 of total tank'
      },
      {
        stepTitle: 'Step 3: Calculate total time required',
        explanation: 'Time = 1 / (Net 1 hr rate) = 1 / (1/10) = 10 hours.',
        equation: 'Total Time = 10 hours'
      }
    ],
    finalAnswer: 'It will take 10 hours to fill the tank completely.',
    shortcutOrTip: 'Capacity method: Assume total capacity = LCM(12, 15, 20) = 60 liters. A = +5 L/h, B = +4 L/h, Leak = -3 L/h. Net flow = +6 L/h. Time = 60/6 = 10 hours.'
  },
  {
    id: 'm9',
    category: 'Speed & Distance',
    title: 'Boat and Stream: Upstream and Downstream Speed',
    source: 'BB Officer Written',
    question: 'A boatman can row a boat 30 km downstream in 3 hours, and 18 km upstream in 3 hours. Find the speed of the boat in still water and the speed of the river current in km/h.',
    givenData: [
      'Downstream distance = 30 km, time = 3 hours',
      'Upstream distance = 18 km, time = 3 hours'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Calculate Downstream Speed (D) and Upstream Speed (U)',
        explanation: 'Speed = Distance / Time.',
        equation: 'Downstream Speed D = 30 / 3 = 10 km/h. Upstream Speed U = 18 / 3 = 6 km/h'
      },
      {
        stepTitle: 'Step 2: Calculate Speed of Boat in Still Water (b)',
        explanation: 'Speed of boat in still water = (D + U) / 2.',
        equation: 'Boat Speed b = (10 + 6) / 2 = 16 / 2 = 8 km/h'
      },
      {
        stepTitle: 'Step 3: Calculate Speed of Current (c)',
        explanation: 'Speed of current = (D - U) / 2.',
        equation: 'Current Speed c = (10 - 6) / 2 = 4 / 2 = 2 km/h'
      }
    ],
    finalAnswer: 'Speed of boat in still water = 8 km/h and Speed of stream current = 2 km/h.',
    shortcutOrTip: 'Boat speed = (Downstream + Upstream)/2; Current speed = (Downstream - Upstream)/2.'
  },
  {
    id: 'm10',
    category: 'Ratio & Proportion',
    title: 'Partnership Investment and Unequal Time Distribution',
    source: 'Combined Banks Written',
    question: 'A started a business with a capital of Tk 50,000. After 4 months, B joined the business with a capital of Tk 60,000. At the end of one year, the total profit earned from the business was Tk 22,000. Find the profit share of A and B.',
    givenData: [
      'As capital = Tk 50,000 for 12 months',
      'Bs capital = Tk 60,000 for (12 - 4) = 8 months',
      'Total annual profit = Tk 22,000'
    ],
    solutionSteps: [
      {
        stepTitle: 'Step 1: Calculate effective capital-month product for A and B',
        explanation: 'Effective investment = Capital × Months invested.',
        equation: 'As investment product = 50,000 × 12 = 6,00,000. Bs investment product = 60,000 × 8 = 4,80,000'
      },
      {
        stepTitle: 'Step 2: Find ratio of profit sharing (A : B)',
        explanation: 'Ratio of profit = Ratio of effective investment products.',
        equation: 'Ratio A : B = 600,000 : 480,000 = 60 : 48 = 5 : 4'
      },
      {
        stepTitle: 'Step 3: Calculate profit share of A and B',
        explanation: 'Total ratio parts = 5 + 4 = 9 parts.',
        equation: 'As share = (5/9) × 22,000 = Tk 12,222.22; Bs share = (4/9) × 22,000 = Tk 9,777.78'
      }
    ],
    finalAnswer: 'As profit share = Tk 12,222.22 and Bs profit share = Tk 9,777.78.',
    shortcutOrTip: 'Profit ratio is always determined by (Capital A × Time A) : (Capital B × Time B).'
  }
];
