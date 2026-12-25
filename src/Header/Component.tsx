import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import { getSchoolSettings } from '@/utilities/school/getSchoolSettings'
import React from 'react'

export async function Header() {
  const [headerData, schoolSettings] = await Promise.all([
    getCachedGlobal('header', 1)(),
    getSchoolSettings(),
  ])

  return <HeaderClient data={headerData} schoolSettings={schoolSettings} />
}