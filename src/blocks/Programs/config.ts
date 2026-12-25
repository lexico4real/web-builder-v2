import type { Block } from 'payload'

export const Programs: Block = {
  slug: 'programs',
  interfaceName: 'ProgramsBlock',
  labels: {
    singular: 'Programs',
    plural: 'Programs',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'OUR ACADEMIC PROGRAMS',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'A Strong Foundation for Every Stage of Learning',
    },
    {
      name: 'description',
      type: 'textarea',
    },
    {
      name: 'programs',
      type: 'relationship',
      relationTo: 'programs',
      hasMany: true,
      required: true,
      minRows: 1,
      maxRows: 6,
      admin: {
        description: 'Select the academic programs to display on this page.',
      },
    },
  ],
}
