import type { CollectionConfig } from 'payload'

import { anyone } from '../access/anyone'
import { authenticatedOrEditor } from '@/access/authenticatedOrEditor'
import { isNewsTeamRole } from '@/access/roles'
import { slugField } from 'payload'

export const Categories: CollectionConfig = {
  slug: 'categories',
  access: {
    create: authenticatedOrEditor,
    delete: authenticatedOrEditor,
    read: anyone,
    update: authenticatedOrEditor,
  },
  admin: {
    group: 'Content Library',
    description: 'Manage categories used to organize news and other content.',
    hidden: ({ user }) => !isNewsTeamRole(user),
    useAsTitle: 'title',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    slugField({
      position: undefined,
    }),
  ],
}
