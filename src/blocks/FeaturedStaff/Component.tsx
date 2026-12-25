import Link from 'next/link'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { FeaturedStaffBlock as FeaturedStaffBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

export const FeaturedStaffBlock: React.FC<FeaturedStaffBlockProps> = async ({
  eyebrow,
  title,
  description,
  limit,
}) => {
  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'staff',
    depth: 2,
    limit: limit ?? 4,
    pagination: false,
    sort: 'displayOrder',
    where: {
      featured: {
        equals: true,
      },
    },
  })

  const staff = result.docs

  if (staff.length === 0) {
    return null
  }

  return (
    <section className="bg-muted/30 py-20 md:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
              {eyebrow}
            </p>
          )}

          <h2 className="text-4xl font-bold tracking-tight text-school-primary md:text-5xl">
            {title}
          </h2>

          {description && (
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{description}</p>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {staff.map((member) => {
            const photo = member.photo && typeof member.photo === 'object' ? member.photo : null

            return (
              <article
                key={member.id}
                className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {photo ? (
                  <div className="overflow-hidden">
                    <Media
                      resource={photo}
                      imgClassName="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-square items-center justify-center bg-school-primary">
                    <span className="text-5xl font-bold text-white/30">
                      {member.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}

                <div className="p-6">
                  <h3 className="text-xl font-bold text-school-primary">{member.name}</h3>

                  <p className="mt-2 font-medium text-school-secondary">{member.role}</p>

                  {member.department && (
                    <p className="mt-2 text-sm text-muted-foreground">{member.department}</p>
                  )}

                  {member.slug && (
                    <Link
                      href={`/staff/${member.slug}`}
                      className="mt-5 inline-flex text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
                    >
                      View Profile
                      <span className="ml-2" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/staff"
            className="inline-flex items-center rounded-lg bg-school-primary px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Meet Our Full Team
          </Link>
        </div>
      </div>
    </section>
  )
}
