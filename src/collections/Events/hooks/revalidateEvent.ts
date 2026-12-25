import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'
import { revalidatePath } from 'next/cache'

export const revalidateEvent: CollectionAfterChangeHook = ({ doc, previousDoc, req: { context } }) => {
  if (context?.disableRevalidate) {
    return doc
  }
  revalidatePath('/')

  if (doc?.slug) {
    revalidatePath(`/events/${doc.slug}`)
  }

  if (previousDoc?.slug && previousDoc.slug !== doc.slug) {
    revalidatePath(`/events/${previousDoc.slug}`)
  }

  return doc
}

export const revalidateDeleteNews: CollectionAfterDeleteHook = ({ doc, req: { context } }) => {
  if (context?.disableRevalidate) {
    return doc
  }
  revalidatePath('/')

  if (doc?.slug) {
    revalidatePath(`/events/${doc.slug}`)
  }

  return doc
}
