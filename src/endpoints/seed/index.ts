import type { CollectionSlug, File, Payload, PayloadRequest } from 'payload'

import { contactForm as contactFormData } from './contact-form'
import { contact as contactPageData } from './contact-page'
import { home } from './home'
import { image1 } from './image-1'
import { image2 } from './image-2'
import { imageHero1 } from './image-hero-1'
import { news1 } from './news-1'
import { news2 } from './news-2'
import { news3 } from './news-3'
import { admissionsForm as admissionsFormData } from './admissions-form'
import { admissionsPage as admissionsPageData } from './admissions-page'
import { programs as programsData } from './programs'
import { transitionNewsWorkflow } from '@/collections/News/workflow'

const collections: CollectionSlug[] = [
  'form-submissions',
  'search',
  'testimonials',
  'staff',
  'events',
  'news',
  'programs',
  'pages',
  'forms',
  'categories',
  'media',
]

// const globals: GlobalSlug[] = ['header', 'footer']

const categories = ['Technology', 'News', 'Finance', 'Design', 'Software', 'Engineering']

// Next.js revalidation errors are normal when seeding the database without a server running.
// The app is not running to revalidate the pages, so these errors can be ignored.

export const seed = async ({
  payload,
  req,
}: {
  payload: Payload
  req: PayloadRequest
}): Promise<void> => {
  payload.logger.info('Seeding database...')

  /*
   * --------------------------------------------------------------------------
   * Clear existing data
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Clearing collections and globals...')

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      data: {
        navItems: [],
      },
      depth: 0,
      context: {
        disableRevalidate: true,
      },
    }),

    payload.updateGlobal({
      slug: 'footer',
      data: {
        navItems: [],
      },
      depth: 0,
      context: {
        disableRevalidate: true,
      },
    }),
  ])

  for (const collection of collections) {
    payload.logger.info(`— Clearing ${collection}...`)

    await payload.db.deleteMany({
      collection,
      req,
      where: {},
    })
  }

  for (const collection of collections) {
    if (payload.collections[collection].config.versions) {
      payload.logger.info(`— Clearing ${collection} versions...`)

      await payload.db.deleteVersions({
        collection,
        req,
        where: {},
      })
    }
  }

  /*
   * --------------------------------------------------------------------------
   * Seed media files
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding media...')

  const [image1Buffer, image2Buffer, hero1Buffer] = await Promise.all([
    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/3.x/templates/website/src/endpoints/seed/image-post1.webp',
    ),

    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/3.x/templates/website/src/endpoints/seed/image-post2.webp',
    ),

    fetchFileByURL(
      'https://raw.githubusercontent.com/payloadcms/payload/refs/heads/3.x/templates/website/src/endpoints/seed/image-hero1.webp',
    ),
  ])

  /*
   * --------------------------------------------------------------------------
   * Seed demo user and media
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding demo author and user...')

  await payload.delete({
    collection: 'users',
    depth: 0,
    where: {
      email: {
        equals: 'demo-author@example.com',
      },
    },
  })

  const demoAuthor = await payload.create({
    collection: 'users',
    draft: false,
    data: {
      name: 'Demo Author',
      email: 'demo-author@example.com',
      password: 'password',
      role: 'admin',
    },
  })

  const [image1Doc, image2Doc, imageHomeDoc] = await Promise.all([
    payload.create({
      collection: 'media',
      data: image1,
      file: image1Buffer,
    }),

    payload.create({
      collection: 'media',
      data: image2,
      file: image2Buffer,
    }),

    payload.create({
      collection: 'media',
      data: imageHero1,
      file: hero1Buffer,
    }),
  ])

  /*
   * --------------------------------------------------------------------------
   * Create authenticated seed request
   * --------------------------------------------------------------------------
   *
   * The news workflow requires req.user.
   *
   * The demo user is an admin, so use that user for workflow transitions.
   */

  const seedReq = {
    ...req,
    user: demoAuthor,
  } as PayloadRequest

  /*
   * --------------------------------------------------------------------------
   * Seed categories
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding categories...')

  await Promise.all(
    categories.map((category) =>
      payload.create({
        collection: 'categories',
        data: {
          title: category,
          slug: category.toLowerCase().replace(/\s+/g, '-'),
        },
      }),
    ),
  )

  /*
   * --------------------------------------------------------------------------
   * Seed news
   * --------------------------------------------------------------------------
   *
   * News follows the editorial workflow:
   *
   * draft
   *   ↓
   * in_review
   *   ↓
   * ready_for_approval
   *   ↓
   * approved
   *   ↓
   * published
   *
   * We intentionally use the same workflow service used by the admin UI.
   */

  payload.logger.info('— Seeding news...')

  const createAndPublishNews = async (data: ReturnType<typeof news1>) => {
    /*
     * 1. Create as draft
     */
    const newsDoc = await payload.create({
      collection: 'news',
      draft: true,
      depth: 0,
      context: {
        disableRevalidate: true,
      },
      data: {
        ...data,
        workflowStatus: 'draft',
      },
    })

    /*
     * 2. Draft → In Review
     */
    const inReview = await transitionNewsWorkflow({
      req: seedReq,
      id: newsDoc.id.toString(),
      action: 'submit_for_review',
    })

    /*
     * 3. In Review → Ready for Approval
     */
    const readyForApproval = await transitionNewsWorkflow({
      req: seedReq,
      id: inReview.id.toString(),
      action: 'send_for_approval',
    })

    /*
     * 4. Ready for Approval → Approved
     */
    const approved = await transitionNewsWorkflow({
      req: seedReq,
      id: readyForApproval.id.toString(),
      action: 'approve',
    })

    /*
     * 5. Approved → Published
     */
    return payload.update({
      collection: 'news',
      id: approved.id.toString(),
      depth: 0,
      context: {
        disableRevalidate: true,
      },
      data: {
        _status: 'published',
      },
      overrideAccess: false,
      user: seedReq.user,
    })
  }

  const news1Doc = await createAndPublishNews(
    news1({
      heroImage: image1Doc,
      blockImage: image2Doc,
      author: demoAuthor,
    }),
  )

  const news2Doc = await createAndPublishNews(
    news2({
      heroImage: image2Doc,
      blockImage: image1Doc,
      author: demoAuthor,
    }),
  )

  const news3Doc = await createAndPublishNews(
    news3({
      heroImage: image1Doc,
      blockImage: image2Doc,
      author: demoAuthor,
    }),
  )

  /*
   * --------------------------------------------------------------------------
   * Related news
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding related news...')

  await payload.update({
    id: news1Doc.id,
    collection: 'news',
    context: {
      disableRevalidate: true,
    },
    data: {
      relatedNews: [news2Doc.id, news3Doc.id],
    },
  })

  await payload.update({
    id: news2Doc.id,
    collection: 'news',
    context: {
      disableRevalidate: true,
    },
    data: {
      relatedNews: [news1Doc.id, news3Doc.id],
    },
  })

  await payload.update({
    id: news3Doc.id,
    collection: 'news',
    context: {
      disableRevalidate: true,
    },
    data: {
      relatedNews: [news1Doc.id, news2Doc.id],
    },
  })

  /*
   * --------------------------------------------------------------------------
   * Seed programs
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding programs...')

  for (const program of programsData) {
    await payload.create({
      collection: 'programs',
      depth: 0,
      data: program,
    })
  }

  /*
   * --------------------------------------------------------------------------
   * Seed contact form
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding contact form...')

  const contactForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: contactFormData,
  })

  /*
   * --------------------------------------------------------------------------
   * Seed admissions form
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding admissions form...')

  const admissionsForm = await payload.create({
    collection: 'forms',
    depth: 0,
    data: admissionsFormData,
  })

  /*
   * --------------------------------------------------------------------------
   * Seed pages
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding pages...')

  const [_homePage, contactPage, admissionsPage] = await Promise.all([
    payload.create({
      collection: 'pages',
      depth: 0,
      context: {
        disableRevalidate: true,
      },
      data: home({
        heroImage: imageHomeDoc,
        metaImage: image2Doc,
        carouselImages: [image1Doc, image2Doc],
      }),
    }),

    payload.create({
      collection: 'pages',
      depth: 0,
      context: {
        disableRevalidate: true,
      },
      data: contactPageData({
        contactForm,
      }),
    }),

    payload.create({
      collection: 'pages',
      depth: 0,
      context: {
        disableRevalidate: true,
      },
      data: admissionsPageData({
        admissionsForm,
      }),
    }),
  ])

  /*
   * --------------------------------------------------------------------------
   * Seed globals
   * --------------------------------------------------------------------------
   */

  payload.logger.info('— Seeding globals...')

  await Promise.all([
    payload.updateGlobal({
      slug: 'header',
      context: {
        disableRevalidate: true,
      },
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Programs',
              url: '/programs',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'News',
              url: '/news',
            },
          },
          {
            link: {
              type: 'reference',
              label: 'Admissions',
              reference: {
                relationTo: 'pages',
                value: admissionsPage.id,
              },
            },
          },
          {
            link: {
              type: 'reference',
              label: 'Contact',
              reference: {
                relationTo: 'pages',
                value: contactPage.id,
              },
            },
          },
        ],
      },
    }),

    payload.updateGlobal({
      slug: 'footer',
      context: {
        disableRevalidate: true,
      },
      data: {
        navItems: [
          {
            link: {
              type: 'custom',
              label: 'Admin',
              url: '/admin',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Source Code',
              newTab: true,
              url: 'https://github.com/payloadcms/payload/tree/3.x/templates/website',
            },
          },
          {
            link: {
              type: 'custom',
              label: 'Payload',
              newTab: true,
              url: 'https://payloadcms.com/',
            },
          },
        ],
      },
    }),
  ])

  payload.logger.info('Seeded database successfully!')
}

/**
 * Fetch a remote file and convert it into the format Payload expects.
 */
async function fetchFileByURL(url: string): Promise<File> {
  const res = await fetch(url, {
    credentials: 'include',
    method: 'GET',
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch file from ${url}, status: ${res.status}`)
  }

  const data = await res.arrayBuffer()

  return {
    name: url.split('/').pop() || `file-${Date.now()}`,
    data: Buffer.from(data),
    mimetype: `image/${url.split('.').pop()}`,
    size: data.byteLength,
  }
}
