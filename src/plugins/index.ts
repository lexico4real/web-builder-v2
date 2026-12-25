import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'
import { nestedDocsPlugin } from '@payloadcms/plugin-nested-docs'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { searchPlugin } from '@payloadcms/plugin-search'
import { Plugin } from 'payload'
import { revalidateRedirects } from '@/hooks/revalidateRedirects'
import { GenerateTitle, GenerateURL } from '@payloadcms/plugin-seo/types'
import { FixedToolbarFeature, HeadingFeature, lexicalEditor } from '@payloadcms/richtext-lexical'
import { searchFields } from '@/search/fieldOverrides'
import { beforeSyncWithSearch } from '@/search/beforeSync'
import { isEditorRole } from '@/access/roles'

import { Page, News } from '@/payload-types'
import { getServerSideURL } from '@/utilities/getURL'

const generateTitle: GenerateTitle<News | Page> = async ({ doc, req }) => {
  const schoolSettings = await req.payload.findGlobal({
    slug: 'school-settings',
  })

  const schoolName = schoolSettings.shortName || schoolSettings.schoolName

  return doc?.title
    ? `${doc.title} | ${schoolName}`
    : schoolSettings.schoolName
}

const generateURL: GenerateURL<News | Page> = ({ doc }) => {
  const url = getServerSideURL()

  return doc?.slug ? `${url}/${doc.slug}` : url
}

export const plugins: Plugin[] = [
  redirectsPlugin({
    collections: ['pages', 'news'],
    overrides: {
      // @ts-expect-error - This is a valid override, mapped fields don't resolve to the same type
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'from') {
            return {
              ...field,
              admin: {
                description: 'You will need to rebuild the website when changing this field.',
              },
            }
          }
          return field
        })
      },
      admin: {
        hidden: ({ user }) => !isEditorRole(user),
      },
      hooks: {
        afterChange: [revalidateRedirects],
      },
      access: {
        read: ({ req }) => {
          // The website may need to read redirects publicly.
          if (!req.user) {
            return true
          }

          return isEditorRole(req.user)
        },

        create: ({ req }) => isEditorRole(req.user),

        update: ({ req }) => isEditorRole(req.user),

        delete: ({ req }) => isEditorRole(req.user),
      },
    },
  }),
  nestedDocsPlugin({
    collections: ['categories'],
    generateURL: (docs) => docs.reduce((url, doc) => `${url}/${doc.slug}`, ''),
  }),
  seoPlugin({
    generateTitle,
    generateURL,
  }),
  formBuilderPlugin({
    fields: {
      payment: false,
    },
    formOverrides: {
      fields: ({ defaultFields }) => {
        return defaultFields.map((field) => {
          if ('name' in field && field.name === 'confirmationMessage') {
            return {
              ...field,
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    FixedToolbarFeature(),
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                  ]
                },
              }),
            }
          }
          return field
        })
      },
      admin: {
        hidden: ({ user }) => !isEditorRole(user),
      },
      access: {
        read: ({ req }) => isEditorRole(req.user),

        create: ({ req }) => isEditorRole(req.user),

        update: ({ req }) => isEditorRole(req.user),

        delete: ({ req }) => isEditorRole(req.user),
      },
    },
    formSubmissionOverrides: {
      admin: {
        hidden: ({ user }) => !isEditorRole(user),
      },
      access: {
        read: ({ req }) => isEditorRole(req.user),

        update: ({ req }) => isEditorRole(req.user),

        delete: ({ req }) => isEditorRole(req.user),

        create: ({ req }) => {
          // Allow public website visitors to submit forms.
          if (!req.user) {
            return true
          }

          // Authenticated users must be Admin/Editor.
          return isEditorRole(req.user)
        },
      },
    },
  }),
  searchPlugin({
    collections: ['news'],
    beforeSync: beforeSyncWithSearch,
    searchOverrides: {
      fields: ({ defaultFields }) => {
        return [...defaultFields, ...searchFields]
      },
      admin: {
        hidden: ({ user }) => !isEditorRole(user),
      },
      access: {
        read: ({ req }) => {
          // Allow public frontend search.
          if (!req.user) {
            return true
          }

          return isEditorRole(req.user)
        },

        create: () => false,

        update: () => false,

        delete: () => false,
      },
    },
  }),
]
