'use client'

import React, { useEffect, useState } from 'react'
import type { Header as HeaderType } from '@/payload-types'
import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { Menu, SearchIcon, X } from 'lucide-react'
import { usePathname } from 'next/navigation'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  return (
    <nav aria-label="Main navigation" className="relative flex shrink-0 items-center">
      {/* Desktop navigation */}
      <div className="hidden items-center gap-5 xl:flex">
        {navItems.map(({ link }, i) => (
          <CMSLink
            key={i}
            {...link}
            appearance="link"
            className="whitespace-nowrap font-medium text-foreground transition-colors hover:text-school-primary"
          />
        ))}

        <Link
          href="/search"
          aria-label="Search"
          className="rounded-md p-2 text-foreground transition-colors hover:bg-muted"
        >
          <SearchIcon className="h-5 w-5" />
        </Link>
      </div>

      {/* Mobile and tablet menu button */}
      <button
        type="button"
        className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-school-primary xl:hidden"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
      </button>

      {/* Mobile navigation panel */}
      {isOpen && (
        <div
          id="mobile-primary-navigation"
          className="absolute right-0 top-full z-50 mt-3 w-[min(85vw,22rem)] overflow-hidden rounded-xl border border-border bg-background p-3 shadow-xl xl:hidden"
        >
          <div className="flex flex-col gap-1">
            {navItems.map(({ link }, i) => (
              <CMSLink
                key={i}
                {...link}
                appearance="link"
                className="block rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
              />
            ))}

            <Link
              href="/search"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-muted"
            >
              <SearchIcon className="h-5 w-5" />
              Search
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
