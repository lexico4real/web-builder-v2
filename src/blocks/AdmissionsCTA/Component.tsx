import React from 'react'

import type { AdmissionsCTABlock as AdmissionsCTABlockProps } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

export const AdmissionsCTABlock: React.FC<AdmissionsCTABlockProps> = ({
  eyebrow,
  title,
  description,
  links,
  backgroundImage,
}) => {
  const hasBackgroundImage =
    backgroundImage && typeof backgroundImage === 'object'

  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28">
      {hasBackgroundImage ? (
        <div className="absolute inset-0 -z-10">
          <Media
            resource={backgroundImage}
            imgClassName="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-school-primary/85" />
        </div>
      ) : (
        <div className="absolute inset-0 -z-10 bg-school-primary" />
      )}

      <div className="container relative">
        <div className="mx-auto max-w-3xl text-center text-white">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-accent">
              {eyebrow}
            </p>
          )}

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {title}
          </h2>

          {description && (
            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/80 md:text-lg">
              {description}
            </p>
          )}

          {Array.isArray(links) && links.length > 0 && (
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              {links.map(({ link }, index) => (
                <CMSLink
                  key={index}
                  {...link}
                  className={
                    index === 0
                      ? 'bg-school-accent text-school-primary hover:opacity-90'
                      : 'border border-white/40 bg-transparent text-white hover:bg-white hover:text-school-primary'
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}