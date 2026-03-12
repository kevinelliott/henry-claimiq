// ClaimIQ Tax Credit Discovery Engine
// Real federal and state tax credits with statutory citations

export interface TaxCredit {
  id: string
  name: string
  type: 'federal' | 'state'
  state?: string
  category: 'hiring' | 'research' | 'equipment' | 'energy' | 'healthcare' | 'training' | 'accessibility' | 'investment' | 'payroll'
  description: string
  eligibility: string[]
  estimatedValue: string
  maxValue: number
  citation: string
  filingDeadline: string
  documentationRequired: string[]
  difficulty: 'easy' | 'moderate' | 'complex'
  commonlyMissed: boolean
  industries: string[] // empty = all industries
}

export interface CompanyProfile {
  industry: string
  state: string
  employees: number
  annualRevenue: number
  hasRAndD: boolean
  hiredVeterans: boolean
  hiredExFelons: boolean
  hiredLongTermUnemployed: boolean
  paidHealthInsurance: boolean
  madeCapitalPurchases: boolean
  capitalPurchaseAmount: number
  investedInEnergy: boolean
  hasDisabledAccess: boolean
  paidTraining: boolean
  isStartup: boolean
  yearsInBusiness: number
}

export interface CreditMatch {
  credit: TaxCredit
  estimatedAmount: number
  confidence: 'high' | 'medium' | 'low'
  reason: string
  actionItems: string[]
}

// ============ FEDERAL CREDITS ============

