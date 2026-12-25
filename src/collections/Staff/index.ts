import type { CollectionConfig } from 'payload'
import { slugField } from 'payload'

import { anyone } from '@/access/anyone'

import { authenticatedOrEditor } from '@/access/authenticatedOrEditor'

export const Staff: CollectionConfig<'staff'> = {
  slug: 'staff',

  admin: {
    group: 'School Content',
    description: 'Manage teachers, administrators, and other school staff profiles.',
    hidden: ({ user }) => user?.role !== 'admin' && user?.role !== 'editor',
    useAsTitle: 'name',
    defaultColumns: ['name', 'role', 'department', 'featured', 'displayOrder'],
  },

  access: {
    create: authenticatedOrEditor,
    delete: authenticatedOrEditor,
    read: anyone,
    update: authenticatedOrEditor,
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'role',
      type: 'text',
      required: true,
      label: 'Job Title / Role',
    },

    {
      name: 'photo',
      type: 'upload',
      relationTo: 'media',
    },

    {
      name: 'bio',
      type: 'richText',
      label: 'Biography',
    },

    {
      name: 'department',
      type: 'text',
    },

    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },

    {
      name: 'displayOrder',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
      },
    },

    {
      name: 'email',
      type: 'email',
      admin: {
        position: 'sidebar',
      },
    },

    {
      name: 'phone',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },

    {
      name: 'socialLinks',
      type: 'group',
      admin: {
        position: 'sidebar',
      },
      fields: [
        {
          name: 'linkedin',
          type: 'text',
        },
        {
          name: 'twitter',
          type: 'text',
        },
      ],
    },
    slugField({
      useAsSlug: 'name',
      overrides: (field) => ({
        ...field,
        admin: {
          ...field.admin,
          position: 'sidebar',
        },
      }),
    }),
  ],
}
