import type { GlobalConfig } from 'payload'
import { isAdmin } from '@/access/isAdmin'

export const SchoolSettings: GlobalConfig = {
  slug: 'school-settings',

  label: 'School Settings',

  access: {
    read: () => true,
    update: isAdmin,
  },

  admin: {
    group: 'Configuration',
    description:
      'Manage your school information, branding, contact details, and social media links.',
    hidden: ({ user }) => user?.role !== 'admin',
  },

  fields: [
    {
      type: 'tabs',

      tabs: [
        {
          label: 'Basic Information',

          fields: [
            {
              name: 'schoolName',
              type: 'text',
              label: 'School Name',
              required: true,
            },

            {
              name: 'shortName',
              type: 'text',
              label: 'Short Name',
            },

            {
              name: 'motto',
              type: 'text',
              label: 'School Motto',
            },

            {
              name: 'description',
              type: 'textarea',
              label: 'School Description',
            },

            {
              name: 'establishedYear',
              type: 'number',
              label: 'Established Year',
              min: 1000,
              max: new Date().getFullYear(),
            },
          ],
        },

        {
          label: 'Branding',

          fields: [
            {
              type: 'row',

              fields: [
                {
                  name: 'logo',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'School Logo',
                },

                {
                  name: 'favicon',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'School Favicon',
                },
              ],
            },

            {
              type: 'row',

              fields: [
                {
                  name: 'primaryColor',
                  type: 'text',
                  label: 'Primary Color',
                  defaultValue: '#0B1F3A',

                  validate: (value: string | null | undefined) => {
                    if (!value) return true

                    const hexColorPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/

                    return (
                      hexColorPattern.test(value) ||
                      'Please enter a valid HEX color, for example #0B1F3A'
                    )
                  },

                  admin: {
                    description: 'HEX color, for example #0B1F3A',
                  },
                },

                {
                  name: 'secondaryColor',
                  type: 'text',
                  label: 'Secondary Color',
                  defaultValue: '#C9A227',

                  validate: (value: string | null | undefined) => {
                    if (!value) return true

                    const hexColorPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/

                    return (
                      hexColorPattern.test(value) ||
                      'Please enter a valid HEX color, for example #C9A227'
                    )
                  },

                  admin: {
                    description: 'Enter a HEX color value, for example #C9A227',
                  },
                },

                {
                  name: 'accentColor',
                  type: 'text',
                  label: 'Accent Color',
                  defaultValue: '#D8B43A',

                  validate: (value: string | null | undefined) => {
                    if (!value) return true

                    const hexColorPattern = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/

                    return (
                      hexColorPattern.test(value) ||
                      'Please enter a valid HEX color, for example #0B1F3A'
                    )
                  },

                  admin: {
                    description: 'Enter a HEX color value, for example #D8B43A',
                  },
                },
              ],
            },
          ],
        },

        {
          label: 'Contact',

          fields: [
            {
              name: 'email',
              type: 'email',
              label: 'Email Address',
            },

            {
              name: 'phone',
              type: 'text',
              label: 'Phone Number',
            },

            {
              name: 'whatsapp',
              type: 'text',
              label: 'WhatsApp Number',

              admin: {
                description: 'Include the country code, for example +2348012345678',
              },
            },

            {
              name: 'address',
              type: 'textarea',
              label: 'School Address',
            },
          ],
        },

        {
          label: 'Social Media',

          fields: [
            {
              name: 'facebook',
              type: 'text',
              label: 'Facebook URL',
            },

            {
              name: 'instagram',
              type: 'text',
              label: 'Instagram URL',
            },

            {
              name: 'linkedin',
              type: 'text',
              label: 'LinkedIn URL',
            },

            {
              name: 'youtube',
              type: 'text',
              label: 'YouTube URL',
            },

            {
              name: 'tiktok',
              type: 'text',
              label: 'TikTok URL',
            },
          ],
        },
      ],
    },
  ],
}
