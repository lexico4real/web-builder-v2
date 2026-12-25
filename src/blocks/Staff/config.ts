import type { Block } from 'payload'

export const Staff: Block = {
  slug: 'staff',
  interfaceName: 'FeaturedStaffBlock',
  labels: {
    singular: 'Featured Staff',
    plural: 'Featured Staff',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'MEET OUR TEAM',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'The People Behind Our School',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional introductory text for the staff section.',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 4,
      min: 1,
      max: 12,
      admin: {
        description: 'Maximum number of featured staff members to display.',
      },
    },
  ],
}
