import type { Metadata } from 'next'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'
// import { generateMeta } from '@/utilities/generateMeta'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import Link from 'next/link'
// import { notFound } from 'next/navigation'
import React, { cache } from 'react'
import { ArrowLeft, Check } from 'lucide-react'

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export async function generateStaticParams() {
  const payload = await getPayload({
    config: configPromise,
  })

  const programs = await payload.find({
    collection: 'programs',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  return programs.docs.map(({ slug }) => ({
    slug,
  }))
}

export default async function ProgramPage({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise

  const decodedSlug = decodeURIComponent(slug)
  const url = `/programs/${decodedSlug}`

  const program = await queryProgramBySlug({
    slug: decodedSlug,
  })

  if (!program) {
    return <PayloadRedirects url={url} />
  }

  const image = program.image && typeof program.image === 'object' ? program.image : null

  return (
    <main>
      {draft && <LivePreviewListener />}

      <PayloadRedirects disableNotFound url={url} />

      <section className="border-b bg-muted/40 py-12 md:py-20">
        <div className="container">
          <Link
            href="/programs"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Programs
          </Link>

          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
              Academic Program
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-school-primary md:text-6xl">
              {program.name}
            </h1>

            {program.ageRange && (
              <p className="mt-5 text-lg font-medium text-school-secondary">{program.ageRange}</p>
            )}

            <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
              {program.description}
            </p>
          </div>
        </div>
      </section>

      {image && (
        <section className="py-8 md:py-12">
          <div className="container">
            <div className="overflow-hidden rounded-3xl">
              <Media resource={image} imgClassName="aspect-[16/8] w-full object-cover" />
            </div>
          </div>
        </section>
      )}

      <section className="py-12 md:py-20">
        <div className="container">
          <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
            <div>
              {program.curriculum && (
                <>
                  <h2 className="mb-6 text-3xl font-bold tracking-tight text-school-primary">
                    Curriculum
                  </h2>

                  <RichText data={program.curriculum} enableGutter={false} />
                </>
              )}
            </div>

            {program.features && program.features.length > 0 && (
              <aside className="rounded-2xl border border-border bg-muted/30 p-7">
                <h2 className="mb-6 text-xl font-bold text-school-primary">Program Highlights</h2>

                <ul className="space-y-4">
                  {program.features.map((item, index) => (
                    <li
                      key={item.id || index}
                      className="flex gap-3 text-sm leading-6 text-muted-foreground"
                    >
                      <Check className="mt-1 h-4 w-4 shrink-0 text-school-secondary" />

                      <span>{item.feature}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  const decodedSlug = decodeURIComponent(slug)

  const program = await queryProgramBySlug({
    slug: decodedSlug,
  })

  if (!program) {
    return {}
  }

  return {
    title: program.name,
    description: program.description || undefined,
  }
}

const queryProgramBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'programs',
    draft,
    depth: 2,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
