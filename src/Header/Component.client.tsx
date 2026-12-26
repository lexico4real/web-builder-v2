'use client'

import type { Header, SchoolSetting } from '@/payload-types'

import { useHeaderTheme } from '@/providers/HeaderTheme'
import { Media } from '@/components/Media'
import { getSchoolInitials } from '@/utilities/school/getSchoolInitials'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect } from 'react'

import { HeaderNav } from './Nav'

interface HeaderClientProps {
  data: Header
  schoolSettings: SchoolSetting
}

export const HeaderClient: React.FC<HeaderClientProps> = ({ data, schoolSettings }) => {
  const { headerTheme, setHeaderTheme } = useHeaderTheme()
  const pathname = usePathname()

  useEffect(() => {
    setHeaderTheme(null)
  }, [pathname, setHeaderTheme])

  const hasLogo = schoolSettings.logo && typeof schoolSettings.logo === 'object'

  return (
    <header
      className="container relative z-20"
      {...(headerTheme ? { 'data-theme': headerTheme } : {})}
    >
      <div className="flex min-h-20 items-center justify-between gap-3 py-4 sm:py-5 lg:py-6">
        <Link
          href="/"
          className="flex min-w-0 max-w-[calc(100%-3.5rem)] flex-1 items-center gap-2 sm:gap-3 xl:flex-none"
          aria-label={`Go to ${schoolSettings.schoolName} homepage`}
        >
          {hasLogo ? (
            <Media
              resource={schoolSettings.logo}
              imgClassName="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12 lg:h-14 lg:w-14"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-school-primary text-sm font-bold text-white sm:h-12 sm:w-12 lg:h-14 lg:w-14"
            >
              {getSchoolInitials(schoolSettings.schoolName)}
            </span>
          )}

          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight sm:text-base lg:text-lg">
              {schoolSettings.schoolName}
            </p>

            {schoolSettings.motto && (
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {schoolSettings.motto}
              </p>
            )}
          </div>
        </Link>

        <HeaderNav data={data} />
      </div>
    </header>
  )
}
