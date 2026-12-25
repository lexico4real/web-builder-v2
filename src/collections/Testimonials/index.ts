import type { CollectionConfig } from 'payload'

import { anyone } from '@/access/anyone'

import { authenticatedOrEditor } from '@/access/authenticatedOrEditor'

export const Testimonials: CollectionConfig<'testimonials'> = {
  slug: 'testimonials',

  access: {
    create: authenticatedOrEditor,
    delete: authenticatedOrEditor,
    read: anyone,
    update: authenticatedOrEditor,
  },

  admin: {
    group: 'School Content',
    description: 'Manage testimonials from parents, students, alumni, and partners.',
    hidden: ({ user }) => user?.role !== 'admin' && user?.role !== 'editor',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'featured', 'displayOrder'],
  },

  defaultPopulate: {
    name: true,
    role: true,
    photo: true,
    testimonial: true,
    featured: true,
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'role',
      type: 'select',
      label: 'Relationship to School',
      required: true,
      options: [
        {
          label: 'Parent',
          value: 'parent',
        },
        {
          label: 'Student',
          value: 'student',
        },
        {
          label: 'Alumni',
          value: 'alumni',
        },
        {
          label: 'School Partner',
          value: 'partner',
        },
      ],
    },

    {
      name: 'organization',
      type: 'text',
      admin: {
        description: 'Optional organization or company name.',
      },
    },

    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'testimonial',
      type: 'textarea',
      required: true,
      label: 'Testimonial',
    },

    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Display this testimonial in featured areas of the website.',
      },
    },

    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Lower numbers appear first.',
      },
    },
  ],
}
