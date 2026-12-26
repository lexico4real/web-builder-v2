import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const MediumImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <section className="py-8 sm:py-10 lg:py-12">
      <div className="container mb-8 sm:mb-10">
        <div className="max-w-4xl">
          {richText && (
            <RichText
              className="mb-6 [&_h1]:text-[clamp(2rem,5vw,3.75rem)] [&_h1]:leading-[1.1] [&_h1]:tracking-tight [&_h1]:break-words"
              data={richText}
              enableGutter={false}
            />
          )}

          {Array.isArray(links) && links.length > 0 && (
            <ul className="flex flex-wrap gap-3 sm:gap-4">
              {links.map(({ link }, i) => (
                <li key={i} className="max-w-full">
                  <CMSLink {...link} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {media && typeof media === 'object' && (
        <div className="container">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl">
            <Media
              imgClassName="block aspect-[16/10] w-full object-cover sm:aspect-[16/9]"
              priority
              resource={media}
            />
          </div>

          {media.caption && (
            <div className="mt-3 text-sm sm:mt-4">
              <RichText data={media.caption} enableGutter={false} />
            </div>
          )}
        </div>
      )}
    </section>
  )
}
