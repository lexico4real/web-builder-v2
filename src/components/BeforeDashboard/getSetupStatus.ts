import type { Payload } from 'payload'

export type SetupStatus = {
  complete: boolean
  description: string
  href: string
  title: string
}

export const getSetupStatus = async (payload: Payload): Promise<SetupStatus[]> => {
  const [schoolSettings, header, pages, media, programs, staff] = await Promise.all([
    payload.findGlobal({
      slug: 'school-settings',
      depth: 0,
      overrideAccess: false,
    }),

    payload.findGlobal({
      slug: 'header',
      depth: 0,
      overrideAccess: false,
    }),

    payload.count({
      collection: 'pages',
      overrideAccess: false,
    }),

    payload.count({
      collection: 'media',
      overrideAccess: false,
    }),

    payload.count({
      collection: 'programs',
      overrideAccess: false,
    }),

    payload.count({
      collection: 'staff',
      overrideAccess: false,
    }),
  ])

  const hasSchoolName = Boolean(schoolSettings.schoolName?.trim())

  const hasLogo = Boolean(schoolSettings.logo)

  const hasNavigation = Boolean(header.navItems?.length)

  const hasPages = pages.totalDocs > 0

  const hasMedia = media.totalDocs > 0

  const hasPrograms = programs.totalDocs > 0

  const hasStaff = staff.totalDocs > 0

  return [
    {
      title: 'School Information',
      description: 'Add your school name, contact details and basic information.',
      href: '/admin/globals/school-settings',
      complete: hasSchoolName,
    },
    {
      title: 'School Branding',
      description: 'Upload your school logo and configure your brand colours.',
      href: '/admin/globals/school-settings',
      complete: hasLogo,
    },
    {
      title: 'Navigation',
      description: 'Configure the links visitors use to navigate your website.',
      href: '/admin/globals/header',
      complete: hasNavigation,
    },
    {
      title: 'Pages',
      description: 'Create and configure the main pages of your school website.',
      href: '/admin/collections/pages',
      complete: hasPages,
    },
    {
      title: 'Media Library',
      description: 'Upload images, documents and other files for your website.',
      href: '/admin/collections/media',
      complete: hasMedia,
    },
    {
      title: 'Programs',
      description: 'Add the academic programmes offered by your school.',
      href: '/admin/collections/programs',
      complete: hasPrograms,
    },
    {
      title: 'Staff',
      description: 'Add teachers, administrators and other staff members.',
      href: '/admin/collections/staff',
      complete: hasStaff,
    },
  ]
}
