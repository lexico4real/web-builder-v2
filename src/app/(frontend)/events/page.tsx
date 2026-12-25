import Link from 'next/link'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { CalendarDays, Clock, MapPin, ArrowRight } from 'lucide-react'

import { Media } from '@/components/Media'

export default async function EventsPage() {
  const payload = await getPayload({
    config: configPromise,
  })

  const now = new Date().toISOString()

  const upcomingEvents = await payload.find({
    collection: 'events',
    depth: 2,
    limit: 100,
    sort: 'startDate',
    where: {
      startDate: {
        greater_than_equal: now,
      },
    },
  })

  return (
    <main>
      <section className="border-b bg-muted/40 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-school-secondary uppercase">
              What&apos;s Happening
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-school-primary md:text-6xl">
              Upcoming Events
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Discover upcoming school events, activities, celebrations, and opportunities to
              connect with our community.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          {upcomingEvents.docs.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.docs.map((event) => {
                const startDate = new Date(event.startDate)

                const image =
                  event.heroImage && typeof event.heroImage === 'object' ? event.heroImage : null

                return (
                  <Link
                    key={event.id}
                    href={`/events/${event.slug}`}
                    className="group overflow-hidden rounded-2xl border bg-background transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {image && (
                      <div className="overflow-hidden">
                        <Media
                          resource={image}
                          imgClassName="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}

                    <div className="p-6">
                      <div className="mb-5 flex items-center gap-3">
                        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-school-primary text-white">
                          <span className="text-xs font-semibold uppercase">
                            {new Intl.DateTimeFormat('en', {
                              month: 'short',
                            }).format(startDate)}
                          </span>

                          <span className="text-2xl font-bold leading-none">
                            {new Intl.DateTimeFormat('en', {
                              day: 'numeric',
                            }).format(startDate)}
                          </span>
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-medium text-muted-foreground">
                            {new Intl.DateTimeFormat('en', {
                              weekday: 'long',
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric',
                            }).format(startDate)}
                          </p>
                        </div>
                      </div>

                      <h2 className="text-xl font-bold leading-snug text-school-primary transition-colors group-hover:text-school-secondary">
                        {event.title}
                      </h2>

                      <div className="mt-5 space-y-3 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 shrink-0 text-school-secondary" />

                          <span>
                            {new Intl.DateTimeFormat('en', {
                              hour: 'numeric',
                              minute: '2-digit',
                            }).format(startDate)}
                          </span>
                        </div>

                        {event.location && (
                          <div className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-school-secondary" />

                            <span>{event.location}</span>
                          </div>
                        )}
                      </div>

                      <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-school-primary">
                        View Event
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed py-20 text-center">
              <CalendarDays className="mx-auto h-12 w-12 text-muted-foreground" />

              <h2 className="mt-5 text-2xl font-bold">No Upcoming Events</h2>

              <p className="mx-auto mt-3 max-w-md text-muted-foreground">
                There are currently no upcoming events scheduled. Please check back soon.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
