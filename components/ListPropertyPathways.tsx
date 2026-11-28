'use client'

import { useState } from 'react'
import { Building2, Handshake } from 'lucide-react'
import { PropertySubmissionForm } from './PropertySubmissionForm'
import { PartnershipForm } from './PartnershipForm'

export function ListPropertyPathways() {
  const [pathway, setPathway] = useState<'owner' | 'partner'>('owner')

  return (
    <div className="space-y-8">
      <div className="bg-card border border-border rounded-lg p-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setPathway('owner')}
          className={`min-h-[54px] px-4 py-3 rounded-md text-left flex items-center gap-3 transition-colors ${
            pathway === 'owner'
              ? 'bg-primary text-primary-foreground'
              : 'bg-background text-foreground hover:bg-muted'
          }`}
        >
          <Building2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-semibold">Pathway A: Property Owner Submission</p>
            <p
              className={`text-xs ${
                pathway === 'owner' ? 'text-primary-foreground/85' : 'text-muted-foreground'
              }`}
            >
              Submit a residential, commercial, or land asset for verification
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setPathway('partner')}
          className={`min-h-[54px] px-4 py-3 rounded-md text-left flex items-center gap-3 transition-colors ${
            pathway === 'partner'
              ? 'bg-primary text-primary-foreground'
              : 'bg-background text-foreground hover:bg-muted'
          }`}
        >
          <Handshake className="w-5 h-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-display text-sm font-semibold">Pathway B: Agent &amp; Developer Partnership</p>
            <p
              className={`text-xs ${
                pathway === 'partner' ? 'text-primary-foreground/85' : 'text-muted-foreground'
              }`}
            >
              Collaborate as a verified broker, developer, or landowner partner
            </p>
          </div>
        </button>
      </div>

      {pathway === 'owner' ? (
        <PropertySubmissionForm />
      ) : (
        <div className="space-y-4">
          <div className="bg-muted border border-border rounded-lg p-5 text-sm text-foreground leading-relaxed">
            Agents, brokers, developers, and landowners seeking recurring collaboration or joint-venture development mandates can apply below.
          </div>
          <PartnershipForm />
        </div>
      )}
    </div>
  )
}
