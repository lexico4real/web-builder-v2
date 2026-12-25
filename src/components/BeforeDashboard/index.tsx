import Link from 'next/link'
import type { ServerProps } from 'payload'
import { getSetupStatus } from './getSetupStatus'

import './index.scss'

const baseClass = 'before-dashboard'

type DashboardLink = {
  description: string
  href: string
  title: string
}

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

type ContentLink = DashboardLink & {
  count: number
}

const BeforeDashboard = async ({ payload, user }: ServerProps) => {
  const setupStatus = await getSetupStatus(payload)

  const completedSetupTasks = setupStatus.filter((item) => item.complete).length

  const setupProgress = Math.round((completedSetupTasks / setupStatus.length) * 100)

  const [programs, news, events, staff, testimonials] = await Promise.all([
    payload.count({
      collection: 'programs',
    }),
    payload.count({
      collection: 'news',
    }),
    payload.count({
      collection: 'events',
    }),
    payload.count({
      collection: 'staff',
    }),
    payload.count({
      collection: 'testimonials',
    }),
  ])

  const contentLinks: ContentLink[] = [
    {
      title: 'Programs',
      description: 'Manage the academic programmes offered by your school.',
      href: '/admin/collections/programs',
      count: programs.totalDocs,
    },
    {
      title: 'News',
      description: 'Create and publish school news, announcements and articles.',
      href: '/admin/collections/news',
      count: news.totalDocs,
    },
    {
      title: 'Events',
      description: 'Create and manage school events and important dates.',
      href: '/admin/collections/events',
      count: events.totalDocs,
    },
    {
      title: 'Staff',
      description: 'Manage teachers, administrators and other staff profiles.',
      href: '/admin/collections/staff',
      count: staff.totalDocs,
    },
    {
      title: 'Testimonials',
      description: 'Manage testimonials from parents, students, alumni and partners.',
      href: '/admin/collections/testimonials',
      count: testimonials.totalDocs,
    },
  ]

  const userName = user?.name || user?.email?.split('@')[0] || 'there'

  const roleLabel =
    user?.role === 'admin'
      ? 'Administrator'
      : user?.role === 'editor'
        ? 'Editor'
        : 'School Administrator'

  return (
    <div className={baseClass}>
      <section className={`${baseClass}__hero`}>
        <div>
          <p className={`${baseClass}__eyebrow`}>{roleLabel}</p>

          <h1>Welcome back, {userName}</h1>

          <p>
            Manage your school&apos;s website, content and digital presence from one central place.
          </p>
        </div>

        <div className={`${baseClass}__hero-actions`}>
          <Link href="/" target="_blank">
            View Website
            <span aria-hidden="true">↗</span>
          </Link>

          <Link href="/admin/globals/school-settings">School Settings</Link>
        </div>
      </section>

      <section className={`${baseClass}__setup`}>
        <div className={`${baseClass}__section-header`}>
          <div>
            <p className={`${baseClass}__eyebrow`}>Website Setup</p>

            <h2>Complete your school website setup</h2>

            <p>
              {completedSetupTasks} of {setupStatus.length} important setup tasks completed.
            </p>
          </div>

          <div className={`${baseClass}__setup-progress`}>
            <strong>{setupProgress}%</strong>
            <span>Complete</span>
          </div>
        </div>

        <div
          className={`${baseClass}__progress-bar`}
          role="progressbar"
          aria-valuenow={setupProgress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="School website setup progress"
        >
          <span style={{ width: `${setupProgress}%` }} />
        </div>

        <div className={`${baseClass}__setup-grid`}>
          {setupStatus.map((item) => (
            <Link
              className={`${baseClass}__setup-card ${
                item.complete ? `${baseClass}__setup-card--complete` : ''
              }`}
              href={item.href}
              key={item.title}
            >
              <div className={`${baseClass}__setup-status`} aria-hidden="true">
                {item.complete ? '✓' : '○'}
              </div>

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
            <h2>Content Overview</h2>
            <p>Manage and monitor the content currently available on your website.</p>
          </div>
        </div>

        <div className={`${baseClass}__grid`}>
          {contentLinks.map((item) => (
            <Link className={`${baseClass}__card`} href={item.href} key={item.href}>
              <div>
                <div className={`${baseClass}__card-count`}>{item.count}</div>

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
      </section>
    </div>
  )
}

export default BeforeDashboard
