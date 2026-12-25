import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/access/isAdmin'
import { authenticated } from '../../access/authenticated'
import { protectLastAdminDelete, protectLastAdminUpdate } from './hooks/protectLastAdmin'

export const Users: CollectionConfig = {
  slug: 'users',

  access: {
    admin: ({ req }) => {
      const role = req.user?.role

      return (
        role === 'admin' ||
        role === 'editor' ||
        role === 'news_writer' ||
        role === 'news_editor' ||
        role === 'news_approver'
      )
    },

    create: isAdmin,
    delete: isAdmin,
    read: authenticated,
    update: isAdmin,
  },

  admin: {
    group: 'Administration',
    description: 'Manage users who can access and administer the school website.',
    defaultColumns: ['name', 'email', 'role', 'updatedAt'],
    useAsTitle: 'name',

    hidden: ({ user }) => user?.role !== 'admin',
  },

  hooks: {
    beforeChange: [protectLastAdminUpdate],
    beforeDelete: [protectLastAdminDelete],
  },

  auth: true,

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },

    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        {
          label: 'Administrator',
          value: 'admin',
        },
        {
          label: 'Editor',
          value: 'editor',
        },
        {
          label: 'News Writer',
          value: 'news_writer',
        },
        {
          label: 'News Editor',
          value: 'news_editor',
        },
        {
          label: 'News Approver',
          value: 'news_approver',
        },
      ],
      admin: {
        position: 'sidebar',
      },
    },
  ],

  timestamps: true,
}
