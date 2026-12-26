import type { Block } from 'payload'

export const Values: Block = {
  slug: 'values',
  interfaceName: 'ValuesBlock',
  labels: {
    singular: 'Values',
    plural: 'Values Blocks',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'What We Believe',
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Our Values',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional introduction to the school values.',
      },
    },
    {
      name: 'values',
      type: 'array',
      label: 'Core Values',
      minRows: 1,
      maxRows: 8,
      admin: {
        initCollapsed: true,
        description:
          'Add the principles and beliefs that guide your school. ' +
          'Each value has a title, icon and supporting description.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              admin: {
                width: '50%',
              },
            },
            {
              name: 'icon',
              type: 'select',
              required: true,
              defaultValue: 'star',
              options: [
                { label: 'Star', value: 'star' },
                { label: 'Shield', value: 'shield' },
                { label: 'Lightbulb', value: 'lightbulb' },
                { label: 'Heart', value: 'heart' },
                { label: 'Users', value: 'users' },
                { label: 'Globe', value: 'globe' },
                { label: 'Award', value: 'award' },
                { label: 'Book Open', value: 'bookOpen' },
              ],
              admin: {
                width: '50%',
              },
            },
          ],
        },
        {
          name: 'description',
          type: 'textarea',
          required: true,
        },
      ],
    },
  ],
}
