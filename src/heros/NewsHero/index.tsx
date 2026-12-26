import { formatDateTime } from 'src/utilities/formatDateTime'
import React from 'react'

import type { News } from '@/payload-types'

import { Media } from '@/components/Media'
import { formatAuthors } from '@/utilities/formatAuthors'

export const NewsHero: React.FC<{
  post: News
}> = ({ post }) => {
  const { categories, heroImage, populatedAuthors, publishedAt, title } = post

  const hasAuthors =
    populatedAuthors && populatedAuthors.length > 0 && formatAuthors(populatedAuthors) !== ''

  return (
    <section className="relative isolate -mt-24 flex min-h-[65svh] items-end overflow-hidden bg-[#0B1F3A] text-white sm:-mt-28 sm:min-h-[70svh] lg:-mt-[10.4rem] lg:min-h-[80vh]">
      {heroImage && typeof heroImage !== 'string' && (
        <div className="absolute inset-0 -z-10">
          <Media fill priority imgClassName="object-cover object-center" resource={heroImage} />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-t from-black/90 via-black/45 to-black/20"
      />

      <div className="container relative z-10 w-full pb-10 pt-36 sm:pb-12 sm:pt-44 lg:pb-16 lg:pt-56">
        <div className="mx-auto max-w-5xl">
          {categories && categories.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-wider sm:mb-6 sm:text-sm">
              {categories.map((category, index) => {
                if (typeof category === 'object' && category !== null) {
                  return (
                    <React.Fragment key={index}>
                      <span>{category.title || 'Untitled category'}</span>
                      {index < categories.length - 1 && <span aria-hidden="true">,</span>}
                    </React.Fragment>
                  )
                }

                return null
              })}
            </div>
          )}

          <h1 className="mb-6 break-words text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[1.05] tracking-tight sm:mb-8">
            {title}
          </h1>

          <div className="flex flex-col gap-4 text-sm sm:flex-row sm:flex-wrap sm:gap-x-12 sm:gap-y-4">
            {hasAuthors && (
              <div className="min-w-0">
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-white/70">
                  Author
                </p>
                <p className="break-words">{formatAuthors(populatedAuthors)}</p>
              </div>
            )}

            {publishedAt && (
              <div>
                <p className="mb-1 text-xs font-medium uppercase tracking-wide text-white/70">
                  Date Published
                </p>
                <time dateTime={publishedAt}>{formatDateTime(publishedAt)}</time>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
