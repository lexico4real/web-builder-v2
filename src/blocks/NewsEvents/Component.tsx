import type { Event, NewsEventsBlock as NewsEventsBlockProps, News } from '@/payload-types'

import configPromise from '@payload-config'
import { getPayload } from 'payload'
import Link from 'next/link'
import React from 'react'
import { CalendarDays, MapPin, ArrowRight } from 'lucide-react'

import { Media } from '@/components/Media'

export const NewsEventsBlock: React.FC<NewsEventsBlockProps> = async ({
  eyebrow,
  title,
  description,
  newsLimit = 3,
  eventsLimit = 3,
  newsLinkLabel = 'View All News',
  eventsLinkLabel = 'View All Events',
}) => {
  const payload = await getPayload({ config: configPromise })

  const now = new Date()

  const [newsResult, eventsResult] = await Promise.all([
    payload.find({
      collection: 'news',
      depth: 1,
      limit: newsLimit,
      sort: '-publishedAt',
    }),

    payload.find({
      collection: 'events',
      depth: 1,
      limit: eventsLimit,
      sort: 'startDate',
      where: {
        startDate: {
          greater_than_equal: now.toISOString(),
        },
      },
    }),
  ])

  const news = newsResult.docs as News[]
  const events = eventsResult.docs as Event[]

  return (
    <section className="bg-muted/40 py-16 md:py-24">
      <div className="container">
        <div className="mb-12 max-w-3xl">
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-school-primary">
              {eyebrow}
            </p>
          )}

          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>

          {description && (
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>
          )}
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* NEWS */}
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold md:text-3xl">Latest News</h3>

              <Link
                href="/news"
                className="inline-flex items-center gap-2 text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
              >
                {newsLinkLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {news.length > 0 ? (
              <div className="grid gap-6">
                {news.map((post) => (
                  <NewsCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
                No news articles have been published yet.
              </div>
            )}
          </div>

          {/* EVENTS */}
          <div>
            <div className="mb-6 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold md:text-3xl">Upcoming Events</h3>

              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
              >
                {eventsLinkLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {events.length > 0 ? (
              <div className="grid gap-6">
                {events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
                No upcoming events have been scheduled yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

const NewsCard: React.FC<{ post: News }> = ({ post }) => {
  const image =
    post.heroImage && typeof post.heroImage === 'object'
      ? post.heroImage
      : post.meta?.image && typeof post.meta.image === 'object'
        ? post.meta.image
        : null

  return (
    <Link
      href={`/news/${post.slug}`}
      className="group grid gap-4 rounded-2xl border bg-background p-4 transition-all hover:-translate-y-1 hover:shadow-lg sm:grid-cols-[180px_1fr]"
    >
      {image && (
        <div className="overflow-hidden rounded-xl">
          <Media
            resource={image}
            imgClassName="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-col justify-center">
        {post.publishedAt && (
          <p className="mb-2 text-sm text-muted-foreground">
            {new Intl.DateTimeFormat('en', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            }).format(new Date(post.publishedAt))}
          </p>
        )}

        <h4 className="text-lg font-bold leading-snug transition-colors group-hover:text-school-primary">
          {post.title}
        </h4>

        {post.meta?.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {post.meta.description}
          </p>
        )}
      </div>
    </Link>
  )
}

const EventCard: React.FC<{ event: Event }> = ({ event }) => {
  const startDate = new Date(event.startDate)

  const image = event.heroImage && typeof event.heroImage === 'object' ? event.heroImage : null

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group flex gap-5 rounded-2xl border bg-background p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl bg-school-primary text-white">
        <span className="text-xs font-semibold uppercase">
          {new Intl.DateTimeFormat('en', {
            month: 'short',
          }).format(startDate)}
        </span>

        <span className="text-3xl font-bold leading-none">
          {new Intl.DateTimeFormat('en', {
            day: 'numeric',
          }).format(startDate)}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="text-lg font-bold leading-snug transition-colors group-hover:text-school-primary">
          {event.title}
        </h4>

        <div className="mt-3 space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 shrink-0 text-school-primary" />

            <span>
              {new Intl.DateTimeFormat('en', {
                weekday: 'short',
                hour: 'numeric',
                minute: '2-digit',
              }).format(startDate)}
            </span>
          </div>

          {event.location && (
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 shrink-0 text-school-primary" />

              <span className="line-clamp-2">{event.location}</span>
            </div>
          )}
        </div>
      </div>

      {image && (
        <div className="hidden h-28 w-40 shrink-0 overflow-hidden rounded-xl sm:block md:h-32 md:w-48">
          <Media
            resource={image}
            imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}
    </Link>
  )
}
