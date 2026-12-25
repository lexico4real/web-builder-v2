'use client'

import React from 'react'

import type { SchoolSetting } from '@/payload-types'

import { HeaderThemeProvider } from './HeaderTheme'
import { SchoolProvider } from './SchoolProvider'
import { ThemeProvider } from './Theme'

type ProvidersProps = {
  children: React.ReactNode
  school: SchoolSetting
}

export const Providers: React.FC<ProvidersProps> = ({ children, school }) => {
  return (
    <ThemeProvider>
      <SchoolProvider school={school}>
        <HeaderThemeProvider>{children}</HeaderThemeProvider>
      </SchoolProvider>
    </ThemeProvider>
  )
}