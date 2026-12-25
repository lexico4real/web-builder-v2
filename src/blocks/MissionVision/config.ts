import type { Block } from 'payload'

export const MissionVision: Block = {
  slug: 'missionVision',
  interfaceName: 'MissionVisionBlock',
  labels: {
    singular: 'Mission & Vision',
    plural: 'Mission & Vision Blocks',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Section Label',
      defaultValue: 'Our Purpose',
    },
    {
      name: 'heading',
      type: 'text',
      required: true,
      defaultValue: 'Guided by Purpose. Inspired by Possibility.',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional introduction displayed above the mission and vision.',
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'missionTitle',
          type: 'text',
          required: true,
          defaultValue: 'Our Mission',
          admin: {
            width: '50%',
          },
        },
        {
          name: 'visionTitle',
          type: 'text',
          required: true,
          defaultValue: 'Our Vision',
          admin: {
            width: '50%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'mission',
          type: 'textarea',
          required: true,
          admin: {
            width: '50%',
          },
        },
        {
          name: 'vision',
          type: 'textarea',
          required: true,
          admin: {
            width: '50%',
          },
        },
      ],
    },
  ],
}
