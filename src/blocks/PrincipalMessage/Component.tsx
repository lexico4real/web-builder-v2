import React from 'react'

import type { PrincipalMessageBlock as PrincipalMessageBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const PrincipalMessageBlock: React.FC<PrincipalMessageBlockProps> = ({
  eyebrow,
  heading,
  message,
  name,
  title,
  image,
}) => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          {/* Principal photograph */}
          <div className="relative">
            {image && typeof image === 'object' && (
              <div className="overflow-hidden rounded-2xl">
                <Media resource={image} imgClassName="aspect-[4/5] w-full object-cover" />
              </div>
            )}
          </div>

          {/* Message */}
          <div className="max-w-2xl">
            {eyebrow && (
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-primary">
                {eyebrow}
              </p>
            )}

            {heading && (
              <h2 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                {heading}
              </h2>
            )}

            {message && (
              <RichText
                data={message}
                enableGutter={false}
                className="mb-8 text-muted-foreground [&_p]:mb-4 [&_p]:leading-8"
              />
            )}

            <div className="border-l-4 border-school-primary pl-5">
              <p className="font-semibold text-foreground">{name}</p>

              <p className="mt-1 text-sm text-muted-foreground">{title}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
