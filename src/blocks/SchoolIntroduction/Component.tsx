import React from 'react'

import type { SchoolIntroductionBlock as SchoolIntroductionBlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

export const SchoolIntroductionBlock: React.FC<SchoolIntroductionBlockProps> = ({
  description,
  eyebrow,
  enableLink,
  image,
  link,
  title,
}) => {
  return (
    <section>
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="overflow-hidden rounded-2xl">
            {image && typeof image === 'object' && (
              <Media resource={image} imgClassName="aspect-[4/5] w-full object-cover" />
            )}
          </div>

          <div>
            {eyebrow && (
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                {eyebrow}
              </p>
            )}

            <h2 className="max-w-xl text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">{description}</p>

            {enableLink && link && (
              <div className="mt-8">
                <CMSLink {...link} />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
