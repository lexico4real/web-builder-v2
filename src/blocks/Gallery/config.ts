import type { Block } from 'payload'

export const Gallery: Block = {
  slug: 'gallery',
  interfaceName: 'GalleryBlock',
  labels: {
    singular: 'Gallery',
    plural: 'Galleries',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'School Life',
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Life Beyond the Classroom',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'A short introduction describing student life and experiences.',
      },
    },
    {
      name: 'images',
      type: 'array',
      label: 'Gallery Images',
      labels: {
        singular: 'Gallery Image',
        plural: 'Gallery Images',
      },
      minRows: 1,
      maxRows: 12,
      admin: {
        initCollapsed: true,
        description:
          'Upload photographs showing school activities, facilities, ' +
          'events and student life. You can add captions to individual images.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'caption',
          type: 'text',
        },
      ],
    },
  ],
}
