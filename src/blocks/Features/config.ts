import type { Block } from 'payload'

export const Features: Block = {
  slug: 'features',
  interfaceName: 'FeaturesBlock',
  labels: {
    singular: 'Features',
    plural: 'Features',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'WHY CHOOSE US',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'More Than Education. A Foundation for Life.',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'features',
      type: 'array',
      label: 'School Features',
      labels: {
        singular: 'Feature',
        plural: 'Features',
      },
      required: true,
      minRows: 1,
      maxRows: 8,
      admin: {
        initCollapsed: true,
        description:
          'Add the key benefits and strengths of your school. ' +
          'Each item appears as a feature card with an icon, title and description.',
      },
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
        {
          name: 'icon',
          type: 'select',
          defaultValue: 'star',
          options: [
            { label: 'Star', value: 'star' },
            { label: 'Graduation Cap', value: 'graduationCap' },
            { label: 'Users', value: 'users' },
            { label: 'Heart', value: 'heart' },
            { label: 'Book Open', value: 'bookOpen' },
            { label: 'Award', value: 'award' },
            { label: 'Globe', value: 'globe' },
            { label: 'Lightbulb', value: 'lightbulb' },
          ],
        },
      ],
    },
  ],
}
