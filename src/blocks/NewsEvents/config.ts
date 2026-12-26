import type { Block } from 'payload'

export const NewsEvents: Block = {
  slug: 'newsEvents',
  interfaceName: 'NewsEventsBlock',
  labels: {
    singular: 'News & Events',
    plural: 'News & Events',
  },

  fields: [
    {
      type: 'text',
      name: 'eyebrow',
      label: 'Eyebrow',
      defaultValue: 'Stay Connected',
    },
    {
      type: 'text',
      name: 'title',
      label: 'Section Title',
      required: true,
      defaultValue: 'News & Events',
    },
    {
      type: 'textarea',
      name: 'description',
      label: 'Section Description',
      defaultValue:
        'Stay up to date with the latest news, achievements, events, and activities from our school community.',
    },
    {
      type: 'row',
      fields: [
        {
          name: 'newsLimit',
          type: 'number',
          label: 'Number of News Items',
          defaultValue: 3,
          min: 1,
          max: 6,
          required: true,
          admin: {
            width: '50%',
            description: 'Maximum number of recent news articles to display.',
          },
        },
        {
          name: 'eventsLimit',
          type: 'number',
          label: 'Number of Events',
          defaultValue: 3,
          min: 1,
          max: 6,
          required: true,
          admin: {
            width: '50%',
            description: 'Maximum number of upcoming events to display.',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'newsLinkLabel',
          type: 'text',
          label: 'News Link Label',
          defaultValue: 'View All News',
        },
        {
          name: 'eventsLinkLabel',
          type: 'text',
          label: 'Events Link Label',
          defaultValue: 'View All Events',
        },
      ],
    },
  ],
}
