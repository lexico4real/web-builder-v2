import type { Block } from 'payload'

import { link } from '@/fields/link'

export const SchoolIntroduction: Block = {
  slug: 'schoolIntroduction',
  interfaceName: 'SchoolIntroductionBlock',

  labels: {
    singular: 'School Introduction',
    plural: 'School Introductions',
  },

  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      defaultValue: 'WELCOME TO OUR SCHOOL',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Title',
      admin: {
        description: 'Enter the main heading introducing your school.',
      },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      label: 'Description',
      admin: {
        description:
          'Introduce your school, its educational approach and what makes it distinctive.',
      },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'School Image',
      admin: {
        description: 'Upload a high-quality photograph representing your school or campus.',
      },
    },
    {
      name: 'enableLink',
      type: 'checkbox',
      label: 'Enable Call to Action',
      defaultValue: true,
    },
    link({
      appearances: ['default', 'outline'],
      overrides: {
        admin: {
          condition: (_data, siblingData) => {
            return Boolean(siblingData?.enableLink)
          },
        },
      },
    }),
  ],
}
