import Link from 'next/link'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import type { Staff as StaffType, FeaturedStaffBlock as FeaturedStaffBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

export const StaffBlock: React.FC<FeaturedStaffBlockProps> = async ({
  eyebrow,
  title,
  description,
  limit,
}) => {
  const payload = await getPayload({
    config: configPromise,
  })

  const staffResult = await payload.find({
    collection: 'staff',
    depth: 1,
    limit: limit ?? 4,
    pagination: false,
    sort: 'displayOrder',
    where: {
      featured: {
        equals: true,
      },
    },
  })

  const staff = staffResult.docs as StaffType[]

  if (staff.length === 0) {
    return null
  }

  return (
    <section className="bg-muted/30 py-20 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
              {eyebrow}
            </p>
          )}

          <h2 className="text-3xl font-bold tracking-tight text-school-primary md:text-5xl">
            {title}
          </h2>

          {description && (
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
              {description}
            </p>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {staff.map((member) => {
            const photo = member.photo && typeof member.photo === 'object' ? member.photo : null

            return (
              <article
                key={member.id}
                className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <Link
                  href={`/staff/${member.slug}`}
                  className="block"
                  aria-label={`View ${member.name}'s profile`}
                >
                  {photo ? (
                    <div className="overflow-hidden">
                      <Media
                        resource={photo}
                        imgClassName="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[4/5] bg-muted" />
                  )}

                  <div className="p-6">
                    <h3 className="text-xl font-bold text-school-primary">{member.name}</h3>

                    <p className="mt-2 font-medium text-school-secondary">{member.role}</p>

                    {member.department && (
                      <p className="mt-1 text-sm text-muted-foreground">{member.department}</p>
                    )}
                  </div>
                </Link>
              </article>
            )
          })}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/staff"
            className="inline-flex items-center font-semibold text-school-primary transition-opacity hover:opacity-70"
          >
            Meet the Full Team
            <span className="ml-2" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
