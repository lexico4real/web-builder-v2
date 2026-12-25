import type { CollectionBeforeChangeHook } from 'payload'

export const setNewsAuthor: CollectionBeforeChangeHook = ({
  data,
  operation,
  originalDoc,
  req,
}) => {
  if (!req.user) {
    return data
  }

  const role = req.user.role

  if (role !== 'news_writer') {
    return data
  }

  // Automatically assign the creator as the author.
  if (operation === 'create') {
    return {
      ...data,
      authors: [req.user.id],
    }
  }

  // Prevent News Writers from changing article authors.
  if (operation === 'update' && originalDoc?.authors) {
    return {
      ...data,
      authors: originalDoc.authors,
    }
  }

  return data
}
