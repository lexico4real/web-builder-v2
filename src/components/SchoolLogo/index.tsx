'use client'

import React from 'react'

import { Media } from '@/components/Media'
import { useSchool } from '@/providers/SchoolProvider'
import { getSchoolInitials } from '@/utilities/school/getSchoolInitials'

type SchoolLogoProps = {
  className?: string
  imageClassName?: string
  showName?: boolean
}

export const SchoolLogo: React.FC<SchoolLogoProps> = ({
  className,
  imageClassName,
  showName = true,
}) => {
  const school = useSchool()

  const schoolName = school.schoolName || 'School'
  const displayName = school.shortName || schoolName

  const hasLogo = school.logo && typeof school.logo === 'object'

  return (
    <div className={className}>
      {hasLogo ? (
        <Media
          resource={school.logo}
          imgClassName={imageClassName || 'h-12 w-auto object-contain'}
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-school-primary text-sm font-bold text-white"
        >
          {getSchoolInitials(schoolName)}
        </span>
      )}

      {showName && (
        <span className="font-semibold text-school-primary">{displayName}</span>
      )}
    </div>
  )
}
