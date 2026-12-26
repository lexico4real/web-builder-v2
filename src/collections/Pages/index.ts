import type { CollectionConfig } from 'payload'

import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { FormBlock } from '../../blocks/Form/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { hero } from '@/heros/config'
import { slugField } from 'payload'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDeleteNews, revalidatePage } from './hooks/revalidatePage'
import { Statistics } from '@/blocks/Statistics/config'
import { SchoolIntroduction } from '@/blocks/SchoolIntroduction/config'
import { Programs } from '@/blocks/Programs/config'
import { Features } from '@/blocks/Features/config'
import { PrincipalMessage } from '@/blocks/PrincipalMessage/config'
import { Facilities } from '@/blocks/Facilities/config'
import { Gallery } from '@/blocks/Gallery/config'
import { NewsEvents } from '@/blocks/NewsEvents/config'
import { Testimonials } from '@/blocks/Testimonials/config'
import { AdmissionsCTA } from '@/blocks/AdmissionsCTA/config'
import { Staff } from '@/blocks/Staff/config'
import { MissionVision } from '@/blocks/MissionVision/config'
import { Values } from '@/blocks/Values/config'
import { authenticatedOrEditor } from '@/access/authenticatedOrEditor'
import { Carousel } from '../../blocks/Carousel/config'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  access: {
    create: authenticatedOrEditor,
    delete: authenticatedOrEditor,
    read: authenticatedOrPublished,
    update: authenticatedOrEditor,
  },
  // This config controls what's populated by default when a page is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'pages'>
  defaultPopulate: {
    title: true,
    slug: true,
  },
  admin: {
    group: 'School Website',
    description: 'Create and manage the pages that make up your school website.',
    hidden: ({ user }) => user?.role !== 'admin' && user?.role !== 'editor',
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          documentId: data?.id,
          collection: 'pages',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        documentId: data?.id,
        collection: 'pages',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              label: 'Page Sections',
              blocks: [
                CallToAction,
                Content,
                MediaBlock,
                Carousel,
                Archive,
                FormBlock,
                Statistics,
                SchoolIntroduction,
                Programs,
                Staff,
                Features,
                PrincipalMessage,
                Facilities,
                Gallery,
                NewsEvents,
                Testimonials,
                AdmissionsCTA,
                MissionVision,
                Values,
              ],
              required: true,
              admin: {
                initCollapsed: true,
                description:
                  'Build your school page by adding and arranging sections. ' +
                  'Choose sections such as School Introduction, Programs, ' +
                  'Facilities, Gallery and Testimonials. You can reorder sections ' +
                  'to control how they appear on the website.',
              },
            },
          ],
          label: 'Content',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),

            MetaDescriptionField({}),
            PreviewField({
              // if the `generateUrl` function is configured
              hasGenerateFn: true,

              // field paths to match the target field for data
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
    },
    slugField(),
  ],
  hooks: {
    afterChange: [revalidatePage],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDeleteNews],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
