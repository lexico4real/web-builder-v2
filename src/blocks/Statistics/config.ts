import type { Block } from 'payload'

export const Statistics: Block = {
  slug: 'statistics',
  interfaceName: 'StatisticsBlock',
  labels: {
    singular: 'Statistics',
    plural: 'Statistics',
  },
  fields: [
    {
      name: 'items',
      type: 'array',
      required: true,
      minRows: 1,
      maxRows: 6,
      labels: {
        singular: 'Statistic',
        plural: 'Statistics',
      },
      admin: {
        initCollapsed: true,
        description:
          'Add measurable school achievements and highlights. ' +
          'Examples include years of experience, student numbers and success rates.',
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          required: true,
          label: 'Value',
          admin: {
            description: 'Examples: 25+, 1,200+, 98%',
          },
        },
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Label',
          admin: {
            description: 'Examples: Years of Excellence, Students, Success Rate',
          },
        },
      ],
    },
  ],
}
