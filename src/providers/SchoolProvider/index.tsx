'use client'

import type { SchoolSetting } from '@/payload-types'
import React from 'react'

import { SchoolContext } from './context'

type Props = {
  children: React.ReactNode
  school: SchoolSetting
}

export const SchoolProvider: React.FC<Props> = ({ children, school }) => {
  return <SchoolContext.Provider value={school}>{children}</SchoolContext.Provider>
}

export { useSchool } from './context'
