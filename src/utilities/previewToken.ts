import { createHmac, timingSafeEqual } from 'node:crypto'

export type PreviewCollection = 'pages' | 'news'

export type PreviewTokenPayload = {
  userId: string
  collection: PreviewCollection
  documentId: string
  slug: string
  path: string
  expiresAt: number
}

const TOKEN_LIFETIME_SECONDS = 15 * 60

const getSecret = (): string => {
  const secret = process.env.PREVIEW_TOKEN_SECRET

  if (!secret || secret.length < 32) {
    throw new Error('PREVIEW_TOKEN_SECRET must contain at least 32 characters.')
  }

  return secret
}

const sign = (value: string): string =>
  createHmac('sha256', getSecret()).update(value).digest('base64url')

export const createPreviewToken = (
  payload: Omit<PreviewTokenPayload, 'expiresAt'>,
): string => {
  const completePayload: PreviewTokenPayload = {
    ...payload,
    expiresAt: Math.floor(Date.now() / 1000) + TOKEN_LIFETIME_SECONDS,
  }

  const encodedPayload = Buffer.from(JSON.stringify(completePayload)).toString('base64url')

  return `${encodedPayload}.${sign(encodedPayload)}`
}

export const verifyPreviewToken = (token: string): PreviewTokenPayload | null => {
  try {
    const [encodedPayload, suppliedSignature, ...extra] = token.split('.')

    if (!encodedPayload || !suppliedSignature || extra.length > 0) {
      return null
    }

    const expectedSignature = sign(encodedPayload)
    const expected = Buffer.from(expectedSignature)
    const supplied = Buffer.from(suppliedSignature)

    if (
      expected.length !== supplied.length ||
      !timingSafeEqual(expected, supplied)
    ) {
      return null
    }

    const payload = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8'),
    ) as PreviewTokenPayload

    if (
      typeof payload.userId !== 'string' ||
      typeof payload.documentId !== 'string' ||
      typeof payload.slug !== 'string' ||
      typeof payload.path !== 'string' ||
      !['pages', 'news'].includes(payload.collection) ||
      !Number.isInteger(payload.expiresAt) ||
      payload.expiresAt <= Math.floor(Date.now() / 1000)
    ) {
      return null
    }

    return payload
  } catch {
    return null
  }
}
