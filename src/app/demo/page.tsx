'use client'

import Link from 'next/link'
import { discoverCredits, calculateTotalEstimated, getHighConfidenceTotal, type CompanyProfile } from '@/lib/credits-engine'

const DEMO_PROFILE: CompanyProfile = {
  industry: 'technology',
  state: 'CA',
  employees: 22,
  annualRevenue: 1800000,
  hasRAndD: true,
  hiredVeterans: true,
  hiredExFelons: false,
  hiredLongTermUnemployed: false,
  paidHealthInsurance: true,
  madeCapitalPurchases: true,
  capitalPurchaseAmount: 85000,
  investedInEnergy: false,
  hasDisabledAccess: true,
  paidTraining: true,
  isStartup: false,
  yearsInBusiness: 4,
}

export default function DemoPage() {
  const matches = discoverCredits(DEMO_PROFILE)
  const total = calculateTotalEstimated(matches)
  const highConf = getHighConfidenceTotal(matches)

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
            <span className="text-[#f59e0b] text-sm font-medium">📊 Live Demo — TechFlow Solutions</span>
            <Link href="/discover" className="btn-primary text-sm">Discover My Credits →</Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Demo Banner */}
        <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/30 rounded-xl px-6 py-4 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#f59e0b] font-semibold">📊 Demo Profile: TechFlow Solutions</p>
              <p className="text-[#9ca3af] text-sm">CA-based software company • 22 employees • $1.8M revenue • Conducts R&D • Hired veterans</p>
            </div>
            <Link href="/discover" className="text-[#10b981] text-sm hover:underline">Use my own profile →</Link>
          </div>
        </div>

        {/* Summary */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="card text-center">
            <p className="text-3xl font-extrabold text-[#10b981]">${total.toLocaleString()}</p>
            <p className="text-[#9ca3af] text-sm mt-1">Total Estimated Credits</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-extrabold text-white">${highConf.toLocaleString()}</p>
            <p className="text-[#9ca3af] text-sm mt-1">High-Confidence Amount</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-extrabold text-[#f59e0b]">{matches.length}</p>
            <p className="text-[#9ca3af] text-sm mt-1">Credits Identified</p>
          </div>
          <div className="card text-center">
            <p className="text-3xl font-extrabold text-white">
              {matches.filter(m => m.credit.commonlyMissed).length}
            </p>
            <p className="text-[#9ca3af] text-sm mt-1">Commonly Missed</p>
          </div>
        </div>

        {/* Prior Year Alert */}
        <div className="card border-[#ef4444]/30 bg-[#ef4444]/5 mb-8">
          <div className="flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <h3 className="font-bold text-[#ef4444] mb-1">3 Prior Tax Years Still Open</h3>
              <p className="text-[#9ca3af] text-sm">
                The R&D credit (IRC § 41) can be claimed retroactively for 3 years via amended returns. 
                For TechFlow, this means an additional <strong className="text-white">~$115,000</strong> in 2023 and 2024 credits may still be available. 
                File Form 3115 before April 15 to protect this window.
              </p>
            </div>
          </div>
        </div>

        {/* Credit List */}
        <h2 className="text-2xl font-bold mb-4">Identified Credits — {matches.length} Found</h2>
        <div className="space-y-4 mb-8">
          {matches.map(m => (
            <div key={m.credit.id} className="card">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-bold">{m.credit.name}</h3>
                    <span className="text-xs bg-[#1e293b] text-[#9ca3af] px-2 py-0.5 rounded">{m.credit.citation}</span>
                    {m.credit.commonlyMissed && (
                      <span className="text-xs bg-[#f59e0b]/20 text-[#f59e0b] px-2 py-0.5 rounded">⚠️ Commonly Missed</span>
                    )}
                    <span className="text-xs capitalize bg-[#1e293b] text-[#6b7280] px-2 py-0.5 rounded">
                      {m.credit.difficulty} complexity
                    </span>
                  </div>
                  <p className="text-[#9ca3af] text-sm mb-3">{m.reason}</p>
                  <div className="space-y-1">
                    <p className="text-xs text-[#6b7280] font-semibold uppercase tracking-wide">Action Items</p>
                    {m.actionItems.slice(0, 2).map((item, i) => (
                      <p key={i} className="text-sm text-[#9ca3af] flex gap-2">
                        <span className="text-[#10b981]">→</span>{item}
                      </p>
                    ))}
                    {m.actionItems.length > 2 && (
                      <p className="text-xs text-[#6b7280]">+{m.actionItems.length - 2} more action items</p>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-[#10b981] font-extrabold text-xl">
                    ~${m.estimatedAmount.toLocaleString()}
                  </div>
                  <div className={`text-xs font-medium mt-1 confidence-${m.confidence}`}>
                    {m.confidence === 'high' ? '✅ High' : m.confidence === 'medium' ? '⚡ Medium' : '💡 Low'}
                  </div>
                  <div className="mt-2">
                    <p className="text-xs text-[#6b7280]">Deadline:</p>
                    <p className="text-xs text-white">{m.credit.filingDeadline.split(';')[0]}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CPA Export Section */}
        <div className="card border-[#10b981]/30 bg-[#10b981]/5 text-center">
          <h3 className="text-xl font-bold mb-2">📋 CPA-Ready Summary Report</h3>
          <p className="text-[#9ca3af] mb-4">
            This report includes all {matches.length} credits with statutory citations, documentation checklists, 
            and estimated values. Print it and bring it to your accountant — instead of paying them $200/hr to research it themselves.
          </p>
          <div className="flex gap-3 justify-center">
            <button onClick={() => typeof window !== 'undefined' && window.print()} className="btn-primary">
              🖨️ Print Full Report
            </button>
            <Link href="/login" className="btn-secondary">
              📁 Save & Track Deadlines
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
