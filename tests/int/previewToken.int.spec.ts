import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPreviewToken, verifyPreviewToken } from '@/utilities/previewToken'

describe('Preview token security', () => {
  beforeEach(() => {
    process.env.PREVIEW_TOKEN_SECRET = 'test-preview-secret-at-least-32-characters'
  })

  const payload = {
    userId: 'user-123',
    collection: 'news' as const,
    documentId: 'article-456',
    slug: 'test-article',
    path: '/news/test-article',
  }

  it('creates and verifies a valid token', () => {
    const token = createPreviewToken(payload)
    const verified = verifyPreviewToken(token)

    expect(verified).not.toBeNull()
    expect(verified?.userId).toBe(payload.userId)
    expect(verified?.documentId).toBe(payload.documentId)
    expect(verified?.collection).toBe(payload.collection)
  })

  it('rejects a modified token', () => {
    const token = createPreviewToken(payload)
    const modified = `${token}tampered`

    expect(verifyPreviewToken(modified)).toBeNull()
  })

  it('rejects an invalid token', () => {
    expect(verifyPreviewToken('invalid.token')).toBeNull()
  })

  it('rejects tokens signed with a different secret', () => {
    const token = createPreviewToken(payload)

    process.env.PREVIEW_TOKEN_SECRET = 'another-preview-secret-at-least-32-characters'

    expect(verifyPreviewToken(token)).toBeNull()
  })

  it('rejects an expired token', () => {
    const token = createPreviewToken(payload)

    const decoded = JSON.parse(Buffer.from(token.split('.')[0], 'base64url').toString('utf8'))

    expect(decoded.expiresAt).toBeGreaterThan(Math.floor(Date.now() / 1000))

    vi.useFakeTimers()
    vi.setSystemTime(new Date((decoded.expiresAt + 1) * 1000))

    try {
      expect(verifyPreviewToken(token)).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })
})
