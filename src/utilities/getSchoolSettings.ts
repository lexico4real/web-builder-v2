import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { cache } from 'react'

export const getSchoolSettings = cache(async () => {
  const payload = await getPayload({
    config: configPromise,
  })

  const schoolSettings = await payload.findGlobal({
    slug: 'school-settings',
  })

  return schoolSettings
})