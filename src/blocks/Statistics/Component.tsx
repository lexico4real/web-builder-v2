import React from 'react'

import type { StatisticsBlock as StatisticsBlockProps } from '@/payload-types'

export const StatisticsBlock: React.FC<StatisticsBlockProps> = ({ items }) => {
  if (!items?.length) {
    return null
  }

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-2 divide-x divide-y md:grid-cols-4">
          {items.map((item, index) => (
            <div
              className="flex min-h-36 flex-col items-center justify-center px-4 text-center"
              key={item.id || index}
            >
              <span className="text-4xl font-bold tracking-tight md:text-5xl">{item.value}</span>

              <span className="mt-3 text-sm font-medium uppercase tracking-[0.16em] opacity-80">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
