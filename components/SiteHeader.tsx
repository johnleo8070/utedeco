'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/site-config'

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-card/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        <Link
          href="/"
          aria-label="Utedeco Global Home"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-sm whitespace-nowrap"
        >
          <Image
            src={SITE_CONFIG.mark.src}
            alt={SITE_CONFIG.mark.alt}
            width={40}
            height={40}
            priority
            className="h-9 w-9 md:h-10 md:w-10 rounded-md object-cover shrink-0"
          />
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-foreground whitespace-nowrap shrink-0">
            Utedeco Global
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-4 2xl:gap-5"
        >
          {SITE_CONFIG.navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? 'text-primary border-primary'
                    : 'text-foreground/80 border-transparent hover:text-primary hover:border-primary/40'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="hidden xl:flex items-center shrink-0">
          <Link
            href="/contact"
            className="min-h-[40px] inline-flex items-center px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary rounded-md hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0"
          >
            Contact Us
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-border text-foreground hover:bg-muted transition-colors shrink-0"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="xl:hidden bg-card border-t border-border px-4 sm:px-6 py-5 shadow-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {SITE_CONFIG.navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`min-h-[44px] flex items-center px-3 rounded-md text-base font-medium transition-colors ${
                    active
                      ? 'bg-primary/10 text-primary'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="mt-5 pt-4 border-t border-border grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <Link
              href="/properties"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
            >
              Explore Properties
            </Link>
            <Link
              href="/list-your-property"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium border border-border bg-card text-foreground rounded-md hover:border-primary transition-colors"
            >
              List Your Property
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="min-h-[44px] inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium bg-muted text-foreground rounded-md hover:bg-muted/80 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
