import type { CollectionBeforeChangeHook, CollectionBeforeDeleteHook } from 'payload'

export const protectLastAdminUpdate: CollectionBeforeChangeHook = async ({
  data,
  originalDoc,
  operation,
  req,
}) => {
  // Only relevant when updating an existing user
  if (operation !== 'update' || !originalDoc) {
    return data
  }

  // Only relevant when the existing user is an administrator
  if (originalDoc.role !== 'admin') {
    return data
  }

  // The administrator is keeping their administrator role
  if (data.role === undefined || data.role === 'admin') {
    return data
  }

  const admins = await req.payload.find({
    collection: 'users',
    where: {
      role: {
        equals: 'admin',
      },
    },
    limit: 2,
    depth: 0,
  })

  if (admins.totalDocs <= 1) {
    throw new Error('You cannot remove the administrator role from the last administrator.')
  }

  return data
}

export const protectLastAdminDelete: CollectionBeforeDeleteHook = async ({ id, req }) => {
  const user = await req.payload.findByID({
    collection: 'users',
    id,
    depth: 0,
  })

  if (user.role !== 'admin') {
    return
  }

  const admins = await req.payload.find({
    collection: 'users',
    where: {
      role: {
        equals: 'admin',
      },
    },
    limit: 2,
    depth: 0,
  })

  if (admins.totalDocs <= 1) {
    throw new Error('You cannot delete the last administrator.')
  }
}