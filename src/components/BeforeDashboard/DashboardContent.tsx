'use client'

import Link from 'next/link'
import React from 'react'

type DashboardLink = {
  description: string
  href: string
  title: string
}

type UserRole = 'admin' | 'editor' | 'news_writer' | 'news_editor' | 'news_approver'

type DashboardUser = {
  role?: UserRole
}

type Props = {
  user?: DashboardUser | null
}

const baseClass = 'before-dashboard'

const getStartedLinks: DashboardLink[] = [
  {
    title: 'School Settings',
    description: 'Update your school name, logo, colours, contact details and social media links.',
    href: '/admin/globals/school-settings',
  },
  {
    title: 'Navigation',
    description: 'Manage the main navigation links displayed on your school website.',
    href: '/admin/globals/header',
  },
  {
    title: 'Pages',
    description: 'Create and update the pages that make up your school website.',
    href: '/admin/collections/pages',
  },
  {
    title: 'Media Library',
    description: 'Upload and organise images, documents and other media files.',
    href: '/admin/collections/media',
  },
]

const contentLinks: DashboardLink[] = [
  {
    title: 'Programs',
    description: 'Manage the academic programmes offered by your school.',
    href: '/admin/collections/programs',
  },
  {
    title: 'News',
    description: 'Create and publish school news, announcements and articles.',
    href: '/admin/collections/news',
  },
  {
    title: 'Events',
    description: 'Create and manage school events and important dates.',
    href: '/admin/collections/events',
  },
  {
    title: 'Staff',
    description: 'Manage teachers, administrators and other staff profiles.',
    href: '/admin/collections/staff',
  },
  {
    title: 'Testimonials',
    description: 'Manage testimonials from parents, students, alumni and partners.',
    href: '/admin/collections/testimonials',
  },
]

const adminLinks: DashboardLink[] = [
  {
    title: 'Users',
    description: 'Manage administrators and editors who can access the school website dashboard.',
    href: '/admin/collections/users',
  },
]

export const DashboardContent: React.FC<Props> = ({ user }) => {
  const isAdmin = user?.role === 'admin'

  return (
    <div className={baseClass}>
      <section className={`${baseClass}__hero`}>
        <p className={`${baseClass}__eyebrow`}>School Website Administration</p>

        <h1>Welcome to your school website dashboard</h1>

        <p>
          Manage your school&apos;s website, content and digital presence from one central place.
        </p>
      </section>

      <section className={`${baseClass}__section`}>
        <div className={`${baseClass}__section-header`}>
          <div>
            <h2>Get Started</h2>
            <p>Complete these important areas to keep your website up to date.</p>
          </div>
        </div>

        <div className={`${baseClass}__grid`}>
          {getStartedLinks.map((item) => (
            <Link className={`${baseClass}__card`} href={item.href} key={item.href}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className={`${baseClass}__card-arrow`} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`${baseClass}__section`}>
        <div className={`${baseClass}__section-header`}>
          <div>
            <h2>Manage Content</h2>
            <p>Create, publish and maintain the content displayed on your website.</p>
          </div>
        </div>

        <div className={`${baseClass}__grid`}>
          {contentLinks.map((item) => (
            <Link className={`${baseClass}__card`} href={item.href} key={item.href}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className={`${baseClass}__card-arrow`} aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {isAdmin && (
        <section className={`${baseClass}__section`}>
          <div className={`${baseClass}__section-header`}>
            <div>
              <h2>Administration</h2>
              <p>Manage access to the school website administration system.</p>
            </div>
          </div>

          <div className={`${baseClass}__grid`}>
            {adminLinks.map((item) => (
              <Link className={`${baseClass}__card`} href={item.href} key={item.href}>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className={`${baseClass}__card-arrow`} aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className={`${baseClass}__guide`}>
        <div className={`${baseClass}__guide-content`}>
          <p className={`${baseClass}__eyebrow`}>Quick Guide</p>

          <h2>Recommended setup order</h2>

          <ol>
            <li>
              <strong>Update School Settings</strong>
              <span>Add your school name, logo, colours and contact information.</span>
            </li>

            <li>
              <strong>Configure Navigation</strong>
              <span>Set up the links visitors will use to navigate your website.</span>
            </li>

            <li>
              <strong>Create and Update Pages</strong>
              <span>Build your website using the available page sections and blocks.</span>
            </li>

            <li>
              <strong>Upload Media</strong>
              <span>Add images and documents before using them throughout your website.</span>
            </li>

            <li>
              <strong>Publish School Content</strong>
              <span>Keep programmes, news, events, staff and testimonials up to date.</span>
            </li>
          </ol>
        </div>

        <div className={`${baseClass}__guide-actions`}>
          <Link href="/" target="_blank">
            View Website
            <span aria-hidden="true">↗</span>
          </Link>

          {isAdmin && <Link href="/admin/globals/school-settings">Open School Settings</Link>}
        </div>
      </section>
    </div>
  )
}
