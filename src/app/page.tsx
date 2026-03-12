'use client'

import { useState } from 'react'
import Link from 'next/link'
import { discoverCredits, calculateTotalEstimated, INDUSTRIES, US_STATES, type CompanyProfile } from '@/lib/credits-engine'

export default function LandingPage() {
  const [calcState, setCalcState] = useState('CA')
  const [calcIndustry, setCalcIndustry] = useState('technology')
  const [calcEmployees, setCalcEmployees] = useState(15)
  const [calcRevenue, setCalcRevenue] = useState(800000)
  const [calcResult, setCalcResult] = useState<number | null>(null)
  const [calcCredits, setCalcCredits] = useState<number>(0)

  function runCalculator() {
    const profile: CompanyProfile = {
      industry: calcIndustry,
      state: calcState,
      employees: calcEmployees,
      annualRevenue: calcRevenue,
      hasRAndD: ['technology', 'manufacturing', 'engineering', 'pharmaceutical', 'food_beverage'].includes(calcIndustry),
      hiredVeterans: true,
      hiredExFelons: false,
      hiredLongTermUnemployed: true,
      paidHealthInsurance: calcEmployees < 25,
      madeCapitalPurchases: true,
      capitalPurchaseAmount: calcRevenue * 0.05,
      investedInEnergy: false,
      hasDisabledAccess: calcEmployees >= 5,
      paidTraining: true,
      isStartup: false,
      yearsInBusiness: 3,
    }
    const matches = discoverCredits(profile)
    setCalcResult(calculateTotalEstimated(matches))
    setCalcCredits(matches.length)
  }

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-[#1e293b] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💰</span>
            <span className="text-xl font-bold">Claim<span className="text-[#10b981]">IQ</span></span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/discover" className="text-[#6b7280] hover:text-white transition">Discover Credits</Link>
            <Link href="/pricing" className="text-[#6b7280] hover:text-white transition">Pricing</Link>
            <Link href="/demo" className="text-[#6b7280] hover:text-white transition">Demo</Link>
            <Link href="/login" className="btn-primary text-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-block bg-[#10b981]/10 text-[#10b981] text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            9 Federal + 15 State Credits Tracked • Real Statutory Citations
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Your Business is{' '}
            <span className="gradient-text">Leaving Money</span>{' '}
            on the Table
          </h1>
          <p className="text-xl text-[#9ca3af] mb-4 max-w-2xl mx-auto">
            The average small business misses <strong className="text-white">$5,000–$50,000+</strong> in tax credits every year. 
            Not deductions. <em>Credits</em> — dollar-for-dollar reductions in what you owe.
          </p>
          <p className="text-lg text-[#6b7280] mb-10">
            ClaimIQ&apos;s Industry + State wizard identifies every credit you qualify for in 2 minutes. 
            <strong className="text-[#f59e0b]"> Your CPA charges $200/hr for this. We charge $29/mo.</strong>
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/discover" className="btn-primary text-lg px-8 py-4">
              Discover My Credits — Free
            </Link>
            <Link href="/demo" className="btn-secondary text-lg px-8 py-4">
              See Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Credit Discovery Calculator */}
      <section className="px-6 py-16 bg-[#0d1420]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">💡 Credit Discovery Calculator</h2>
          <p className="text-[#6b7280] text-center mb-8">Enter your business details. See what you&apos;re likely missing.</p>
          
          <div className="card max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm text-[#9ca3af] mb-1.5">State</label>
                <select 
                  className="input-field" 
                  value={calcState} 
                  onChange={(e) => setCalcState(e.target.value)}
                >
                  {US_STATES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#9ca3af] mb-1.5">Industry</label>
                <select 
                  className="input-field" 
                  value={calcIndustry} 
                  onChange={(e) => setCalcIndustry(e.target.value)}
                >
                  {INDUSTRIES.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#9ca3af] mb-1.5">Employees</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={calcEmployees} 
                  onChange={(e) => setCalcEmployees(parseInt(e.target.value) || 0)} 
                />
              </div>
              <div>
                <label className="block text-sm text-[#9ca3af] mb-1.5">Annual Revenue</label>
                <input 
                  type="number" 
                  className="input-field" 
                  value={calcRevenue} 
                  onChange={(e) => setCalcRevenue(parseInt(e.target.value) || 0)} 
                />
              </div>
            </div>
            <button onClick={runCalculator} className="btn-primary w-full text-lg">
              🔍 Find My Credits
            </button>

            {calcResult !== null && (
              <div className="mt-6 text-center py-6 border-t border-[#1e293b]">
                <p className="text-[#9ca3af] text-sm mb-2">Estimated unclaimed credits found:</p>
                <div className="money-found">${calcResult.toLocaleString()}</div>
                <p className="text-[#6b7280] text-sm mt-2">{calcCredits} credits identified for your profile</p>
                <Link href="/discover" className="inline-block mt-4 text-[#10b981] font-semibold hover:underline">
                  Get full breakdown with action items →
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Credits Get Missed */}
      <section className="px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Why Small Businesses Leave Credits Unclaimed</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="text-4xl mb-4">🤷</div>
              <h3 className="text-lg font-bold mb-2">&ldquo;I Didn&apos;t Know It Existed&rdquo;</h3>
              <p className="text-[#9ca3af]">
                There are <strong className="text-white">24+</strong> federal and state credits most CPAs don&apos;t proactively mention. 
                The R&D credit alone has a <strong className="text-[#f59e0b]">$1B+ annual gap</strong> between what&apos;s claimed and what&apos;s available.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">📋</div>
              <h3 className="text-lg font-bold mb-2">&ldquo;It Seems Too Complicated&rdquo;</h3>
              <p className="text-[#9ca3af]">
                Each credit has different forms, deadlines, and documentation. ClaimIQ gives you the 
                <strong className="text-white"> exact checklist</strong> for each credit — what to file, when, and what docs you need.
              </p>
            </div>
            <div className="card text-center">
              <div className="text-4xl mb-4">💸</div>
              <h3 className="text-lg font-bold mb-2">&ldquo;My CPA Charges Too Much&rdquo;</h3>
              <p className="text-[#9ca3af]">
                Tax credit consultants take <strong className="text-[#ef4444]">15–25% of credits found</strong>. On a $50K R&D credit, that&apos;s 
                <strong className="text-white"> $7,500–$12,500</strong> in fees. ClaimIQ is $29/mo — $348/year.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Credits */}
      <section className="px-6 py-16 bg-[#0d1420]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">Credits Most Small Businesses Miss</h2>
          <p className="text-[#6b7280] text-center mb-10">Real credits. Real statutes. Real money.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: 'R&D Tax Credit', cite: 'IRC § 41', value: '$20K–$500K', desc: 'Software dev, product improvements, process optimization — more activities qualify than you think.', icon: '🔬' },
              { name: 'Work Opportunity Tax Credit', cite: 'IRC § 51', value: '$2.4K–$9.6K/hire', desc: 'Hired a veteran, ex-felon, or long-term unemployed person? Each one is worth thousands.', icon: '🤝' },
              { name: 'SECURE 2.0 Retirement Credit', cite: 'IRC § 45E', value: '$5K–$15K', desc: 'Start a 401(k) and get $5K/year for 3 years plus $1K per employee. Most don\'t know this exists.', icon: '🏦' },
              { name: 'Small Employer Health Credit', cite: 'IRC § 45R', value: 'Up to 50% of premiums', desc: 'Under 25 employees and pay health insurance? Get half your premiums back.', icon: '🏥' },
              { name: 'Section 179 Deduction', cite: 'IRC § 179', value: 'Up to $1.25M', desc: 'Bought equipment or software? Deduct the full purchase price this year instead of over 5-7 years.', icon: '🏗️' },
              { name: 'State-Specific Credits', cite: 'Varies by state', value: '$1K–$200K+', desc: '15 states tracked with hiring credits, R&D credits, enterprise zone incentives, and more.', icon: '🏛️' },
            ].map((c, i) => (
              <div key={i} className="card flex gap-4">
                <div className="text-3xl">{c.icon}</div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold">{c.name}</h3>
                    <span className="text-xs text-[#6b7280] bg-[#1e293b] px-2 py-0.5 rounded">{c.cite}</span>
                  </div>
                  <p className="text-[#10b981] font-bold text-sm mb-1">{c.value}</p>
                  <p className="text-[#9ca3af] text-sm">{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor Comparison */}
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">How We Compare</h2>
          <div className="card overflow-hidden p-0">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-[#1e293b]">
                  <th className="p-4 text-[#6b7280]">Feature</th>
                  <th className="p-4 text-center text-[#ef4444]">CPA ($200/hr)</th>
                  <th className="p-4 text-center text-[#f59e0b]">Tax Credit Consultant (15-25%)</th>
                  <th className="p-4 text-center text-[#10b981] bg-[#10b981]/5">ClaimIQ ($29/mo)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Federal credit scan', '⚠️ If asked', '✅ Yes', '✅ Automatic'],
                  ['State credit scan', '❌ Usually not', '⚠️ Limited', '✅ 15 states'],
                  ['Statutory citations', '⚠️ Varies', '✅ Yes', '✅ Every credit'],
                  ['Documentation checklist', '❌ You figure it out', '✅ Yes', '✅ Per-credit'],
                  ['Filing deadline tracking', '❌ No', '⚠️ Manual', '✅ Countdown timers'],
                  ['Cost for $50K credit', '$2,000–$5,000', '$7,500–$12,500', '$348/year'],
                  ['Available 24/7', '❌ Business hours', '❌ Business hours', '✅ Instant'],
                  ['CPA-ready export', 'N/A', '✅ Yes', '✅ Print-ready PDF'],
                ].map(([feature, cpa, consultant, us], i) => (
                  <tr key={i} className="border-b border-[#1e293b]">
                    <td className="p-4 font-medium">{feature}</td>
                    <td className="p-4 text-center text-sm">{cpa}</td>
                    <td className="p-4 text-center text-sm">{consultant}</td>
                    <td className="p-4 text-center text-sm bg-[#10b981]/5 font-semibold">{us}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-16 bg-[#0d1420]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="w-12 h-12 bg-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h3 className="font-bold mb-2">Tell Us About Your Business</h3>
              <p className="text-[#9ca3af] text-sm">Industry, state, employees, revenue, and a few yes/no questions about your activities. Takes 2 minutes.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h3 className="font-bold mb-2">Get Your Credit Report</h3>
              <p className="text-[#9ca3af] text-sm">See every federal and state credit you qualify for, with estimated values, statutory citations, and confidence levels.</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-[#10b981]/20 text-[#10b981] rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h3 className="font-bold mb-2">Share With Your CPA</h3>
              <p className="text-[#9ca3af] text-sm">Print or export your credit report. Your CPA gets the checklist — forms, documentation, and deadlines — instead of billing you to research it.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="px-6 py-16" id="pricing">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">Simple Pricing</h2>
          <p className="text-[#6b7280] text-center mb-10">One R&D credit discovery pays for decades of ClaimIQ.</p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <h3 className="text-lg font-bold mb-1">Starter</h3>
              <div className="text-3xl font-extrabold my-4">Free</div>
              <p className="text-[#6b7280] text-sm mb-6">See what you&apos;re missing</p>
              <ul className="text-sm text-left space-y-2 mb-6">
                <li className="text-[#9ca3af]">✅ Credit Discovery Calculator</li>
                <li className="text-[#9ca3af]">✅ 3 federal credits identified</li>
                <li className="text-[#9ca3af]">✅ Estimated values shown</li>
                <li className="text-[#6b7280]">❌ State credits</li>
                <li className="text-[#6b7280]">❌ Action items & checklists</li>
                <li className="text-[#6b7280]">❌ CPA-ready export</li>
              </ul>
              <Link href="/discover" className="btn-secondary w-full block text-center">Try Free</Link>
            </div>
            <div className="card text-center border-[#10b981] relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#10b981] text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>
              <h3 className="text-lg font-bold mb-1">Pro</h3>
              <div className="text-3xl font-extrabold my-4">$29<span className="text-lg text-[#6b7280]">/mo</span></div>
              <p className="text-[#6b7280] text-sm mb-6">Full credit intelligence</p>
              <ul className="text-sm text-left space-y-2 mb-6">
                <li className="text-[#9ca3af]">✅ All federal credits (9+)</li>
                <li className="text-[#9ca3af]">✅ State-specific credits (15 states)</li>
                <li className="text-[#9ca3af]">✅ Estimated values + confidence</li>
                <li className="text-[#9ca3af]">✅ Action items & doc checklists</li>
                <li className="text-[#9ca3af]">✅ Filing deadline countdown</li>
                <li className="text-[#9ca3af]">✅ CPA-ready PDF export</li>
                <li className="text-[#9ca3af]">✅ Amend prior 3 years analysis</li>
              </ul>
              <Link href="/login" className="btn-primary w-full block text-center">Start Free Trial</Link>
            </div>
            <div className="card text-center">
              <h3 className="text-lg font-bold mb-1">Firm</h3>
              <div className="text-3xl font-extrabold my-4">$99<span className="text-lg text-[#6b7280]">/mo</span></div>
              <p className="text-[#6b7280] text-sm mb-6">For CPAs & tax firms</p>
              <ul className="text-sm text-left space-y-2 mb-6">
                <li className="text-[#9ca3af]">✅ Everything in Pro</li>
                <li className="text-[#9ca3af]">✅ Unlimited client profiles</li>
                <li className="text-[#9ca3af]">✅ White-label PDF reports</li>
                <li className="text-[#9ca3af]">✅ Batch credit scanning</li>
                <li className="text-[#9ca3af]">✅ Client portal links</li>
                <li className="text-[#9ca3af]">✅ Priority support</li>
              </ul>
              <Link href="/login" className="btn-secondary w-full block text-center">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / Stats */}
      <section className="px-6 py-16 bg-[#0d1420]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-4xl font-extrabold text-[#10b981]">24+</div>
              <p className="text-[#6b7280] text-sm mt-1">Credits Tracked</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-[#f59e0b]">15</div>
              <p className="text-[#6b7280] text-sm mt-1">States with Specific Credits</p>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-white">$348/yr</div>
              <p className="text-[#6b7280] text-sm mt-1">vs $2,000–$12,500 alternatives</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Stop Leaving Money on the Table</h2>
          <p className="text-[#9ca3af] mb-8">Every tax year you wait is money you can&apos;t get back. The R&D credit alone can be amended for 3 prior years — that could be $50K+ waiting for you right now.</p>
          <Link href="/discover" className="btn-primary text-lg px-8 py-4">
            Discover My Credits — Free →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1e293b] px-6 py-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between text-sm text-[#6b7280]">
          <div>© 2026 ClaimIQ. All rights reserved.</div>
          <div className="flex gap-6">
            <Link href="/discover" className="hover:text-white transition">Discover</Link>
            <Link href="/pricing" className="hover:text-white transition">Pricing</Link>
            <Link href="/demo" className="hover:text-white transition">Demo</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
