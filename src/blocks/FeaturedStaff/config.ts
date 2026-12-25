import type { Block } from 'payload'

export const FeaturedStaff: Block = {
  slug: 'featuredStaff',
  interfaceName: 'FeaturedStaffBlock',
  labels: {
    singular: 'Featured Staff',
    plural: 'Featured Staff',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'OUR TEAM',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Meet the People Behind Our School',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional introductory text for this section.',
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
