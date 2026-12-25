import React from 'react'
import {
  BookOpen,
  Building2,
  Dumbbell,
  FlaskConical,
  HeartPulse,
  Monitor,
  Music,
  ShieldCheck,
  Trees,
  Utensils,
} from 'lucide-react'

import type { FacilitiesBlock as FacilitiesBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

const icons = {
  building: Building2,
  bookOpen: BookOpen,
  flask: FlaskConical,
  monitor: Monitor,
  dumbbell: Dumbbell,
  music: Music,
  trees: Trees,
  utensils: Utensils,
  heartPulse: HeartPulse,
  shieldCheck: ShieldCheck,
}

export const FacilitiesBlock: React.FC<FacilitiesBlockProps> = ({
  eyebrow,
  heading,
  description,
  image,
  facilities,
}) => {
  return (
    <section className="bg-muted/40 py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-primary">
              {eyebrow}
            </p>
          )}

          {heading && (
            <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              {heading}
            </h2>
          )}

          {description && (
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{description}</p>
          )}
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="overflow-hidden rounded-2xl">
            {image && typeof image === 'object' && (
              <Media resource={image} imgClassName="aspect-[4/3] w-full object-cover" />
            )}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {facilities?.map((facility, index) => {
              const Icon =
                facility.icon && facility.icon in icons
                  ? icons[facility.icon as keyof typeof icons]
                  : Building2

              return (
                <div
                  key={index}
                  className="rounded-xl border bg-background p-6 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-school-primary/10 p-3 text-school-primary">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="mb-2 text-lg font-semibold text-foreground">{facility.title}</h3>

                  {facility.description && (
                    <p className="text-sm leading-6 text-muted-foreground">
                      {facility.description}
                    </p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
