'use client'

import type { SchoolSetting } from '@/payload-types'
import { createContext, useContext } from 'react'

type SchoolContextType = SchoolSetting | null

export const SchoolContext = createContext<SchoolContextType>(null)

export const useSchool = () => {
  const context = useContext(SchoolContext)

  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider')
  }

  return context
}
