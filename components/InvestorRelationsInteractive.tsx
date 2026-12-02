'use client'

import { useState } from 'react'
import { FileText } from 'lucide-react'
import { InvestorEnquiryForm } from './InvestorEnquiryForm'

const BRIEF_OPTIONS = [
  'UTEDECO Global Corporate Profile',
  'Investment & Due Diligence Brief',
  'Joint-Venture & Cooperative Framework',
  'Abuja Residential & Corridor Market Overview',
]

export function InvestorRelationsInteractive() {
  const [selectedBrief, setSelectedBrief] = useState('')

  return (
    <div id="investor-enquiry" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
      <div className="lg:col-span-4 space-y-4">
        <div className="bg-card border border-border rounded-lg p-6 space-y-4">
          <h3 className="font-display text-lg font-semibold text-foreground">
            Select a Document Brief
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Choose a briefing pack to attach to your request, or leave blank for a general consultation.
          </p>
          <div className="space-y-2.5">
            {BRIEF_OPTIONS.map((brief) => {
              const active = selectedBrief === brief
              return (
                <button
                  key={brief}
                  type="button"
                  onClick={() => setSelectedBrief(active ? '' : brief)}
                  className={`w-full text-left px-4 py-3 rounded-md border text-sm font-medium flex items-center gap-2.5 transition-colors ${
                    active
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-background text-foreground border-border hover:border-primary/60'
                  }`}
                >
                  <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{brief}</span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="lg:col-span-8">
        <InvestorEnquiryForm selectedBrief={selectedBrief} />
      </div>
    </div>
  )
}
