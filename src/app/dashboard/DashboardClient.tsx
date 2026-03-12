'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import {
  discoverCredits, calculateTotalEstimated, getHighConfidenceTotal,
  INDUSTRIES, US_STATES, type CompanyProfile, type CreditMatch
} from '@/lib/credits-engine'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function DashboardClient({ user, profile: savedProfile, savedCredits }: { user: any, profile: any, savedCredits: any[] }) {
  const router = useRouter()
  const supabase = createClient()

  const [activeTab, setActiveTab] = useState<'credits' | 'profile' | 'deadlines'>('credits')
  const [profile, setProfile] = useState<CompanyProfile>(savedProfile ? {
    industry: savedProfile.industry || 'technology',
    state: savedProfile.state || 'CA',
    employees: savedProfile.employees || 10,
    annualRevenue: savedProfile.annual_revenue || 500000,
    hasRAndD: savedProfile.has_r_and_d || false,
    hiredVeterans: savedProfile.hired_veterans || false,
    hiredExFelons: savedProfile.hired_ex_felons || false,
    hiredLongTermUnemployed: savedProfile.hired_long_term_unemployed || false,
    paidHealthInsurance: savedProfile.paid_health_insurance || false,
    madeCapitalPurchases: savedProfile.made_capital_purchases || false,
    capitalPurchaseAmount: savedProfile.capital_purchase_amount || 0,
    investedInEnergy: savedProfile.invested_in_energy || false,
    hasDisabledAccess: savedProfile.has_disabled_access || false,
    paidTraining: savedProfile.paid_training || false,
    isStartup: savedProfile.is_startup || false,
    yearsInBusiness: savedProfile.years_in_business || 3,
  } : {
    industry: 'technology', state: 'CA', employees: 10, annualRevenue: 500000,
    hasRAndD: false, hiredVeterans: false, hiredExFelons: false, hiredLongTermUnemployed: false,
    paidHealthInsurance: false, madeCapitalPurchases: false, capitalPurchaseAmount: 0,
    investedInEnergy: false, hasDisabledAccess: false, paidTraining: false,
    isStartup: false, yearsInBusiness: 3,
  })

  const [matches, setMatches] = useState<CreditMatch[]>(() => savedProfile ? discoverCredits(profile) : [])
  const [saving, setSaving] = useState(false)
  const [expandedCredit, setExpandedCredit] = useState<string | null>(null)
  const [saveMsg, setSaveMsg] = useState('')

  const total = calculateTotalEstimated(matches)
  const highConf = getHighConfidenceTotal(matches)

  async function saveProfile() {
    setSaving(true)
    const newMatches = discoverCredits(profile)
    setMatches(newMatches)

    await supabase.from('business_profiles').upsert({
      user_id: user.id,
      industry: profile.industry,
      state: profile.state,
      employees: profile.employees,
      annual_revenue: profile.annualRevenue,
      has_r_and_d: profile.hasRAndD,
      hired_veterans: profile.hiredVeterans,
      hired_ex_felons: profile.hiredExFelons,
      hired_long_term_unemployed: profile.hiredLongTermUnemployed,
      paid_health_insurance: profile.paidHealthInsurance,
      made_capital_purchases: profile.madeCapitalPurchases,
      capital_purchase_amount: profile.capitalPurchaseAmount,
      invested_in_energy: profile.investedInEnergy,
      has_disabled_access: profile.hasDisabledAccess,
      paid_training: profile.paidTraining,
      is_startup: profile.isStartup,
      years_in_business: profile.yearsInBusiness,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id' })

    setSaveMsg('Profile saved! Your credit report is updated.')
    setSaving(false)
    setActiveTab('credits')
    setTimeout(() => setSaveMsg(''), 3000)
  }

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
  }

  // Upcoming deadlines — next 90 days
  const deadlines = [
    { name: 'WOTC Form 8850', desc: 'Must file within 28 days of qualifying hire', daysLeft: 12, urgent: true },
    { name: 'Section 179 Equipment In-Service', desc: 'Equipment must be in service by Dec 31', daysLeft: 294, urgent: false },
    { name: 'SECURE 2.0 Retirement Plan Startup', desc: 'Plan must be established by Dec 31', daysLeft: 294, urgent: false },
    { name: 'Q1 Estimated Taxes (with R&D credit)', desc: 'Include R&D credit on quarterly filing', daysLeft: 35, urgent: false },
    { name: 'Prior Year R&D Amended Return Window', desc: '3-year window to amend 2023 return', daysLeft: 186, urgent: false },
  ]

  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="border-b border-[#1e293b] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl">💰</span>
            <span className="text-lg font-bold">Claim<span className="text-[#10b981]">IQ</span></span>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-[#6b7280] text-sm">{user.email}</span>
            <button onClick={signOut} className="text-[#6b7280] text-sm hover:text-white">Sign Out</button>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Summary Banner */}
        {matches.length > 0 ? (
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="card text-center">
              <p className="text-3xl font-extrabold text-[#10b981]">${total.toLocaleString()}</p>
              <p className="text-[#9ca3af] text-sm mt-1">Total Credits Found</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-extrabold text-white">${highConf.toLocaleString()}</p>
              <p className="text-[#9ca3af] text-sm mt-1">High-Confidence</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-extrabold text-[#f59e0b]">{matches.length}</p>
              <p className="text-[#9ca3af] text-sm mt-1">Credits Identified</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-extrabold text-[#ef4444]">{deadlines.filter(d => d.urgent).length}</p>
              <p className="text-[#9ca3af] text-sm mt-1">Urgent Deadlines</p>
            </div>
          </div>
        ) : (
          <div className="card text-center mb-8 border-[#10b981]/30 bg-[#10b981]/5">
            <h2 className="text-xl font-bold mb-2">👋 Welcome to ClaimIQ!</h2>
            <p className="text-[#9ca3af] mb-4">Complete your business profile to discover your tax credits.</p>
            <button onClick={() => setActiveTab('profile')} className="btn-primary">
              Set Up My Profile →
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 mb-6 bg-[#111827] rounded-lg p-1 w-fit">
          {[
            { id: 'credits', label: `💰 Credits (${matches.length})` },
            { id: 'deadlines', label: '⏰ Deadlines' },
            { id: 'profile', label: '⚙️ My Profile' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as 'credits' | 'profile' | 'deadlines')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition ${
                activeTab === tab.id ? 'bg-[#10b981] text-white' : 'text-[#6b7280] hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {saveMsg && (
          <div className="bg-[#10b981]/10 border border-[#10b981]/30 text-[#10b981] rounded-lg px-4 py-3 mb-4 text-sm">
            ✅ {saveMsg}
          </div>
        )}

        {/* Credits Tab */}
        {activeTab === 'credits' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold">Your Tax Credits</h2>
              <div className="flex gap-2">
                <button onClick={() => window.print()} className="btn-secondary text-sm py-2 px-4 no-print">
                  🖨️ Export for CPA
                </button>
              </div>
            </div>

            {matches.length === 0 && (
              <div className="card text-center py-8">
                <p className="text-[#9ca3af]">No profile set up yet. Go to My Profile to get started.</p>
                <button onClick={() => setActiveTab('profile')} className="btn-primary mt-4">Set Up Profile</button>
              </div>
            )}

            {matches.map(m => (
              <div key={m.credit.id} className="card cursor-pointer" onClick={() => setExpandedCredit(expandedCredit === m.credit.id ? null : m.credit.id)}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-bold">{m.credit.name}</h3>
                      <span className="text-xs bg-[#1e293b] text-[#9ca3af] px-2 py-0.5 rounded">{m.credit.citation}</span>
                      {m.credit.commonlyMissed && (
                        <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-0.5 rounded">⚠️ Commonly Missed</span>
                      )}
                    </div>
                    <p className="text-[#9ca3af] text-sm">{m.reason}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="text-[#10b981] font-bold text-xl">~${m.estimatedAmount.toLocaleString()}</div>
                    <div className={`text-xs confidence-${m.confidence}`}>
                      {m.confidence === 'high' ? '✅ High' : m.confidence === 'medium' ? '⚡ Medium' : '💡 Low'} confidence
                    </div>
                  </div>
                </div>
                {expandedCredit === m.credit.id && (
                  <div className="mt-4 pt-4 border-t border-[#1e293b] space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-[#f59e0b] mb-2">📋 Action Items</h4>
                      <ul className="space-y-1.5">
                        {m.actionItems.map((item, i) => (
                          <li key={i} className="text-sm text-[#9ca3af] flex gap-2">
                            <span className="text-[#10b981]">→</span>{item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#f59e0b] mb-2">📄 Documentation Required</h4>
                      <ul className="space-y-1">
                        {m.credit.documentationRequired.map((doc, i) => (
                          <li key={i} className="text-sm text-[#9ca3af] flex gap-2"><span>□</span>{doc}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-sm">
                      <span className="text-[#6b7280]">Filing Deadline: </span>
                      <span className="text-white">{m.credit.filingDeadline}</span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Deadlines Tab */}
        {activeTab === 'deadlines' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Filing Deadlines</h2>
            <div className="space-y-3">
              {deadlines.map((d, i) => (
                <div key={i} className={`card flex items-center justify-between gap-4 ${d.urgent ? 'border-[#ef4444]/30' : ''}`}>
                  <div>
                    <h3 className="font-semibold">{d.name}</h3>
                    <p className="text-[#9ca3af] text-sm">{d.desc}</p>
                  </div>
                  <div className={`text-right flex-shrink-0 ${d.urgent ? 'text-[#ef4444]' : 'text-[#f59e0b]'}`}>
                    <div className="font-bold text-lg">{d.daysLeft} days</div>
                    <div className="text-xs">{d.urgent ? '🔴 URGENT' : '🟡 Upcoming'}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div>
            <h2 className="text-xl font-bold mb-4">My Business Profile</h2>
            <div className="card">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="col-span-2">
                  <label className="block text-sm text-[#9ca3af] mb-1.5">State</label>
                  <select className="input-field" value={profile.state} onChange={e => setProfile({...profile, state: e.target.value})}>
                    {US_STATES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Industry</label>
                  <select className="input-field" value={profile.industry} onChange={e => setProfile({...profile, industry: e.target.value})}>
                    {INDUSTRIES.map(i => <option key={i.value} value={i.value}>{i.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Employees</label>
                  <input type="number" className="input-field" value={profile.employees}
                    onChange={e => setProfile({...profile, employees: parseInt(e.target.value) || 0})} />
                </div>
                <div>
                  <label className="block text-sm text-[#9ca3af] mb-1.5">Annual Revenue ($)</label>
                  <input type="number" className="input-field" value={profile.annualRevenue}
                    onChange={e => setProfile({...profile, annualRevenue: parseInt(e.target.value) || 0})} />
                </div>
              </div>

              <p className="text-sm font-semibold mb-3 text-[#9ca3af]">Activities (check all that apply)</p>
              <div className="space-y-3 mb-6">
                {[
                  { key: 'hasRAndD', label: 'Develop/improve products, software, or processes (R&D)' },
                  { key: 'hiredVeterans', label: 'Hired veterans in the past year (WOTC)' },
                  { key: 'hiredExFelons', label: 'Hired ex-felons or people with criminal records (WOTC)' },
                  { key: 'hiredLongTermUnemployed', label: 'Hired long-term unemployed workers (WOTC)' },
                  { key: 'paidHealthInsurance', label: 'Pay at least 50% of employee health insurance premiums' },
                  { key: 'madeCapitalPurchases', label: 'Purchased equipment or software this year' },
                  { key: 'investedInEnergy', label: 'Made energy efficiency improvements to building' },
                  { key: 'hasDisabledAccess', label: 'Made ADA accessibility improvements' },
                  { key: 'paidTraining', label: 'Paid for employee training or certification' },
                ].map(({ key, label }) => (
                  <div key={key} className="flex items-center gap-3 cursor-pointer" onClick={() => setProfile({...profile, [key]: !profile[key as keyof CompanyProfile]})}>
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center flex-shrink-0 ${
                      profile[key as keyof CompanyProfile] ? 'bg-[#10b981] border-[#10b981]' : 'border-[#374151]'
                    }`}>
                      {profile[key as keyof CompanyProfile] && <span className="text-white text-xs font-bold">✓</span>}
                    </div>
                    <label className="text-sm cursor-pointer">{label}</label>
                  </div>
                ))}
                {profile.madeCapitalPurchases && (
                  <div className="pl-8">
                    <label className="block text-sm text-[#9ca3af] mb-1">Equipment/software purchase amount ($)</label>
                    <input type="number" className="input-field" value={profile.capitalPurchaseAmount}
                      onChange={e => setProfile({...profile, capitalPurchaseAmount: parseInt(e.target.value) || 0})} />
                  </div>
                )}
              </div>

              <button onClick={saveProfile} className="btn-primary w-full" disabled={saving}>
                {saving ? 'Saving...' : '💾 Save Profile & Update Credits →'}
              </button>
            </div>
          </div>
        )}

        {savedCredits.length > 0 && (
          <div className="mt-8 text-sm text-[#6b7280] text-center">
            Profile last updated {new Date(savedCredits[0]?.created_at).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  )
}
