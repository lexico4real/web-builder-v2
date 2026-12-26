import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const SchoolImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <section className="relative overflow-hidden bg-school-primary py-10 text-white sm:py-14 lg:py-20">
      <div className="container">
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative z-10 min-w-0 max-w-2xl">
            {richText && (
              <RichText
                className="mb-6 sm:mb-8 [&_h1]:text-[clamp(2.25rem,6vw,4.5rem)] [&_h1]:font-bold [&_h1]:leading-[1.05] [&_h1]:tracking-tight [&_h1]:break-words"
                data={richText}
                enableGutter={false}
              />
            )}

            {Array.isArray(links) && links.length > 0 && (
              <ul className="flex flex-wrap gap-3 sm:gap-4">
                {links.map(({ link }, i) => (
                  <li key={i} className="max-w-full">
                    <CMSLink
                      {...link}
                      className={
                        i === 0
                          ? 'border border-[#C9A227] bg-[#C9A227] text-[#0B1F3A] shadow-sm hover:bg-[#D8B43A] hover:text-[#0B1F3A]'
                          : 'border border-[#C9A227] bg-transparent text-[#F8F6F1] hover:bg-[#C9A227] hover:text-[#0B1F3A]'
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {media && typeof media === 'object' && (
            <div className="relative min-w-0 overflow-hidden rounded-2xl">
              <Media
                resource={media}
                imgClassName="block aspect-[5/4] w-full object-cover sm:aspect-[4/3] lg:aspect-[5/6]"
                priority
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
