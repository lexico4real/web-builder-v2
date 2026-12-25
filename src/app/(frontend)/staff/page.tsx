import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { Media } from '@/components/Media'

export const metadata: Metadata = {
  title: 'Our Staff',
  description: 'Meet the dedicated people who make our school community exceptional.',
}

export default async function StaffPage() {
  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'staff',
    depth: 2,
    limit: 100,
    pagination: false,
    sort: 'displayOrder',
  })

  const staff = result.docs

  return (
    <main>
      <section className="border-b bg-muted/40 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
              Our People
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-school-primary md:text-6xl">
              Meet Our Dedicated Team
            </h1>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Our staff are passionate educators and professionals committed to helping every
              student learn, grow, and succeed.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          {staff.length === 0 ? (
            <div className="py-20 text-center">
              <h2 className="text-2xl font-bold text-school-primary">Staff profiles coming soon</h2>

              <p className="mt-3 text-muted-foreground">Please check back soon to meet our team.</p>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {staff.map((member) => {
                const photo = member.photo && typeof member.photo === 'object' ? member.photo : null

                return (
                  <article
                    key={member.id}
                    className="group overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-lg"
                  >
                    {photo ? (
                      <div className="overflow-hidden">
                        <Media
                          resource={photo}
                          imgClassName="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-square items-center justify-center bg-muted">
                        <span className="text-4xl font-bold text-school-primary/40">
                          {member.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}

                    <div className="p-6">
                      <h2 className="text-xl font-bold text-school-primary">{member.name}</h2>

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
          )}
        </div>
      </section>
    </main>
  )
}
