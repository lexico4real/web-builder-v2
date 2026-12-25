import type { Metadata } from 'next'
import Link from 'next/link'
import React, { cache } from 'react'
import { ArrowLeft, Mail, Phone, Linkedin, Twitter } from 'lucide-react'

import configPromise from '@payload-config'
import { getPayload } from 'payload'

import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export async function generateStaticParams() {
  const payload = await getPayload({
    config: configPromise,
  })

  const staff = await payload.find({
    collection: 'staff',
    limit: 1000,
    pagination: false,
    select: {
      slug: true,
    },
  })

  return staff.docs
    .filter((member) => Boolean(member.slug))
    .map((member) => ({
      slug: member.slug!,
    }))
}

export default async function StaffProfilePage({ params }: Args) {
  const { slug = '' } = await params
  const decodedSlug = decodeURIComponent(slug)

  const member = await queryStaffBySlug({
    slug: decodedSlug,
  })

  if (!member) {
    return (
      <main className="container py-24">
        <Link
          href="/staff"
          className="inline-flex items-center gap-2 text-sm font-semibold text-school-primary hover:opacity-70"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Staff
        </Link>

        <h1 className="mt-8 text-4xl font-bold text-school-primary">Staff member not found</h1>
      </main>
    )
  }

  const photo = member.photo && typeof member.photo === 'object' ? member.photo : null

  return (
    <main>
      <section className="border-b bg-muted/40 py-12 md:py-20">
        <div className="container">
          <Link
            href="/staff"
            className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-school-primary transition-opacity hover:opacity-70"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Staff
          </Link>

          <div className="grid items-center gap-10 lg:grid-cols-[minmax(280px,380px)_1fr]">
            <div>
              {photo ? (
                <div className="overflow-hidden rounded-3xl">
                  <Media resource={photo} imgClassName="aspect-square w-full object-cover" />
                </div>
              ) : (
                <div className="flex aspect-square items-center justify-center rounded-3xl bg-school-primary">
                  <span className="text-8xl font-bold text-white/30">
                    {member.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            <div>
              {member.department && (
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
                  {member.department}
                </p>
              )}

              <h1 className="text-4xl font-bold tracking-tight text-school-primary md:text-6xl">
                {member.name}
              </h1>

              <p className="mt-4 text-xl font-medium text-school-secondary md:text-2xl">
                {member.role}
              </p>

              {(member.email || member.phone) && (
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-school-primary"
                    >
                      <Mail className="h-5 w-5 text-school-secondary" />
                      {member.email}
                    </a>
                  )}

                  {member.phone && (
                    <a
                      href={`tel:${member.phone}`}
                      className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-school-primary"
                    >
                      <Phone className="h-5 w-5 text-school-secondary" />
                      {member.phone}
                    </a>
                  )}
                </div>
              )}

              {(member.socialLinks?.linkedin || member.socialLinks?.twitter) && (
                <div className="mt-6 flex gap-4">
                  {member.socialLinks?.linkedin && (
                    <a
                      href={member.socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="text-school-primary transition-opacity hover:opacity-70"
                    >
                      <Linkedin className="h-5 w-5" />
                    </a>
                  )}

                  {member.socialLinks?.twitter && (
                    <a
                      href={member.socialLinks.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on Twitter`}
                      className="text-school-primary transition-opacity hover:opacity-70"
                    >
                      <Twitter className="h-5 w-5" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {member.bio && (
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="mx-auto max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-school-secondary">
                About
              </p>

              <h2 className="mb-8 text-3xl font-bold text-school-primary">Meet {member.name}</h2>

              <RichText data={member.bio} enableGutter={false} />
            </div>
          </div>
        </section>
      )}
    </main>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = '' } = await params

  const member = await queryStaffBySlug({
    slug: decodeURIComponent(slug),
  })

  if (!member) {
    return {
      title: 'Staff Member Not Found',
    }
  }

  return {
    title: `${member.name} | ${member.role}`,
    description: member.department
      ? `${member.name} is ${member.role} in the ${member.department} department.`
      : `${member.name} is ${member.role}.`,
  }
}

const queryStaffBySlug = cache(async ({ slug }: { slug: string }) => {
  const payload = await getPayload({
    config: configPromise,
  })

  const result = await payload.find({
    collection: 'staff',
    depth: 2,
    limit: 1,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
