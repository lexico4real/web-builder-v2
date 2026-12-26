import type { Block } from 'payload'

export const Testimonials: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: {
    singular: 'Testimonials',
    plural: 'Testimonials',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      defaultValue: 'What Our Community Says',
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Trusted by Parents. Loved by Students.',
    },
    {
      name: 'description',
      type: 'textarea',
      admin: {
        description: 'Optional introductory text for the testimonial section.',
      },
    },
    {
      name: 'limit',
      type: 'number',
      defaultValue: 3,
      min: 1,
      max: 6,
      admin: {
        description: 'Choose how many parent, student or alumni testimonials to display.',
      },
    },
  ],
}
