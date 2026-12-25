import type { PayloadRequest } from 'payload'
import { getPayload } from 'payload'

import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { NextRequest } from 'next/server'

import type { News, Page } from '@/payload-types'

import configPromise from '@payload-config'

import { canPreviewNews, canPreviewPage, isSafePreviewPath } from '@/utilities/previewAuthorization'

import { verifyPreviewToken } from '@/utilities/previewToken'

const forbidden = async (
  message = 'You are not allowed to preview this document.',
): Promise<Response> => {
  const draft = await draftMode()
  draft.disable()

  return new Response(message, { status: 403 })
}

export async function GET(req: NextRequest): Promise<Response> {
  const { searchParams } = new URL(req.url)
  const token = searchParams.get('token')

  if (!token) {
    return forbidden()
  }

  const tokenPayload = verifyPreviewToken(token)

  if (!tokenPayload) {
    return forbidden('The preview link is invalid or has expired.')
  }

  const payload = await getPayload({ config: configPromise })

  // Authenticate the request.
  let authenticatedUser

  try {
    const authResult = await payload.auth({
      req: req as unknown as PayloadRequest,
      headers: req.headers,
    })

    authenticatedUser = authResult.user
  } catch (error) {
    payload.logger.error({ err: error }, 'Preview authentication failed')
    return forbidden()
  }

  if (!authenticatedUser || String(authenticatedUser.id) !== tokenPayload.userId) {
    return forbidden()
  }

  // Retrieve the current user and role.
  let currentUser

  try {
    currentUser = await payload.findByID({
      collection: 'users',
      id: authenticatedUser.id,
      overrideAccess: true,
    })
  } catch (error) {
    payload.logger.error({ err: error }, 'Could not retrieve preview user')
    return forbidden()
  }

  const role = currentUser.role

  // Retrieve the requested document.
  let document: Page | News | null = null

  try {
    if (tokenPayload.collection === 'pages') {
      document = await payload.findByID({
        collection: 'pages',
        id: tokenPayload.documentId,
        draft: true,
        overrideAccess: true,
      })
    } else {
      document = await payload.findByID({
        collection: 'news',
        id: tokenPayload.documentId,
        draft: true,
        overrideAccess: true,
      })
    }
  } catch (error) {
    payload.logger.error({ err: error }, 'Could not retrieve preview document')
    return forbidden()
  }

  // Validate document identity against the signed token.
  if (
    !document ||
    String(document.id) !== tokenPayload.documentId ||
    document.slug !== tokenPayload.slug
  ) {
    return forbidden()
  }

  // Validate the expected redirect destination.
  const expectedPath =
    tokenPayload.collection === 'news'
      ? `/news/${encodeURIComponent(document.slug)}`
      : document.slug === 'home'
        ? '/'
        : `/${encodeURIComponent(document.slug)}`

  if (!isSafePreviewPath(tokenPayload.path, expectedPath)) {
    return forbidden('Invalid preview destination.')
  }

  // Enforce collection-specific authorization.
  if (tokenPayload.collection === 'pages') {
    if (!canPreviewPage(role)) {
      return forbidden()
    }
  } else {
    const news = document as News

    const authorIds = (news.authors ?? []).map((author) =>
      typeof author === 'object' && author !== null ? String(author.id) : String(author),
    )

    if (
      !canPreviewNews({
        role,
        workflowStatus: news.workflowStatus ?? 'draft',
        documentStatus: news._status,
        currentUserId: String(currentUser.id),
        authorIds,
      })
    ) {
      return forbidden()
    }
  }

  // Enable draft mode and redirect to the validated destination.
  const draft = await draftMode()
  draft.enable()

  redirect(expectedPath)
}
