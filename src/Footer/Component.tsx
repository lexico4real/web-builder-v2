import { getCachedGlobal } from '@/utilities/getGlobals'
import { getSchoolSettings } from '@/utilities/school/getSchoolSettings'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import { getSchoolInitials } from '@/utilities/school/getSchoolInitials'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'

import Link from 'next/link'
import React from 'react'

export async function Footer() {
  const [footerData, schoolSettings] = await Promise.all([
    getCachedGlobal('footer', 1)(),
    getSchoolSettings(),
  ])

  const navItems = footerData?.navItems || []

  const hasLogo =
    schoolSettings.logo &&
    typeof schoolSettings.logo === 'object'

  const socialLinks = [
    {
      label: 'Facebook',
      url: schoolSettings.facebook,
    },
    {
      label: 'Instagram',
      url: schoolSettings.instagram,
    },
    {
      label: 'LinkedIn',
      url: schoolSettings.linkedin,
    },
    {
      label: 'YouTube',
      url: schoolSettings.youtube,
    },
    {
      label: 'TikTok',
      url: schoolSettings.tiktok,
    },
  ].filter((social) => Boolean(social.url))

  return (
    <footer className="mt-auto bg-school-primary text-white">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* School Information */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label={`Go to ${schoolSettings.schoolName} homepage`}
            >
              {hasLogo ? (
                <Media
                  resource={schoolSettings.logo}
                  imgClassName="h-14 w-14 object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-white"
                >
                  {getSchoolInitials(schoolSettings.schoolName)}
                </span>
              )}

              <div>
                <p className="font-bold">
                  {schoolSettings.schoolName}
                </p>

                {schoolSettings.motto && (
                  <p className="mt-1 text-sm text-white/70">
                    {schoolSettings.motto}
                  </p>
                )}
              </div>
            </Link>

            {schoolSettings.description && (
              <p className="mt-5 text-sm leading-6 text-white/70">
                {schoolSettings.description}
              </p>
            )}
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold">Contact Us</h3>

            <div className="mt-4 space-y-3 text-sm text-white/70">
              {schoolSettings.address && (
                <p>{schoolSettings.address}</p>
              )}

              {schoolSettings.email && (
                <a
                  href={`mailto:${schoolSettings.email}`}
                  className="block transition hover:text-white"
                >
                  {schoolSettings.email}
                </a>
              )}

              {schoolSettings.phone && (
                <a
                  href={`tel:${schoolSettings.phone}`}
                  className="block transition hover:text-white"
                >
                  {schoolSettings.phone}
                </a>
              )}

              {schoolSettings.whatsapp && (
                <a
                  href={`https://wa.me/${schoolSettings.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition hover:text-white"
                >
                  WhatsApp Us
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>

            <nav className="mt-4 flex flex-col gap-3">
              {navItems.map(({ link }, index) => (
                <CMSLink
                  key={index}
                  {...link}
                  className="text-sm text-white/70 transition hover:text-white"
                />
              ))}
            </nav>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold">Follow Us</h3>

            {socialLinks.length > 0 ? (
              <nav className="mt-4 flex flex-col gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/70 transition hover:text-white"
                  >
                    {social.label}
                  </a>
                ))}
              </nav>
            ) : (
              <p className="mt-4 text-sm text-white/70">
                Follow us on social media for the latest updates.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/20 pt-6 text-sm text-white/70 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {schoolSettings.schoolName}. All rights reserved.
          </p>

          <ThemeSelector />
        </div>
      </div>
    </footer>
  )
}