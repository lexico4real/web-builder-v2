import type { Metadata } from 'next'

import { PayloadRedirects } from '@/components/PayloadRedirects'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { RenderHero } from '@/heros/RenderHero'
import { LivePreviewListener } from '@/components/LivePreviewListener'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'

export const metadata: Metadata = {
  title: 'Gallery',
  description: 'Explore life, learning, events and memorable moments at our school.',
}

export default async function GalleryPage() {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'pages',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    overrideAccess: draft,
    where: {
      slug: {
        equals: 'gallery',
      },
    },
  })

  const page = result.docs[0]

  if (!page) {
    return <PayloadRedirects url="/gallery" />
  }

  return (
    <article className="pt-16 pb-24">
      {draft && <LivePreviewListener />}

      <PayloadRedirects disableNotFound url="/gallery" />

      <RenderHero {...page.hero} />

      <RenderBlocks blocks={page.layout} />
    </article>
  )
}
