import type { Block } from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const PrincipalMessage: Block = {
  slug: 'principalMessage',
  interfaceName: 'PrincipalMessageBlock',
  labels: {
    singular: "Principal's Message",
    plural: "Principal's Messages",
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'A Message from the Principal',
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Inspiring Excellence, Building Tomorrow',
    },
    {
      name: 'message',
      type: 'richText',
      required: true,
      admin: {
        description:
          'Write a welcoming message from the school principal. ' +
          'Share the school vision, educational philosophy and commitment to students.',
      },
      editor: lexicalEditor({
        features: ({ rootFeatures }) => [
          ...rootFeatures,
          FixedToolbarFeature(),
          InlineToolbarFeature(),
        ],
      }),
    },
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Principal Name',
      admin: {
        description: 'Enter the full name of the current school principal.',
      },
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Principal Title',
      defaultValue: 'Principal',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Principal Photograph',
      admin: {
        description: 'Upload a clear, professional photograph of the principal.',
      },
    },
  ],
}
