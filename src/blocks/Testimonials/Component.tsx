import React from 'react'
import { Quote, Star } from 'lucide-react'
import { getPayload } from 'payload'

import configPromise from '@payload-config'
import type { Testimonial, TestimonialsBlock as TestimonialsBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

const roleLabels: Record<string, string> = {
  parent: 'Parent',
  student: 'Student',
  alumni: 'Alumni',
  partner: 'School Partner',
}

export const TestimonialsBlock: React.FC<TestimonialsBlockProps> = async ({
  eyebrow,
  title,
  description,
  limit,
}) => {
  const payload = await getPayload({
    config: configPromise,
  })

  const testimonialLimit = limit ?? 3

  const testimonialsResult = await payload.find({
    collection: 'testimonials',
    depth: 1,
    limit: testimonialLimit,
    pagination: false,
    sort: 'displayOrder',
    where: {
      featured: {
        equals: true,
      },
    },
  })

  const testimonials = testimonialsResult.docs as Testimonial[]

  if (testimonials.length === 0) {
    return null
  }

  return (
    <section className="bg-muted/30 py-20 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-accent">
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

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  )
}

const TestimonialCard: React.FC<{
  testimonial: Testimonial
}> = ({ testimonial }) => {
  const rating = 5

  return (
    <article className="flex flex-col rounded-2xl border border-border bg-background p-7 shadow-sm transition-shadow hover:shadow-md">
      <Quote className="mb-6 h-10 w-10 text-school-accent" />

      <blockquote className="flex-1 text-base leading-7 text-muted-foreground">
        “{testimonial.testimonial}”
      </blockquote>

      <div className="mt-6 flex gap-1">
        {Array.from({ length: rating }).map((_, starIndex) => (
          <Star key={starIndex} className="h-4 w-4 fill-school-accent text-school-accent" />
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4 border-t pt-6">
        {testimonial.photo && typeof testimonial.photo === 'object' ? (
          <div className="h-12 w-12 overflow-hidden rounded-full">
            <Media resource={testimonial.photo} imgClassName="h-full w-full object-cover" />
          </div>
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-school-primary text-lg font-semibold text-white">
            {testimonial.name.charAt(0).toUpperCase()}
          </div>
        )}

        <div>
          <p className="font-semibold text-school-primary">{testimonial.name}</p>

          {testimonial.role && (
            <p className="text-sm text-muted-foreground">
              {roleLabels[testimonial.role] ?? testimonial.role}
              {testimonial.organization && ` · ${testimonial.organization}`}
            </p>
          )}
        </div>
      </div>
    </article>
  )
}
