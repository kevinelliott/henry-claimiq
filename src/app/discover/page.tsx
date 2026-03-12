'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  discoverCredits, calculateTotalEstimated, getHighConfidenceTotal,
  INDUSTRIES, US_STATES, type CompanyProfile, type CreditMatch
} from '@/lib/credits-engine'

const STEPS = ['Business Info', 'Activities', 'Your Results']

export default function DiscoverPage() {
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState<CompanyProfile>({
    industry: 'technology',
    state: 'CA',
    employees: 10,
    annualRevenue: 500000,
    hasRAndD: false,
    hiredVeterans: false,
    hiredExFelons: false,
    hiredLongTermUnemployed: false,
    paidHealthInsurance: false,
    madeCapitalPurchases: false,
    capitalPurchaseAmount: 0,
    investedInEnergy: false,
    hasDisabledAccess: false,
    paidTraining: false,
    isStartup: false,
    yearsInBusiness: 3,
  })
  const [matches, setMatches] = useState<CreditMatch[]>([])
  const [expandedCredit, setExpandedCredit] = useState<string | null>(null)

  function runDiscovery() {
    const results = discoverCredits(profile)
    setMatches(results)
    setStep(2)
  }

  const totalEstimated = calculateTotalEstimated(matches)
  const highConfTotal = getHighConfidenceTotal(matches)

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-[#1e293b] px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">💰</span>
            <span className="text-lg font-bold">Claim<span className="text-[#10b981]">IQ</span></span>
          </Link>
          <Link href="/login" className="btn-primary text-sm">Sign Up Free</Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {STEPS.map((s, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                i <= step ? 'bg-[#10b981] text-white' : 'bg-[#1e293b] text-[#6b7280]'
              }`}>{i + 1}</div>
              <span className={`text-sm ${i === step ? 'text-white' : 'text-[#6b7280]'}`}>{s}</span>
              {i < STEPS.length - 1 && <div className={`w-12 h-0.5 ${i < step ? 'bg-[#10b981]' : 'bg-[#1e293b]'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Business Info */}
        {step === 0 && (
          <div>
            <h1 className="text-3xl font-bold text-center mb-2">Tell Us About Your Business</h1>
            <p className="text-[#9ca3af] text-center mb-8">We&apos;ll match your profile against 24+ federal and state credits.</p>
            <div className="card max-w-2xl mx-auto">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="col-span-2">
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Business State</label>
                  <select className="input-field" value={profile.state}
                    onChange={e => setProfile({...profile, state: e.target.value})}>
                    {US_STATES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Industry</label>
                  <select className="input-field" value={profile.industry}
                    onChange={e => setProfile({...profile, industry: e.target.value})}>
                    {INDUSTRIES.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Number of Employees</label>
                  <input type="number" className="input-field" value={profile.employees}
                    onChange={e => setProfile({...profile, employees: parseInt(e.target.value) || 0})} />
                </div>
                <div>
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Annual Revenue ($)</label>
                  <input type="number" className="input-field" value={profile.annualRevenue}
                    onChange={e => setProfile({...profile, annualRevenue: parseInt(e.target.value) || 0})} />
                </div>
                <div>
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Years in Business</label>
                  <input type="number" className="input-field" value={profile.yearsInBusiness}
                    onChange={e => setProfile({...profile, yearsInBusiness: parseInt(e.target.value) || 0})} />
                </div>
                <div className="flex items-center gap-3 pt-4">
                  <input type="checkbox" id="startup" className="w-4 h-4 accent-[#10b981]"
                    checked={profile.isStartup}
                    onChange={e => setProfile({...profile, isStartup: e.target.checked})} />
                  <label htmlFor="startup" className="text-sm">We started this year</label>
                </div>
              </div>
              <button onClick={() => setStep(1)} className="btn-primary w-full">
                Next: Activities →
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Activities */}
        {step === 1 && (
          <div>
            <h1 className="text-3xl font-bold text-center mb-2">What Has Your Business Done?</h1>
            <p className="text-[#9ca3af] text-center mb-8">These yes/no answers unlock specific credits. Be honest — more yes = more money.</p>
            <div className="card max-w-2xl mx-auto">
              <div className="space-y-4">
                {[
                  { key: 'hasRAndD', label: 'We develop or improve products, software, processes, or formulas', sublabel: 'Even routine software development often qualifies for the R&D credit' },
                  { key: 'hiredVeterans', label: 'We hired veterans in the past year', sublabel: 'Worth $4,800–$9,600 per qualified veteran hire (WOTC)' },
                  { key: 'hiredExFelons', label: 'We hired ex-felons or people with criminal records', sublabel: 'Worth $2,400 per qualified hire (WOTC)' },
                  { key: 'hiredLongTermUnemployed', label: 'We hired long-term unemployed workers (6+ months)', sublabel: 'Worth $2,400–$4,000 per qualified hire (WOTC)' },
                  { key: 'paidHealthInsurance', label: 'We pay at least 50% of employee health insurance premiums', sublabel: 'If under 25 employees, worth up to 50% of premiums paid' },
                  { key: 'madeCapitalPurchases', label: 'We purchased equipment or software this year', sublabel: 'Section 179 lets you deduct the full amount in year 1' },
                  { key: 'investedInEnergy', label: 'We made energy efficiency improvements to our building', sublabel: 'Worth $0.50–$5.00 per square foot under enhanced 179D rules' },
                  { key: 'hasDisabledAccess', label: 'We made ADA accessibility improvements', sublabel: 'Credit covers 50% of costs between $250–$10,250 (max $5,000)' },
                  { key: 'paidTraining', label: 'We paid for employee training or certification', sublabel: 'Several state credits cover training costs' },
                ].map(({ key, label, sublabel }) => (
                  <div key={key} className="flex items-start gap-3 p-4 rounded-lg bg-[#0d1420] hover:bg-[#111827] transition cursor-pointer"
                    onClick={() => setProfile({...profile, [key]: !profile[key as keyof CompanyProfile]})}>
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-all ${
                      profile[key as keyof CompanyProfile] ? 'bg-[#10b981] border-[#10b981]' : 'border-[#374151]'
                    }`}>
                      {profile[key as keyof CompanyProfile] && <span className="text-white text-xs font-bold">✓</span>}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{label}</p>
                      <p className="text-[#6b7280] text-xs mt-0.5">{sublabel}</p>
                    </div>
                  </div>
                ))}

                {profile.madeCapitalPurchases && (
                  <div className="pl-8">
                    <label className="block text-sm text-[#9ca3af] mb-1.5">Approximate equipment/software purchase amount ($)</label>
                    <input type="number" className="input-field" value={profile.capitalPurchaseAmount}
                      onChange={e => setProfile({...profile, capitalPurchaseAmount: parseInt(e.target.value) || 0})}
                      placeholder="e.g. 50000" />
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(0)} className="btn-secondary flex-1">← Back</button>
                <button onClick={runDiscovery} className="btn-primary flex-1 text-lg">
                  🔍 Discover My Credits →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Results */}
        {step === 2 && (
          <div>
            {/* Summary Banner */}
            <div className="card text-center mb-8 border-[#10b981]/30 bg-[#10b981]/5">
              <p className="text-[#9ca3af] text-sm mb-1">Estimated unclaimed credits found for your business</p>
              <div className="money-found my-2">${totalEstimated.toLocaleString()}</div>
              <p className="text-[#6b7280] text-sm mb-4">
                {matches.length} credits identified • High-confidence total: 
                <strong className="text-[#10b981]"> ${highConfTotal.toLocaleString()}</strong>
              </p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => window.print()} className="btn-primary text-sm">
                  🖨️ Export CPA Report
                </button>
                <Link href="/login" className="btn-secondary text-sm">
                  Save & Track Deadlines
                </Link>
              </div>
            </div>

            {/* Credit Cards */}
            <div className="space-y-4">
              {matches.map(m => (
                <div key={m.credit.id} className="card cursor-pointer" onClick={() => setExpandedCredit(expandedCredit === m.credit.id ? null : m.credit.id)}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold">{m.credit.name}</h3>
                        <span className="text-xs bg-[#1e293b] text-[#9ca3af] px-2 py-0.5 rounded">{m.credit.citation}</span>
                        {m.credit.commonlyMissed && (
                          <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-0.5 rounded">⚠️ Commonly Missed</span>
                        )}
                        <span className="text-xs bg-[#1e293b] text-[#6b7280] px-2 py-0.5 rounded capitalize">
                          {m.credit.type === 'federal' ? '🇺🇸 Federal' : `🏛️ ${m.credit.state} State`}
                        </span>
                      </div>
                      <p className="text-[#9ca3af] text-sm">{m.reason}</p>
                    </div>
                    <div className="text-right ml-4 flex-shrink-0">
                      <div className="text-[#10b981] font-bold text-lg">
                        ~${m.estimatedAmount.toLocaleString()}
                      </div>
                      <div className={`text-xs font-medium confidence-${m.confidence}`}>
                        {m.confidence === 'high' ? '✅ High confidence' : m.confidence === 'medium' ? '⚡ Medium confidence' : '💡 Low confidence'}
                      </div>
                    </div>
                  </div>

                  {expandedCredit === m.credit.id && (
                    <div className="mt-4 pt-4 border-t border-[#1e293b] space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-[#f59e0b] mb-2">📋 Action Items</h4>
                        <ul className="space-y-1.5">
                          {m.actionItems.map((item, i) => (
                            <li key={i} className="text-sm text-[#9ca3af] flex items-start gap-2">
                              <span className="text-[#10b981] mt-0.5">→</span>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-[#f59e0b] mb-2">📄 Documentation Required</h4>
                        <ul className="space-y-1">
                          {m.credit.documentationRequired.map((doc, i) => (
                            <li key={i} className="text-sm text-[#9ca3af] flex items-start gap-2">
                              <span>□</span> {doc}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-[#6b7280]">Filing Deadline: </span>
                          <span className="text-white">{m.credit.filingDeadline}</span>
                        </div>
                        <div>
                          <span className="text-[#6b7280]">Difficulty: </span>
                          <span className={m.credit.difficulty === 'easy' ? 'text-[#10b981]' : m.credit.difficulty === 'moderate' ? 'text-[#f59e0b]' : 'text-[#ef4444]'}>
                            {m.credit.difficulty.charAt(0).toUpperCase() + m.credit.difficulty.slice(1)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {matches.length === 0 && (
              <div className="card text-center py-12">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-bold mb-2">No strong matches found</h3>
                <p className="text-[#9ca3af]">Try checking more activities in the previous step — many businesses qualify for R&D credits without realizing it.</p>
                <button onClick={() => setStep(1)} className="btn-secondary mt-4">← Update Answers</button>
              </div>
            )}

            {/* CTA to Sign Up */}
            {matches.length > 0 && (
              <div className="card mt-8 text-center border-[#f59e0b]/30 bg-[#f59e0b]/5">
                <h3 className="text-xl font-bold mb-2">Track Deadlines & Get the Full Report</h3>
                <p className="text-[#9ca3af] mb-4">
                  Sign up to save your profile, track filing deadlines with countdown timers, and export a print-ready CPA report.
                  <strong className="text-white"> 14-day free trial. No credit card required.</strong>
                </p>
                <Link href="/login" className="btn-primary text-lg px-8 py-3 inline-block">
                  Save My $${totalEstimated.toLocaleString()} Credit Report →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
