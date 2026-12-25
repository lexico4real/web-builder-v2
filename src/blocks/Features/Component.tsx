import React from 'react'
import { Award, BookOpen, Globe, GraduationCap, Heart, Lightbulb, Star, Users } from 'lucide-react'

import type { FeaturesBlock as FeaturesBlockProps } from '@/payload-types'

const icons = {
  star: Star,
  graduationCap: GraduationCap,
  users: Users,
  heart: Heart,
  bookOpen: BookOpen,
  award: Award,
  globe: Globe,
  lightbulb: Lightbulb,
}

export const FeaturesBlock: React.FC<FeaturesBlockProps> = ({
  eyebrow,
  title,
  description,
  features,
}) => {
  return (
    <section className="bg-school-primary py-20 text-white md:py-28">
      <div className="container">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          {eyebrow && (
            <p className="mb-4 text-sm font-semibold tracking-[0.2em] text-school-accent uppercase">
              {eyebrow}
            </p>
          )}

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>

          {description && <p className="mt-6 text-lg leading-8 text-white/75">{description}</p>}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features?.map((feature, index) => {
            const Icon = icons[feature.icon || 'star'] || Star

            return (
              <article
                key={feature.id || index}
                className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-school-accent text-school-primary">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold">{feature.title}</h3>

                <p className="mt-3 leading-7 text-white/70">{feature.description}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
