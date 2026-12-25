import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { anyone } from '@/access/anyone'
import { authenticatedOrEditor } from '@/access/authenticatedOrEditor'

export const Programs: CollectionConfig<'programs'> = {
  slug: 'programs',

  access: {
    create: authenticatedOrEditor,
    delete: authenticatedOrEditor,
    read: anyone,
    update: authenticatedOrEditor,
  },

  admin: {
    group: 'School Content',
    description: 'Manage the academic programs offered by your school.',
    hidden: ({ user }) => user?.role !== 'admin' && user?.role !== 'editor',
    useAsTitle: 'name',
    defaultColumns: ['name', 'ageRange', 'updatedAt'],
  },

  defaultPopulate: {
    name: true,
    slug: true,
    ageRange: true,
    image: true,
    description: true,
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'description',
      type: 'textarea',
      required: true,
    },

    {
      name: 'ageRange',
      type: 'text',
      admin: {
        description: 'Example: Ages 2–5 or Years 1–6',
      },
    },

    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'curriculum',
      type: 'richText',
      label: 'Curriculum',
    },

    {
      name: 'features',
      type: 'array',
      label: 'Program Features',
      admin: {
        initCollapsed: true,
      },
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },

    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Controls the order in which this program appears.',
      },
    },

    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Display this program in featured areas of the website.',
      },
    },

    slugField({
      useAsSlug: 'name',
    }),
  ],
}
