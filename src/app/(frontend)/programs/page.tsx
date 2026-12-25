import type { Metadata } from 'next'
import Link from 'next/link'
import React from 'react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { Media } from '@/components/Media'

export const metadata: Metadata = {
  title: 'Academic Programs',
  description: 'Explore our academic programs and discover the right learning journey.',
}

export default async function ProgramsPage() {
  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'programs',
    depth: 2,
    limit: 100,
    pagination: false,
    sort: 'displayOrder',
  })

  const programs = result.docs

  return (
    <main>
      <section className="border-b bg-muted/40 py-16 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
              Our Academic Programs
            </p>

            <h1 className="text-4xl font-bold tracking-tight text-school-primary md:text-6xl">
              A Learning Journey for Every Stage
            </h1>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Discover our carefully designed academic programs and find the right environment for
              every stage of your child&apos;s education.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container">
          {programs.length === 0 ? (
            <div className="py-20 text-center">
              <h2 className="text-2xl font-bold text-school-primary">Programs coming soon</h2>

              <p className="mt-3 text-muted-foreground">
                Please check back soon to explore our academic programs.
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((program) => {
                const image =
                  program.image && typeof program.image === 'object' ? program.image : null

                return (
                  <article
                    key={program.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-sm transition-shadow hover:shadow-lg"
                  >
                    {image ? (
                      <div className="overflow-hidden">
                        <Media
                          resource={image}
                          imgClassName="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    ) : (
                      <div className="aspect-[16/10] bg-muted" />
                    )}

                    <div className="flex flex-1 flex-col p-7">
                      {program.ageRange && (
                        <p className="mb-3 text-sm font-semibold text-school-secondary">
                          {program.ageRange}
                        </p>
                      )}

                      <h2 className="text-2xl font-bold text-school-primary">{program.name}</h2>

                      <p className="mt-4 flex-1 leading-7 text-muted-foreground">
                        {program.description}
                      </p>

                      {program.slug && (
                        <Link
                          href={`/programs/${program.slug}`}
                          className="mt-6 inline-flex w-fit items-center text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
                        >
                          Explore Program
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
