import Link from 'next/link'
import React from 'react'

import type { ProgramsBlock as ProgramsBlockProps, Program } from '@/payload-types'

import { Media } from '@/components/Media'

export const ProgramsBlock: React.FC<ProgramsBlockProps> = ({
  eyebrow,
  title,
  description,
  programs,
}) => {
  const programDocs = programs?.filter(
    (program): program is Program => typeof program === 'object' && program !== null,
  )

  return (
    <section className="bg-background py-10 md:py-10">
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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {programDocs?.map((program) => {
            const image = program.image && typeof program.image === 'object' ? program.image : null

            return (
              <article
                key={program.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                {image ? (
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Media
                      resource={image}
                      imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-muted" />
                )}

                <div className="flex flex-1 flex-col p-6">
                  {program.ageRange && (
                    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-school-secondary">
                      {program.ageRange}
                    </p>
                  )}

                  <h3 className="text-xl font-bold text-school-primary">{program.name}</h3>

                  <p className="mt-3 flex-1 leading-7 text-muted-foreground">
                    {program.description}
                  </p>

                  {program.slug && (
                    <div className="mt-5">
                      <Link
                        href={`/programs/${program.slug}`}
                        className="font-semibold text-school-secondary hover:underline"
                      >
                        Explore Program →
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
