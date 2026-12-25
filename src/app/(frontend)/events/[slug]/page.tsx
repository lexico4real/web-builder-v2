import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { CalendarDays, Clock, MapPin, ArrowLeft, ExternalLink } from 'lucide-react'

import RichText from '@/components/RichText'
import { Media } from '@/components/Media'

type Args = {
  params: Promise<{
    slug: string
  }>
}

export default async function EventPage({ params }: Args) {
  const { slug } = await params

  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'events',
    depth: 2,
    limit: 1,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  const event = result.docs[0]

  if (!event) {
    return notFound()
  }

  const startDate = new Date(event.startDate)
  const endDate = event.endDate ? new Date(event.endDate) : null

  const image = event.heroImage && typeof event.heroImage === 'object' ? event.heroImage : null

  return (
    <main>
      <section className="border-b bg-muted/40 py-12 md:py-20">
        <div className="container">
          <Link
            href="/events"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Events
          </Link>

          <div className="max-w-4xl">
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-school-secondary uppercase">
              School Event
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-school-primary md:text-6xl">
              {event.title}
            </h1>

            <div className="mt-8 flex flex-col gap-4 text-muted-foreground md:flex-row md:flex-wrap md:gap-x-8">
              <div className="flex items-center gap-3">
                <CalendarDays className="h-5 w-5 text-school-secondary" />

                <span>
                  {new Intl.DateTimeFormat('en', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  }).format(startDate)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-school-secondary" />

                <span>
                  {new Intl.DateTimeFormat('en', {
                    hour: 'numeric',
                    minute: '2-digit',
                  }).format(startDate)}

                  {endDate && (
                    <>
                      {' – '}
                      {new Intl.DateTimeFormat('en', {
                        hour: 'numeric',
                        minute: '2-digit',
                      }).format(endDate)}
                    </>
                  )}
                </span>
              </div>

              {event.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-school-secondary" />

                  <span>{event.location}</span>
                </div>
              )}
            </div>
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
          <div className="mx-auto max-w-3xl">
            <RichText data={event.description} enableGutter={false} />

            {event.registrationUrl && (
              <div className="mt-12 border-t pt-8">
                <a
                  href={event.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-school-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Register for this Event
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params

  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'events',
    depth: 1,
    limit: 1,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  const event = result.docs[0]

  if (!event) {
    return {}
  }

  return {
    title: event.meta?.title || event.title,
    description: event.meta?.description || undefined,
  }
}