const FEDERAL_CREDITS: TaxCredit[] = [
  {
    id: 'wotc',
    name: 'Work Opportunity Tax Credit (WOTC)',
    type: 'federal',
    category: 'hiring',
    description: 'Credit for hiring individuals from targeted groups including veterans, ex-felons, long-term unemployed, SNAP recipients, and more.',
    eligibility: [
      'Hired individuals from one or more targeted groups',
      'Employees worked at least 120 hours in first year',
      'Filed IRS Form 8850 within 28 days of start date',
    ],
    estimatedValue: '$2,400–$9,600 per qualified employee',
    maxValue: 9600,
    citation: 'IRC § 51 (26 U.S.C. § 51)',
    filingDeadline: 'Form 8850 within 28 days of hire; claim on annual return',
    documentationRequired: [
      'IRS Form 8850 (Pre-Screening Notice)',
      'ETA Form 9061 or 9062 (Individual Characteristics Form)',
      'Proof of target group membership',
      'Payroll records showing hours worked and wages paid',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'rd-credit',
    name: 'Research & Development Tax Credit',
    type: 'federal',
    category: 'research',
    description: 'Credit for developing or improving products, processes, software, formulas, or techniques. Many routine activities qualify that businesses don\'t realize.',
    eligibility: [
      'Activities intended to develop new or improved business components',
      'Technological in nature (relies on engineering, physics, biology, computer science)',
      'Involves experimentation to eliminate uncertainty',
      'Not funded by grants or contracts',
    ],
    estimatedValue: '6.5–10% of qualified research expenses',
    maxValue: 500000,
    citation: 'IRC § 41 (26 U.S.C. § 41)',
    filingDeadline: 'Annual tax return (Form 6765); can amend 3 years back',
    documentationRequired: [
      'IRS Form 6765 (Credit for Increasing Research Activities)',
      'Project descriptions and technical narratives',
      'Time tracking records for employees on R&D activities',
      'Invoices for supplies and contract research',
      'Payroll records for R&D personnel',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'engineering', 'pharmaceutical', 'food_beverage', 'construction', 'agriculture'],
  },
  {
    id: 'section-179',
    name: 'Section 179 Deduction',
    type: 'federal',
    category: 'equipment',
    description: 'Immediately deduct the full purchase price of qualifying equipment and software purchased or financed during the tax year, instead of depreciating over years.',
    eligibility: [
      'Purchased or financed qualifying equipment/software in tax year',
      'Equipment used for business more than 50% of the time',
      'Total equipment purchases under $3,050,000 (2025 phase-out threshold)',
    ],
    estimatedValue: 'Up to $1,250,000 deduction (2025 limit)',
    maxValue: 1250000,
    citation: 'IRC § 179 (26 U.S.C. § 179)',
    filingDeadline: 'Annual tax return; equipment must be in service by Dec 31',
    documentationRequired: [
      'IRS Form 4562 (Depreciation and Amortization)',
      'Purchase invoices and receipts',
      'Proof of business use percentage',
      'Financing agreements if applicable',
    ],
    difficulty: 'easy',
    commonlyMissed: false,
    industries: [],
  },
  {
    id: 'disabled-access',
    name: 'Disabled Access Credit',
    type: 'federal',
    category: 'accessibility',
    description: 'Credit for small businesses that incur expenses to provide access to persons with disabilities. Covers architectural changes, equipment, and services.',
    eligibility: [
      'Business had $1M or less in revenue OR 30 or fewer employees in prior year',
      'Paid expenses to comply with ADA requirements',
      'Expenses were for removing barriers, providing interpreters, readers, or acquiring adaptive equipment',
    ],
    estimatedValue: '50% of expenditures between $250 and $10,250 (max $5,000)',
    maxValue: 5000,
    citation: 'IRC § 44 (26 U.S.C. § 44)',
    filingDeadline: 'Annual tax return (Form 8826)',
    documentationRequired: [
      'IRS Form 8826 (Disabled Access Credit)',
      'Invoices for accessibility improvements',
      'Prior year revenue or employee count verification',
    ],
    difficulty: 'easy',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'small-employer-health',
    name: 'Small Business Health Care Tax Credit',
    type: 'federal',
    category: 'healthcare',
    description: 'Credit for small employers who pay at least 50% of employee health insurance premiums. Worth up to 50% of premiums paid (35% for tax-exempt).',
    eligibility: [
      'Fewer than 25 full-time equivalent employees',
      'Average annual wages below $58,000 (2025, adjusted for inflation)',
      'Pay at least 50% of employee-only premium costs',
      'Purchased coverage through SHOP Marketplace',
    ],
    estimatedValue: 'Up to 50% of premiums paid for 2 consecutive years',
    maxValue: 50000,
    citation: 'IRC § 45R (26 U.S.C. § 45R)',
    filingDeadline: 'Annual tax return (Form 8941)',
    documentationRequired: [
      'IRS Form 8941 (Credit for Small Employer Health Insurance Premiums)',
      'SHOP Marketplace enrollment confirmation',
      'Premium payment records',
      'Employee count and wage documentation',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'employer-provided-childcare',
    name: 'Employer-Provided Child Care Credit',
    type: 'federal',
    category: 'investment',
    description: 'Credit for employers who provide child care facilities or contract with child care providers. 25% of facility costs + 10% of resource/referral costs.',
    eligibility: [
      'Acquired, constructed, or expanded a child care facility',
      'OR contracted with a licensed child care provider',
      'OR provided child care resource and referral services',
    ],
    estimatedValue: '25% of facility costs + 10% of referral costs (max $150,000)',
    maxValue: 150000,
    citation: 'IRC § 45F (26 U.S.C. § 45F)',
    filingDeadline: 'Annual tax return (Form 8882)',
    documentationRequired: [
      'IRS Form 8882 (Credit for Employer-Provided Childcare)',
      'Facility acquisition/construction costs',
      'Child care provider contracts',
      'Resource and referral service agreements',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'energy-efficient-commercial',
    name: 'Energy Efficient Commercial Building Deduction (179D)',
    type: 'federal',
    category: 'energy',
    description: 'Deduction for energy-efficient improvements to commercial buildings. Enhanced by Inflation Reduction Act — up to $5/sq ft for meeting efficiency targets.',
    eligibility: [
      'Own or lease a commercial building',
      'Installed energy-efficient improvements (lighting, HVAC, building envelope)',
      'Improvements reduce energy costs by 25%+ vs ASHRAE reference standard',
    ],
    estimatedValue: '$0.50–$5.00 per square foot',
    maxValue: 250000,
    citation: 'IRC § 179D (26 U.S.C. § 179D), enhanced by Inflation Reduction Act of 2022',
    filingDeadline: 'Annual tax return; certification required from qualified engineer',
    documentationRequired: [
      'Energy efficiency certification from qualified professional',
      'Building plans and improvement specifications',
      'Cost documentation for improvements',
      'ASHRAE compliance analysis',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'startup-costs',
    name: 'Startup Cost Deduction',
    type: 'federal',
    category: 'investment',
    description: 'Immediately deduct up to $5,000 in startup costs and $5,000 in organizational costs in the first year of business.',
    eligibility: [
      'Started a new business during the tax year',
      'Total startup costs under $50,000 (phase-out above)',
      'Costs incurred before business began operations',
    ],
    estimatedValue: 'Up to $5,000 startup + $5,000 organizational costs',
    maxValue: 10000,
    citation: 'IRC § 195 (26 U.S.C. § 195)',
    filingDeadline: 'First-year tax return',
    documentationRequired: [
      'Itemized list of startup expenditures',
      'Receipts and invoices for all startup costs',
      'Date business operations commenced',
    ],
    difficulty: 'easy',
    commonlyMissed: false,
    industries: [],
  },
  {
    id: 'retirement-plan-credit',
    name: 'Retirement Plan Startup Credit (SECURE 2.0)',
    type: 'federal',
    category: 'payroll',
    description: 'Credit for small employers starting a new retirement plan. SECURE 2.0 Act increased the credit significantly — 100% of admin costs for employers with ≤50 employees.',
    eligibility: [
      '100 or fewer employees earning $5,000+ in prior year',
      'Started a new qualified retirement plan (401k, SIMPLE IRA, SEP)',
      'Employees not substantially covered by another plan in prior 3 years',
    ],
    estimatedValue: 'Up to $5,000/year for 3 years + $1,000/employee employer contribution credit',
    maxValue: 15000,
    citation: 'IRC § 45E (26 U.S.C. § 45E), enhanced by SECURE 2.0 Act § 102',
    filingDeadline: 'Annual tax return (Form 8881); plan must be established by tax year end',
    documentationRequired: [
      'IRS Form 8881 (Credit for Small Employer Pension Plan Startup Costs)',
      'Plan establishment documents',
      'Administrative cost invoices',
      'Employee eligibility records',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
]

// ============ STATE CREDITS ============

const STATE_CREDITS: TaxCredit[] = [
  {
    id: 'ca-rd-credit',
    name: 'California Research Credit',
    type: 'state',
    state: 'CA',
    category: 'research',
    description: 'California\'s own R&D credit — 24% of excess qualified research expenses over base amount, or 15% of basic research payments.',
    eligibility: [
      'Conducted qualified research activities in California',
      'Same four-part test as federal R&D credit',
      'Research performed in California',
    ],
    estimatedValue: '15–24% of qualified California research expenses',
    maxValue: 250000,
    citation: 'Cal. Rev. & Tax Code § 23609',
    filingDeadline: 'California tax return; can carry forward indefinitely',
    documentationRequired: [
      'FTB Form 3523 (Research Credit)',
      'California-specific research expense allocation',
      'Employee time records for CA-based R&D activities',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'engineering', 'pharmaceutical'],
  },
  {
    id: 'ca-new-employment',
    name: 'California New Employment Credit (NEC)',
    type: 'state',
    state: 'CA',
    category: 'hiring',
    description: 'Credit for hiring full-time employees in designated geographic areas (former enterprise zones). $35,000 per qualified employee over 5 years.',
    eligibility: [
      'Hired new full-time employees in a designated census tract',
      'Employee paid wages at or above 150% of minimum wage',
      'Net increase in total employees',
    ],
    estimatedValue: 'Up to $35,000 per employee over 5 years',
    maxValue: 35000,
    citation: 'Cal. Rev. & Tax Code § 23626',
    filingDeadline: 'California tax return with pre-certification from GO-Biz',
    documentationRequired: [
      'GO-Biz tentative credit reservation',
      'FTB Form 3554',
      'Employee wage and census tract verification',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'ny-qeze',
    name: 'New York QEZE Tax Reduction Credit',
    type: 'state',
    state: 'NY',
    category: 'investment',
    description: 'Qualified Empire Zone Enterprise credit — significant tax reduction for businesses operating in designated Empire Zones.',
    eligibility: [
      'Business certified as QEZE by Empire State Development',
      'Operating within a designated Empire Zone',
      'Net employment increase within the zone',
    ],
    estimatedValue: 'Up to 100% reduction in certain state taxes',
    maxValue: 100000,
    citation: 'N.Y. Tax Law § 15',
    filingDeadline: 'New York state tax return',
    documentationRequired: [
      'Empire Zone certification',
      'Employment data within the zone',
      'NYS Form CT-604 or IT-604',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'ny-excelsior',
    name: 'New York Excelsior Jobs Program',
    type: 'state',
    state: 'NY',
    category: 'hiring',
    description: 'Refundable tax credits for job creation, capital investment, and R&D in targeted industries.',
    eligibility: [
      'Business in targeted industry (tech, biotech, manufacturing, financial services, etc.)',
      'Creating or retaining jobs in New York',
      'Accepted into the Excelsior program by Empire State Development',
    ],
    estimatedValue: 'Jobs credit: 6.85% of wages/year for 10 years + investment credit',
    maxValue: 200000,
    citation: 'N.Y. Econ. Dev. Law Art. 17',
    filingDeadline: 'Annual application to Empire State Development',
    documentationRequired: [
      'Excelsior program application and acceptance',
      'Annual job creation/retention reports',
      'Investment documentation',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'pharmaceutical', 'financial_services'],
  },
  {
    id: 'tx-franchise-rd',
    name: 'Texas R&D Sales Tax Exemption',
    type: 'state',
    state: 'TX',
    category: 'research',
    description: 'Exemption from Texas sales tax on equipment, chemicals, and gases used in R&D. Often missed because Texas has no income tax, so businesses don\'t think about state R&D incentives.',
    eligibility: [
      'Conduct qualified research in Texas',
      'Purchase tangible personal property used directly in R&D',
      'Property consumed or used in the R&D process',
    ],
    estimatedValue: '6.25–8.25% savings on qualifying R&D purchases',
    maxValue: 50000,
    citation: 'Tex. Tax Code § 151.3182',
    filingDeadline: 'Apply exemption certificate at time of purchase',
    documentationRequired: [
      'Texas Sales Tax Exemption Certificate (Form 01-339)',
      'Documentation of R&D activities',
      'Purchase records for qualifying items',
    ],
    difficulty: 'easy',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'engineering', 'pharmaceutical'],
  },
  {
    id: 'fl-enterprise-zone',
    name: 'Florida Enterprise Zone Jobs Credit',
    type: 'state',
    state: 'FL',
    category: 'hiring',
    description: 'Monthly credit against sales tax for businesses in enterprise zones that hire zone residents. $500-$1,500 per new employee per month.',
    eligibility: [
      'Business located in a Florida Enterprise Zone',
      'Hired residents of the enterprise zone',
      'Employees work at least 36 hours/week',
    ],
    estimatedValue: '$500–$1,500 per employee per month against sales tax',
    maxValue: 18000,
    citation: 'Fla. Stat. § 212.096',
    filingDeadline: 'Monthly with sales tax return (DR-15EZ)',
    documentationRequired: [
      'DR-15EZ (Enterprise Zone Jobs Credit)',
      'Employee residency verification',
      'Zone certification from local zone coordinator',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'il-angel-investment',
    name: 'Illinois Angel Investment Credit',
    type: 'state',
    state: 'IL',
    category: 'investment',
    description: 'Credit of 25% of investments in qualified new business ventures. Max $2M investment per investor.',
    eligibility: [
      'Invested in a qualified Illinois new business venture',
      'Business has fewer than 100 employees',
      'Business has been in operation for 10 years or less',
    ],
    estimatedValue: '25% of qualified investment amount',
    maxValue: 500000,
    citation: '35 ILCS 10/5-1 et seq. (Illinois Angel Investment Credit Act)',
    filingDeadline: 'Application to DCEO before December 31 of tax year',
    documentationRequired: [
      'DCEO application and certification',
      'Investment documentation',
      'Business qualification verification',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing'],
  },
  {
    id: 'ga-job-tax-credit',
    name: 'Georgia Job Tax Credit',
    type: 'state',
    state: 'GA',
    category: 'hiring',
    description: 'Credit of $1,250–$4,000 per new job created, depending on county tier. Rural counties get highest credits.',
    eligibility: [
      'Created new full-time jobs in Georgia',
      'Minimum job creation thresholds vary by county tier (2-25 jobs)',
      'Jobs pay above county average wage',
    ],
    estimatedValue: '$1,250–$4,000 per new job for 5 years',
    maxValue: 100000,
    citation: 'O.C.G.A. § 48-7-40',
    filingDeadline: 'Georgia state tax return',
    documentationRequired: [
      'Georgia Form IT-CA (Job Tax Credit)',
      'New hire documentation',
      'County tier verification',
      'Wage comparisons to county average',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'wa-b-and-o-rd',
    name: 'Washington B&O Tax Credit for R&D',
    type: 'state',
    state: 'WA',
    category: 'research',
    description: 'Credit against Washington B&O tax for qualified research and development spending. Separate from federal R&D credit.',
    eligibility: [
      'Conduct qualified research in Washington state',
      'Same four-part test as federal R&D credit',
      'Applied for credit before January 1 of the year',
    ],
    estimatedValue: 'Lesser of 1.5% of qualified R&D spending or B&O tax liability',
    maxValue: 100000,
    citation: 'RCW 82.04.4452',
    filingDeadline: 'Pre-application required; claimed on B&O tax return',
    documentationRequired: [
      'Pre-application to Washington DOR',
      'Qualified research expense documentation',
      'B&O tax return with credit claimed',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'engineering'],
  },
  {
    id: 'co-enterprise-zone',
    name: 'Colorado Enterprise Zone Tax Credits',
    type: 'state',
    state: 'CO',
    category: 'hiring',
    description: 'Suite of credits for businesses in enterprise zones: new employee credit ($1,100/job), investment credit (3%), R&D credit (3%), and more.',
    eligibility: [
      'Business operating in a Colorado Enterprise Zone',
      'Created new jobs, made investments, or conducted R&D in the zone',
    ],
    estimatedValue: '$1,100/new job + 3% of new investment + 3% of R&D increase',
    maxValue: 75000,
    citation: 'C.R.S. § 39-30-104 et seq.',
    filingDeadline: 'Pre-certification required; claimed on Colorado tax return',
    documentationRequired: [
      'Enterprise Zone pre-certification from zone administrator',
      'DR 0074 (Enterprise Zone Credit Schedule)',
      'Job creation, investment, and R&D documentation',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'ma-rd-credit',
    name: 'Massachusetts Research Credit',
    type: 'state',
    state: 'MA',
    category: 'research',
    description: '10% credit on qualified research expenses exceeding the base amount, plus 15% on basic research payments. Can carry forward 15 years.',
    eligibility: [
      'Conducted qualified research in Massachusetts',
      'Research expenses exceed base amount',
      'Same qualification criteria as federal R&D credit',
    ],
    estimatedValue: '10% of qualified research expenses above base + 15% of basic research',
    maxValue: 200000,
    citation: 'M.G.L. c. 63, § 38M',
    filingDeadline: 'Massachusetts corporate tax return (Form 355 or 355S)',
    documentationRequired: [
      'Schedule RC (Research Credit)',
      'Massachusetts-specific research expense allocation',
      'Base amount calculation',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'pharmaceutical', 'engineering'],
  },
  {
    id: 'pa-research-credit',
    name: 'Pennsylvania R&D Tax Credit',
    type: 'state',
    state: 'PA',
    category: 'research',
    description: 'Credit equal to 10% of increase in qualified R&D expenses over base amount. Small businesses (≤250 employees) get priority. Credits are assignable/sellable.',
    eligibility: [
      'Conducted qualified R&D in Pennsylvania',
      'R&D expenses exceed the base period amount',
      'Applied to DCED by September 15',
    ],
    estimatedValue: '10% of qualified research expense increase (max $100K for small biz)',
    maxValue: 100000,
    citation: 'Pa. Tax Reform Code Art. XVII-B (72 P.S. § 7301 et seq.)',
    filingDeadline: 'Application to DCED by September 15 of following year',
    documentationRequired: [
      'DCED R&D Tax Credit Application',
      'Qualified research expense documentation',
      'Base period calculation',
      'Pennsylvania-specific expense allocation',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: ['technology', 'manufacturing', 'pharmaceutical'],
  },
  {
    id: 'or-business-energy',
    name: 'Oregon Business Energy Tax Credit (BETC)',
    type: 'state',
    state: 'OR',
    category: 'energy',
    description: 'Credit for investments in energy conservation, renewable energy, and recycling projects. Can be "passed through" to a project partner for immediate cash.',
    eligibility: [
      'Invested in qualifying energy conservation or renewable energy project',
      'Project located in Oregon',
      'Applied to Oregon DOE and received preliminary certification',
    ],
    estimatedValue: '35–50% of eligible project costs over 5 years',
    maxValue: 150000,
    citation: 'ORS § 315.354',
    filingDeadline: 'Application to Oregon DOE before project completion',
    documentationRequired: [
      'Oregon DOE preliminary certification',
      'Project cost documentation',
      'Energy savings analysis',
      'Final certification from DOE',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: [],
  },
  {
    id: 'mn-angel-credit',
    name: 'Minnesota Angel Tax Credit',
    type: 'state',
    state: 'MN',
    category: 'investment',
    description: '25% credit for investments in qualified small businesses. Up to $125,000 credit per investor per year.',
    eligibility: [
      'Invested in a qualified Minnesota small business',
      'Business has fewer than 25 employees',
      'Business has not been in operation for more than 10 years',
    ],
    estimatedValue: '25% of qualified investment (max $125,000 credit)',
    maxValue: 125000,
    citation: 'Minn. Stat. § 116J.8737',
    filingDeadline: 'Allocations awarded on first-come basis; claimed on MN return',
    documentationRequired: [
      'DEED allocation certificate',
      'Investment documentation',
      'Business qualification verification',
    ],
    difficulty: 'moderate',
    commonlyMissed: true,
    industries: ['technology'],
  },
  {
    id: 'oh-job-creation',
    name: 'Ohio Job Creation Tax Credit',
    type: 'state',
    state: 'OH',
    category: 'hiring',
    description: 'Refundable credit based on Ohio income tax withholdings of new employees. Up to 75% of withholdings for up to 15 years.',
    eligibility: [
      'Creating new jobs in Ohio',
      'Minimum of 10 new full-time positions (25 in certain areas)',
      'New payroll of at least $660,000',
    ],
    estimatedValue: 'Up to 75% of income tax withholdings for new employees',
    maxValue: 200000,
    citation: 'ORC § 122.17',
    filingDeadline: 'Application to Ohio Tax Credit Authority before hiring',
    documentationRequired: [
      'Job Creation Tax Credit Agreement with Ohio',
      'New employee payroll records',
      'Annual compliance reports',
    ],
    difficulty: 'complex',
    commonlyMissed: true,
    industries: ['manufacturing', 'technology', 'financial_services'],
  },
]

// ============ DISCOVERY ENGINE ============

const ALL_CREDITS = [...FEDERAL_CREDITS, ...STATE_CREDITS]

export function discoverCredits(profile: CompanyProfile): CreditMatch[] {
  const matches: CreditMatch[] = []

  for (const credit of ALL_CREDITS) {
    // Skip state credits for other states
    if (credit.type === 'state' && credit.state !== profile.state) continue

    // Check industry match
    if (credit.industries.length > 0 && !credit.industries.includes(profile.industry)) continue

    let match: CreditMatch | null = null

    switch (credit.id) {
      case 'wotc':
        if (profile.hiredVeterans || profile.hiredExFelons || profile.hiredLongTermUnemployed) {
          const qualifiedHires = (profile.hiredVeterans ? 1 : 0) + (profile.hiredExFelons ? 1 : 0) + (profile.hiredLongTermUnemployed ? 1 : 0)
          const estimated = qualifiedHires * Math.min(profile.employees * 0.15, 5) * 4800
          match = {
            credit,
            estimatedAmount: Math.min(estimated, credit.maxValue * qualifiedHires),
            confidence: 'high',
            reason: 'You indicated hiring from WOTC-targeted groups. Each qualified hire is worth $2,400–$9,600.',
            actionItems: [
              'Identify all employees from targeted groups (veterans, ex-felons, long-term unemployed, SNAP recipients)',
              'File IRS Form 8850 within 28 days of each qualifying hire',
              'Ensure each qualifying employee works at least 120 hours',
              'Contact your State Workforce Agency for certification',
            ],
          }
        }
        break

      case 'rd-credit':
        if (profile.hasRAndD) {
          const rdSpend = profile.annualRevenue * 0.08 // estimate 8% of revenue on R&D
          const estimated = rdSpend * 0.085
          match = {
            credit,
            estimatedAmount: Math.min(estimated, credit.maxValue),
            confidence: profile.industry === 'technology' ? 'high' : 'medium',
            reason: 'Your R&D activities likely qualify. Many routine development activities count — building software, improving processes, testing new formulas.',
            actionItems: [
              'Document all activities that involve experimentation or uncertainty resolution',
              'Track employee time spent on qualifying R&D projects',
              'Collect invoices for supplies and contract research',
              'Consider amending prior 3 years of returns to capture missed credits',
              'Consult a qualified R&D credit specialist for a study',
            ],
          }
        }
        break

      case 'section-179':
        if (profile.madeCapitalPurchases && profile.capitalPurchaseAmount > 0) {
          const estimated = Math.min(profile.capitalPurchaseAmount, 1250000) * 0.25 // estimated tax savings
          match = {
            credit,
            estimatedAmount: estimated,
            confidence: 'high',
            reason: `Your $${profile.capitalPurchaseAmount.toLocaleString()} in capital purchases likely qualifies for immediate deduction instead of multi-year depreciation.`,
            actionItems: [
              'List all equipment and software purchased this year',
              'Verify each item is used >50% for business',
              'File Form 4562 with your tax return',
              'Consider timing future purchases to maximize the deduction',
            ],
          }
        }
        break

      case 'disabled-access':
        if (profile.hasDisabledAccess && (profile.annualRevenue <= 1000000 || profile.employees <= 30)) {
          match = {
            credit,
            estimatedAmount: 3500,
            confidence: 'medium',
            reason: 'Your ADA compliance expenses may qualify. This credit covers architectural changes, adaptive equipment, and accessibility services.',
            actionItems: [
              'Document all ADA-related expenditures',
              'File Form 8826 with your tax return',
              'Keep receipts for architectural modifications, equipment, and services',
            ],
          }
        }
        break

      case 'small-employer-health':
        if (profile.paidHealthInsurance && profile.employees < 25) {
          const estimatedPremiums = profile.employees * 6000 * 0.5 // avg premium contribution
          const estimated = estimatedPremiums * 0.5
          match = {
            credit,
            estimatedAmount: Math.min(estimated, credit.maxValue),
            confidence: profile.employees < 10 ? 'high' : 'medium',
            reason: 'You have fewer than 25 employees and pay health insurance premiums. This credit can cover up to 50% of what you pay.',
            actionItems: [
              'Verify coverage is through the SHOP Marketplace',
              'Calculate full-time equivalent employee count',
              'Verify average wages are below the threshold',
              'File Form 8941 with your tax return',
            ],
          }
        }
        break

      case 'employer-provided-childcare':
        if (profile.employees >= 20) {
          match = {
            credit,
            estimatedAmount: 15000,
            confidence: 'low',
            reason: 'If you provide or contract for child care services, this commonly-missed credit is worth 25% of facility costs.',
            actionItems: [
              'Evaluate partnering with a local licensed child care provider',
              'Calculate cost of child care facility or referral services',
              'File Form 8882 with your tax return',
            ],
          }
        }
        break

      case 'energy-efficient-commercial':
        if (profile.investedInEnergy) {
          match = {
            credit,
            estimatedAmount: 25000,
            confidence: 'medium',
            reason: 'Your energy investments may qualify for the enhanced 179D deduction (Inflation Reduction Act). Up to $5/sq ft for qualifying improvements.',
            actionItems: [
              'Get an energy efficiency certification from a qualified engineer',
              'Document all energy-related building improvements',
              'Calculate square footage of improved areas',
              'Compare energy performance to ASHRAE reference standard',
            ],
          }
        }
        break

      case 'startup-costs':
        if (profile.isStartup && profile.yearsInBusiness <= 1) {
          match = {
            credit,
            estimatedAmount: 8000,
            confidence: 'high',
            reason: 'As a new business, you can immediately deduct up to $10,000 in startup and organizational costs.',
            actionItems: [
              'Itemize all costs incurred before business operations began',
              'Include market research, training, advertising, and legal/accounting fees',
              'Deduct on your first-year tax return',
            ],
          }
        }
        break

      case 'retirement-plan-credit':
        if (profile.employees <= 100 && profile.employees >= 1) {
          match = {
            credit,
            estimatedAmount: Math.min(5000 + profile.employees * 500, 15000),
            confidence: 'medium',
            reason: 'SECURE 2.0 Act dramatically increased this credit. Starting a 401(k) or SIMPLE IRA now gets you up to $5,000/year for 3 years plus $1,000/employee.',
            actionItems: [
              'Research 401(k), SIMPLE IRA, or SEP plan options',
              'Establish plan before December 31 of the tax year',
              'File Form 8881 with your tax return',
              'Consider auto-enrollment to maximize employee participation',
            ],
          }
        }
        break

      // State credits — all already filtered by state above
      default:
        if (credit.type === 'state') {
          // Generic state credit match based on category
          let shouldMatch = false
          let estimated = 10000
          let confidence: 'high' | 'medium' | 'low' = 'medium'
          let reason = ''

          if (credit.category === 'research' && profile.hasRAndD) {
            shouldMatch = true
            estimated = profile.annualRevenue * 0.02
            reason = `Your R&D activities in ${profile.state} may qualify for this state-specific credit in addition to the federal R&D credit.`
          } else if (credit.category === 'hiring' && profile.employees >= 5) {
            shouldMatch = true
            estimated = Math.min(profile.employees * 2000, credit.maxValue)
            reason = `Your hiring activity in ${profile.state} may qualify for this state employment credit.`
          } else if (credit.category === 'investment') {
            shouldMatch = true
            estimated = Math.min(credit.maxValue * 0.3, 50000)
            confidence = 'low'
            reason = `Your business operations in ${profile.state} may qualify for this investment-focused credit.`
          } else if (credit.category === 'energy' && profile.investedInEnergy) {
            shouldMatch = true
            estimated = Math.min(credit.maxValue * 0.4, 50000)
            reason = `Your energy investments in ${profile.state} may qualify for this state energy credit.`
          }

          if (shouldMatch) {
            match = {
              credit,
              estimatedAmount: Math.min(estimated, credit.maxValue),
              confidence,
              reason,
              actionItems: credit.documentationRequired.map(d => `Prepare: ${d}`),
            }
          }
        }
        break
    }

    if (match) matches.push(match)
  }

  // Sort by estimated amount descending
  matches.sort((a, b) => b.estimatedAmount - a.estimatedAmount)
  return matches
}

export function calculateTotalEstimated(matches: CreditMatch[]): number {
  return matches.reduce((sum, m) => sum + m.estimatedAmount, 0)
}

export function getHighConfidenceTotal(matches: CreditMatch[]): number {
  return matches.filter(m => m.confidence === 'high').reduce((sum, m) => sum + m.estimatedAmount, 0)
}

export const INDUSTRIES = [
  { value: 'technology', label: 'Technology / Software' },
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'construction', label: 'Construction' },
  { value: 'retail', label: 'Retail' },
  { value: 'restaurant', label: 'Restaurant / Food Service' },
  { value: 'healthcare', label: 'Healthcare / Medical' },
  { value: 'professional_services', label: 'Professional Services' },
  { value: 'financial_services', label: 'Financial Services' },
  { value: 'real_estate', label: 'Real Estate' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'pharmaceutical', label: 'Pharmaceutical / Biotech' },
  { value: 'food_beverage', label: 'Food & Beverage Manufacturing' },
  { value: 'agriculture', label: 'Agriculture' },
  { value: 'transportation', label: 'Transportation / Logistics' },
  { value: 'education', label: 'Education' },
  { value: 'nonprofit', label: 'Nonprofit' },
  { value: 'other', label: 'Other' },
]

export const US_STATES = [
  { value: 'AL', label: 'Alabama' }, { value: 'AK', label: 'Alaska' },
  { value: 'AZ', label: 'Arizona' }, { value: 'AR', label: 'Arkansas' },
  { value: 'CA', label: 'California' }, { value: 'CO', label: 'Colorado' },
  { value: 'CT', label: 'Connecticut' }, { value: 'DE', label: 'Delaware' },
  { value: 'FL', label: 'Florida' }, { value: 'GA', label: 'Georgia' },
  { value: 'HI', label: 'Hawaii' }, { value: 'ID', label: 'Idaho' },
  { value: 'IL', label: 'Illinois' }, { value: 'IN', label: 'Indiana' },
  { value: 'IA', label: 'Iowa' }, { value: 'KS', label: 'Kansas' },
  { value: 'KY', label: 'Kentucky' }, { value: 'LA', label: 'Louisiana' },
  { value: 'ME', label: 'Maine' }, { value: 'MD', label: 'Maryland' },
  { value: 'MA', label: 'Massachusetts' }, { value: 'MI', label: 'Michigan' },
  { value: 'MN', label: 'Minnesota' }, { value: 'MS', label: 'Mississippi' },
  { value: 'MO', label: 'Missouri' }, { value: 'MT', label: 'Montana' },
  { value: 'NE', label: 'Nebraska' }, { value: 'NV', label: 'Nevada' },
  { value: 'NH', label: 'New Hampshire' }, { value: 'NJ', label: 'New Jersey' },
  { value: 'NM', label: 'New Mexico' }, { value: 'NY', label: 'New York' },
  { value: 'NC', label: 'North Carolina' }, { value: 'ND', label: 'North Dakota' },
  { value: 'OH', label: 'Ohio' }, { value: 'OK', label: 'Oklahoma' },
  { value: 'OR', label: 'Oregon' }, { value: 'PA', label: 'Pennsylvania' },
  { value: 'RI', label: 'Rhode Island' }, { value: 'SC', label: 'South Carolina' },
  { value: 'SD', label: 'South Dakota' }, { value: 'TN', label: 'Tennessee' },
  { value: 'TX', label: 'Texas' }, { value: 'UT', label: 'Utah' },
  { value: 'VT', label: 'Vermont' }, { value: 'VA', label: 'Virginia' },
  { value: 'WA', label: 'Washington' }, { value: 'WV', label: 'West Virginia' },
  { value: 'WI', label: 'Wisconsin' }, { value: 'WY', label: 'Wyoming' },
]
