import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { Footer } from '@/Footer/Component'
import { Header } from '@/Header/Component'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'
import { SchoolTheme } from '@/components/SchoolTheme'
import { getSchoolSettings } from '@/utilities/school/getSchoolSettings'

import './globals.css'

import { getServerSideURL } from '@/utilities/getURL'
import { getMediaUrl } from '@/utilities/getMediaUrl'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [{ isEnabled }, schoolSettings] = await Promise.all([
    draftMode(),
    getSchoolSettings(),
  ])

  return (
    <html
      className={cn(GeistSans.variable, GeistMono.variable)}
      lang="en"
      suppressHydrationWarning
    >
      <body>
        <InitTheme />
        <SchoolTheme />

        <Providers school={schoolSettings}>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const schoolSettings = await getSchoolSettings()

  const favicon =
    schoolSettings.favicon && typeof schoolSettings.favicon === 'object'
      ? getMediaUrl(
          schoolSettings.favicon.url,
          schoolSettings.favicon.updatedAt,
        )
      : '/favicon.ico'

  return {
    metadataBase: new URL(getServerSideURL()),

    title: {
      default: schoolSettings.schoolName,
      template: `%s | ${schoolSettings.shortName || schoolSettings.schoolName}`,
    },

    description:
      schoolSettings.description ||
      `${schoolSettings.schoolName} - ${schoolSettings.motto || 'Inspiring Excellence'}`,

    icons: {
      icon: favicon,
      shortcut: favicon,
    },

    openGraph: mergeOpenGraph({
      siteName: schoolSettings.schoolName,
      title: schoolSettings.schoolName,
      description: schoolSettings.description || '',
    }),

    twitter: {
      card: 'summary_large_image',
      creator: '@payloadcms',
    },
  }
}