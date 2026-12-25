import type { Block } from 'payload'

import { linkGroup } from '@/fields/linkGroup'

export const AdmissionsCTA: Block = {
  slug: 'admissionsCTA',
  interfaceName: 'AdmissionsCTABlock',
  labels: {
    singular: 'Admissions CTA',
    plural: 'Admissions CTAs',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'Admissions Open',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Begin Your Child’s Journey With Us',
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      defaultValue:
        'Give your child the opportunity to learn, grow, and thrive in an environment designed to unlock their full potential.',
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'Optional background image. The section will use the school primary colour if no image is selected.',
      },
    },
  ],
}
