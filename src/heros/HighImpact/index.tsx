'use client'

import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { useHeaderTheme } from '@/providers/HeaderTheme'

export const HighImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  }, [setHeaderTheme])

  return (
    <section
      className="relative overflow-hidden bg-[#0B1F3A] py-16 text-[#F8F6F1] lg:min-h-[80vh] lg:py-20"
      data-theme="dark"
    >
      <div className="container">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="max-w-2xl">
            {richText && (
              <RichText
                className="mb-8 [&_h1]:text-5xl [&_h1]:font-bold [&_h1]:leading-[1.05] md:[&_h1]:text-6xl lg:[&_h1]:text-7xl"
                data={richText}
                enableGutter={false}
              />
            )}

            {Array.isArray(links) && links.length > 0 && (
              <ul className="flex flex-wrap gap-4">
                {links.map(({ link }, i) => (
                  <li key={i}>
                    <CMSLink
                      {...link}
                      className={
                        i === 0
                          ? '!border !border-[#C9A227] !bg-[#C9A227] !text-[#0B1F3A] hover:!border-[#D8B43A] hover:!bg-[#D8B43A] hover:!text-[#0B1F3A]'
                          : '!border !border-[#C9A227] !bg-transparent !text-[#F8F6F1] hover:!bg-[#C9A227] hover:!text-[#0B1F3A]'
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </div>

          {media && typeof media === 'object' && (
            <div className="overflow-hidden rounded-2xl">
              <Media
                imgClassName="aspect-[4/5] w-full object-cover lg:aspect-[4/3]"
                priority
                resource={media}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
