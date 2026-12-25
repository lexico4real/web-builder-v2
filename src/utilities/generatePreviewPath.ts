import type { PayloadRequest } from 'payload'

import { createPreviewToken, type PreviewCollection } from './previewToken'

const collectionPrefixMap: Record<PreviewCollection, string> = {
  news: '/news',
  pages: '',
}

type Props = {
  collection: PreviewCollection
  documentId?: unknown
  slug?: string | null
  req: PayloadRequest
}

export const generatePreviewPath = ({
  collection,
  documentId,
  slug,
  req,
}: Props): string | null => {
  const user = req.user

  if (!user || (typeof documentId !== 'string' && typeof documentId !== 'number') || !slug) {
    return null
  }

  const path =
    collection === 'pages' && slug === 'home'
      ? '/'
      : `${collectionPrefixMap[collection]}/${encodeURIComponent(slug)}`

  const token = createPreviewToken({
    userId: String(user.id),
    collection,
    documentId: String(documentId),
    slug,
    path,
  })

  const params = new URLSearchParams({
    token,
  })

  return `/next/preview?${params.toString()}`
}
