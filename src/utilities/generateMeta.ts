import type { Metadata } from 'next'

import type { Media, Page, News, Config } from '../payload-types'

import { mergeOpenGraph } from './mergeOpenGraph'
import { getServerSideURL } from './getURL'
import { getSchoolSettings } from '@/utilities/school/getSchoolSettings'

const getImageURL = (image?: Media | Config['db']['defaultIDType'] | null) => {
  const serverUrl = getServerSideURL()

  let url = ''

  if (image && typeof image === 'object' && 'url' in image) {
    const ogUrl = image.sizes?.og?.url

    url = ogUrl ? serverUrl + ogUrl : serverUrl + image.url
  }

  return url
}

export const generateMeta = async (args: {
  doc: Partial<Page> | Partial<News> | null
}): Promise<Metadata> => {
  const { doc } = args

  const schoolSettings = await getSchoolSettings()
  const schoolName = schoolSettings.shortName || schoolSettings.schoolName
  const ogImage = getImageURL(doc?.meta?.image)

  const title = doc?.meta?.title
    ? `${doc.meta.title} | ${schoolName}`
    : schoolSettings.schoolName

  return {
    description: doc?.meta?.description,
    openGraph: mergeOpenGraph({
      siteName: schoolSettings.schoolName,
      description: doc?.meta?.description || schoolSettings.description || '',
      images: ogImage
        ? [
            {
              url: ogImage,
            },
          ]
        : undefined,
      title,
      url: Array.isArray(doc?.slug) ? doc?.slug.join('/') : '/',
    }),
    title,
  }
}
