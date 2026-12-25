import React from 'react'
import { Eye, Target } from 'lucide-react'

import type { MissionVisionBlock as MissionVisionBlockProps } from '@/payload-types'

export const MissionVisionBlock: React.FC<MissionVisionBlockProps> = ({
  eyebrow,
  heading,
  description,
  missionTitle,
  mission,
  visionTitle,
  vision,
}) => {
  return (
    <section className="py-10 md:py-10">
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

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-school-primary/10 text-school-primary">
              <Target className="h-7 w-7" />
            </div>

            <h3 className="text-2xl font-bold text-foreground">{missionTitle}</h3>

            <p className="mt-5 text-lg leading-8 text-muted-foreground">{mission}</p>
          </div>

          <div className="rounded-2xl border border-border bg-card p-8 md:p-10">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-school-primary/10 text-school-primary">
              <Eye className="h-7 w-7" />
            </div>

            <h3 className="text-2xl font-bold text-foreground">{visionTitle}</h3>

            <p className="mt-5 text-lg leading-8 text-muted-foreground">{vision}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
