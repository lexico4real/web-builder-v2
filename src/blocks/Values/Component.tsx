import React from 'react'
import { Award, BookOpen, Globe, Heart, Lightbulb, Shield, Star, Users } from 'lucide-react'

import type { ValuesBlock as ValuesBlockProps } from '@/payload-types'

const icons = {
  star: Star,
  shield: Shield,
  lightbulb: Lightbulb,
  heart: Heart,
  users: Users,
  globe: Globe,
  award: Award,
  bookOpen: BookOpen,
}

export const ValuesBlock: React.FC<ValuesBlockProps> = ({
  eyebrow,
  heading,
  description,
  values,
}) => {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-primary">
              {eyebrow}
            </p>
          )}

          <h2 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            {heading}
          </h2>

          {description && (
            <p className="mt-6 text-lg leading-8 text-muted-foreground">{description}</p>
          )}
        </div>

        {values && values.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = icons[value.icon as keyof typeof icons] ?? Star

              return (
                <div
                  key={value.id ?? index}
                  className="rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-school-primary/10 text-school-primary">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-bold text-foreground">{value.title}</h3>

                  <p className="mt-3 leading-7 text-muted-foreground">{value.description}</p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
