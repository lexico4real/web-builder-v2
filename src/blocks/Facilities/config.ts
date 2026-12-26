import type { Block } from 'payload'

export const Facilities: Block = {
  slug: 'facilities',
  interfaceName: 'FacilitiesBlock',
  labels: {
    singular: 'Facilities',
    plural: 'Facilities',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Our Campus',
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Designed for Learning, Discovery and Growth',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'A short introduction describing the school campus and learning environment.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Featured Campus Image',
    },
    {
      name: 'facilities',
      type: 'array',
      label: 'Facilities',
      minRows: 1,
      maxRows: 8,
      admin: {
        initCollapsed: true,
        description:
          'Add the important facilities available on your campus. ' +
          'Each facility should have an icon, title and optional description.',
      },
      fields: [
        {
          name: 'icon',
          type: 'select',
          required: true,
          defaultValue: 'building',
          options: [
            {
              label: 'Building',
              value: 'building',
            },
            {
              label: 'Book Open',
              value: 'bookOpen',
            },
            {
              label: 'Flask',
              value: 'flask',
            },
            {
              label: 'Monitor',
              value: 'monitor',
            },
            {
              label: 'Dumbbell',
              value: 'dumbbell',
            },
            {
              label: 'Music',
              value: 'music',
            },
            {
              label: 'Trees',
              value: 'trees',
            },
            {
              label: 'Utensils',
              value: 'utensils',
            },
            {
              label: 'Heart Pulse',
              value: 'heartPulse',
            },
            {
              label: 'Shield Check',
              value: 'shieldCheck',
            },
          ],
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
        },
      ],
    },
  ],
}
