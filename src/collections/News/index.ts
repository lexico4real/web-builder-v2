import type { CollectionConfig } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { canCreateNews, canDeleteNews, canUpdateNews } from '@/access/news'
import { Banner } from '../../blocks/Banner/config'
import { Code } from '../../blocks/Code/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { populateAuthors } from './hooks/populateAuthors'
import { revalidateDeleteNews, revalidateNews } from './hooks/revalidateNews'
import { isNewsTeamRole } from '@/access/roles'
import { protectNewsWorkflow } from './hooks/protectNewsWorkflow'
import { transitionNewsWorkflowEndpoint } from './endpoints/transitionWorkflow'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from 'payload'
import { setNewsAuthor } from './hooks/setNewsAuthor'
import { protectNewsPublishing } from './hooks/protectNewsPublishing'
import { workflowAuditFieldUpdateAccess } from '@/access/workflowAuditFieldAccess'

export const News: CollectionConfig<'news'> = {
  slug: 'news',
  endpoints: [transitionNewsWorkflowEndpoint],
  access: {
    create: canCreateNews,
    delete: canDeleteNews,
    read: authenticatedOrPublished,
    update: canUpdateNews,
  },
  // This config controls what's populated by default when a post is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'news'>
  defaultPopulate: {
    title: true,
    slug: true,
    categories: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    group: 'School Content',
    description: 'Create, publish, and manage school news and announcements.',
    hidden: ({ user }) => !isNewsTeamRole(user),
    defaultColumns: ['title', 'slug', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) =>
        generatePreviewPath({
          slug: data?.slug,
          documentId: data?.id,
          collection: 'news',
          req,
        }),
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: data?.slug as string,
        documentId: data?.id,
        collection: 'news',
        req,
      }),
    useAsTitle: 'title',
    components: {
      edit: {
        beforeDocumentControls: ['@/components/NewsWorkflow/NewsWorkflowActions'],
        PublishButton: '@/components/NewsWorkflow/NewsPublishButton',
      },
    },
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
          fields: [
            {
              name: 'heroImage',
              type: 'upload',
              relationTo: 'media',
            },
            {
              name: 'content',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
                    BlocksFeature({ blocks: [Banner, Code, MediaBlock] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              label: false,
              required: true,
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            {
              name: 'relatedNews',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              filterOptions: ({ id }) => {
                return {
                  id: {
                    not_in: [id],
                  },
                }
              },
              hasMany: true,
              relationTo: 'news',
            },
            {
              name: 'categories',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              hasMany: true,
              relationTo: 'categories',
            },
          ],
          label: 'Meta',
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
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    {
      name: 'workflowStatus',
      type: 'select',
      label: 'Editorial Workflow Status',
      required: true,
      defaultValue: 'draft',
      options: [
        {
          label: 'Draft',
          value: 'draft',
        },
        {
          label: 'In Review',
          value: 'in_review',
        },
        {
          label: 'Changes Requested',
          value: 'changes_requested',
        },
        {
          label: 'Ready for Approval',
          value: 'ready_for_approval',
        },
        {
          label: 'Approved',
          value: 'approved',
        },
      ],
      access: {
        update: ({ req }) => req.context?.newsWorkflowTransition === true,
      },
      admin: {
        position: 'sidebar',
        readOnly: true,
        description: 'Editorial workflow status. Use the workflow actions to change this status.',
      },
    },
    {
      name: 'workflowLastAction',
      type: 'select',
      label: 'Last Workflow Action',
      options: [
        {
          label: 'Submit for Review',
          value: 'submit_for_review',
        },
        {
          label: 'Request Changes',
          value: 'request_changes',
        },
        {
          label: 'Send for Approval',
          value: 'send_for_approval',
        },
        {
          label: 'Approve',
          value: 'approve',
        },
        {
          label: 'Return to Draft',
          value: 'return_to_draft',
        },
      ],
      access: {
        update: workflowAuditFieldUpdateAccess,
      },
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'workflowLastActionBy',
      type: 'relationship',
      relationTo: 'users',
      label: 'Last Workflow Action By',
      access: {
        update: workflowAuditFieldUpdateAccess,
      },
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
    {
      name: 'workflowLastActionAt',
      type: 'date',
      label: 'Last Workflow Action At',
      access: {
        update: workflowAuditFieldUpdateAccess,
      },
      admin: {
        position: 'sidebar',
        readOnly: true,
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
    },
    {
      name: 'workflowHistory',
      type: 'array',
      label: 'Workflow History',
      access: {
        update: workflowAuditFieldUpdateAccess,
      },
      fields: [
        {
          name: 'action',
          type: 'select',
          required: true,
          options: [
            {
              label: 'Submit for Review',
              value: 'submit_for_review',
            },
            {
              label: 'Request Changes',
              value: 'request_changes',
            },
            {
              label: 'Send for Approval',
              value: 'send_for_approval',
            },
            {
              label: 'Approve',
              value: 'approve',
            },
            {
              label: 'Return to Draft',
              value: 'return_to_draft',
            },
          ],
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'from',
          type: 'select',
          required: true,
          options: [
            {
              label: 'Draft',
              value: 'draft',
            },
            {
              label: 'In Review',
              value: 'in_review',
            },
            {
              label: 'Changes Requested',
              value: 'changes_requested',
            },
            {
              label: 'Ready for Approval',
              value: 'ready_for_approval',
            },
            {
              label: 'Approved',
              value: 'approved',
            },
          ],
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'to',
          type: 'select',
          required: true,
          options: [
            {
              label: 'Draft',
              value: 'draft',
            },
            {
              label: 'In Review',
              value: 'in_review',
            },
            {
              label: 'Changes Requested',
              value: 'changes_requested',
            },
            {
              label: 'Ready for Approval',
              value: 'ready_for_approval',
            },
            {
              label: 'Approved',
              value: 'approved',
            },
          ],
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'performedBy',
          type: 'relationship',
          relationTo: 'users',
          required: true,
          admin: {
            readOnly: true,
          },
        },
        {
          name: 'performedAt',
          type: 'date',
          required: true,
          admin: {
            readOnly: true,
            date: {
              pickerAppearance: 'dayAndTime',
            },
          },
        },
      ],
    },
    {
      name: 'authors',
      type: 'relationship',
      admin: {
        position: 'sidebar',
      },
      hasMany: true,
      relationTo: 'users',
    },
    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema
    {
      name: 'populatedAuthors',
      type: 'array',
      access: {
        update: () => false,
      },
      admin: {
        disabled: true,
        readOnly: true,
      },
      fields: [
        {
          name: 'id',
          type: 'text',
        },
        {
          name: 'name',
          type: 'text',
        },
      ],
    },
    slugField(),
  ],
  hooks: {
    beforeChange: [setNewsAuthor, protectNewsWorkflow, protectNewsPublishing],
    afterChange: [revalidateNews],
    afterRead: [populateAuthors],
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
