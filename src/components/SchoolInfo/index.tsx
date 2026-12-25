'use client'

import { useSchool } from '@/providers/SchoolProvider'

export function SchoolInfo() {
  const school = useSchool()

  return (
    <div className="border border-school-secondary p-6">
      <h2 className="text-2xl font-bold text-school-primary">{school.schoolName}</h2>

      {school.shortName && <p className="mt-2 text-muted-foreground">{school.shortName}</p>}

      {school.motto && (
        <p className="mt-4 font-medium text-school-secondary">&ldquo;{school.motto}&rdquo;</p>
      )}
    </div>
  )
}
