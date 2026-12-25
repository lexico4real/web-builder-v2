import type { Block } from 'payload'

import { link } from '@/fields/link'

export const Carousel: Block = {
  slug: 'carousel',
  interfaceName: 'Carousel',
  labels: {
    singular: 'Carousel',
    plural: 'Carousels',
  },
  fields: [
    {
      name: 'slides',
      type: 'array',
      label: 'Slides',
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Image',
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Description',
        },
        link({
          appearances: ['default', 'outline'],
        }),
      ],
    },
    {
      name: 'autoplay',
      type: 'checkbox',
      label: 'Autoplay',
      defaultValue: true,
    },
    {
      name: 'autoplayInterval',
      type: 'number',
      label: 'Autoplay Interval',
      defaultValue: 5000,
      min: 2000,
      max: 15000,
      admin: {
        description: 'Time between slides in milliseconds.',
        condition: (_, siblingData) => siblingData?.autoplay === true,
      },
    },
    {
      name: 'showArrows',
      type: 'checkbox',
      label: 'Show Navigation Arrows',
      defaultValue: true,
    },
    {
      name: 'showDots',
      type: 'checkbox',
      label: 'Show Pagination Dots',
      defaultValue: true,
    },
  ],
}