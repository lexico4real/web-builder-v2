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
      <div className="flex items-center justify-between py-6 md:py-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label={`Go to ${schoolSettings.schoolName} homepage`}
        >
          {hasLogo ? (
            <Media
              resource={schoolSettings.logo}
              imgClassName="h-12 w-12 object-contain md:h-14 md:w-14"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-school-primary text-sm font-bold text-white md:h-14 md:w-14"
            >
              {getSchoolInitials(schoolSettings.schoolName)}
            </span>
          )}

          <div className="min-w-0">
            <p className="truncate text-base font-bold leading-tight md:text-lg">
              {schoolSettings.schoolName}
            </p>

            {schoolSettings.motto && (
              <p className="truncate text-xs text-muted-foreground md:text-sm">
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
