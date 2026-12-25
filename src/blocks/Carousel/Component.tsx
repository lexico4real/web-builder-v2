'use client'

import React, { useCallback, useEffect, useRef, useState } from 'react'

import { Media } from '@/components/Media'
import { CMSLink } from '@/components/Link'

import type { Carousel as CarouselProps } from '@/payload-types'

type Props = CarouselProps

export const CarouselBlock: React.FC<Props> = ({
  slides,
  autoplay = true,
  autoplayInterval = 5000,
  showArrows = true,
  showDots = true,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false)

  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  const slideCount = slides?.length ?? 0

  const goToNext = useCallback(() => {
    if (slideCount <= 1) return

    setCurrentIndex((current) => (current + 1) % slideCount)
  }, [slideCount])

  const goToPrevious = useCallback(() => {
    if (slideCount <= 1) return

    setCurrentIndex((current) => (current - 1 + slideCount) % slideCount)
  }, [slideCount])

  const goToSlide = useCallback(
    (index: number) => {
      if (index < 0 || index >= slideCount) return

      setCurrentIndex(index)
    },
    [slideCount],
  )

  /*
   * Respect the user's operating-system motion preference.
   */
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updatePreference = () => {
      setPrefersReducedMotion(mediaQuery.matches)
    }

    updatePreference()

    mediaQuery.addEventListener('change', updatePreference)

    return () => {
      mediaQuery.removeEventListener('change', updatePreference)
    }
  }, [])

  /*
   * Pause autoplay while the browser tab is hidden.
   */
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPaused(document.hidden)
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  /*
   * Autoplay.
   */
  useEffect(() => {
    if (!autoplay || slideCount <= 1 || isPaused || prefersReducedMotion) {
      return
    }

    const interval = window.setInterval(goToNext, autoplayInterval || 5000)

    return () => {
      window.clearInterval(interval)
    }
  }, [autoplay, autoplayInterval, slideCount, isPaused, prefersReducedMotion, goToNext])

  /*
   * Keyboard navigation.
   */
  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (slideCount <= 1) return

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault()
        goToPrevious()
        break

      case 'ArrowRight':
        event.preventDefault()
        goToNext()
        break

      case 'Home':
        event.preventDefault()
        goToSlide(0)
        break

      case 'End':
        event.preventDefault()
        goToSlide(slideCount - 1)
        break
    }
  }

  /*
   * Touch/swipe navigation.
   */
  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null
    touchEndX.current = null

    setIsPaused(true)
  }

  const handleTouchMove = (event: React.TouchEvent) => {
    touchEndX.current = event.changedTouches[0]?.clientX ?? null
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null || slideCount <= 1) {
      setIsPaused(false)
      return
    }

    const distance = touchStartX.current - touchEndX.current
    const minimumSwipeDistance = 50

    if (Math.abs(distance) >= minimumSwipeDistance) {
      if (distance > 0) {
        goToNext()
      } else {
        goToPrevious()
      }
    }

    touchStartX.current = null
    touchEndX.current = null

    setIsPaused(false)
  }

  if (!slides?.length) {
    return null
  }

  /*
   * Protect against stale currentIndex when the number of slides changes.
   *
   * We deliberately do not use an effect/setState here because React
   * warns against synchronous state updates inside effects.
   */
  const safeCurrentIndex = Math.min(currentIndex, slideCount - 1)

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Image carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full overflow-hidden rounded-[1rem] outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <div className="relative aspect-[16/9] min-h-[360px] w-full md:min-h-[520px]">
        {slides.map((slide, index) => {
          const isActive = index === safeCurrentIndex

          return (
            <div
              key={slide.id ?? index}
              role="group"
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${slideCount}`}
              aria-hidden={!isActive}
              className={[
                'absolute inset-0',
                isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0',
                'transition-opacity duration-700',
                prefersReducedMotion ? 'duration-0' : '',
              ].join(' ')}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                <Media
                  resource={slide.image}
                  fill
                  priority={index === 0}
                  imgClassName="object-cover"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40" />

              {/* Slide content */}
              {(slide.title || slide.description || slide.link) && (
                <div className="relative z-10 flex min-h-[360px] items-end md:min-h-[520px]">
                  <div className="container pb-12 md:pb-16">
                    <div className="max-w-2xl text-white">
                      {slide.title && (
                        <h2 className="mb-4 text-3xl font-bold md:text-5xl">{slide.title}</h2>
                      )}

                      {slide.description && (
                        <p className="mb-6 max-w-xl text-base md:text-lg">{slide.description}</p>
                      )}

                      {slide.link && <CMSLink {...slide.link} />}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {/* Navigation arrows */}
        {showArrows && slideCount > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous slide"
              className="absolute left-4 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-2xl text-white backdrop-blur-sm transition hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white"
            >
              ‹
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="absolute right-4 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-2xl text-white backdrop-blur-sm transition hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white"
            >
              ›
            </button>
          </>
        )}

        {/* Pagination dots */}
        {showDots && slideCount > 1 && (
          <div
            className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-2"
            role="tablist"
            aria-label="Carousel slides"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.id ?? index}
                type="button"
                role="tab"
                aria-label={`Go to slide ${index + 1}`}
                aria-selected={index === safeCurrentIndex}
                onClick={() => goToSlide(index)}
                className={[
                  'h-2.5 rounded-full transition',
                  index === safeCurrentIndex
                    ? 'w-7 bg-white'
                    : 'w-2.5 bg-white/50 hover:bg-white/75',
                ].join(' ')}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
