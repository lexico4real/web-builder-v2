import React from 'react'

import type { GalleryBlock as GalleryBlockProps } from '@/payload-types'

import { Media } from '@/components/Media'

export const GalleryBlock: React.FC<GalleryBlockProps> = ({
  eyebrow,
  heading,
  description,
  images,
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

        {images && images.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {images.map((item, index) => {
              const image = item.image

              if (!image || typeof image !== 'object') {
                return null
              }

              return (
                <figure
                  key={item.id || index}
                  className="group relative overflow-hidden rounded-2xl"
                >
                  <Media
                    resource={image}
                    imgClassName="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {item.caption && (
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-5 pt-16 text-sm font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
