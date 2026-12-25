import type { Access } from 'payload'

export const authenticatedOrEditor: Access = ({ req: { user } }) => {
  if (!user) {
    return false
  }

  return user.role === 'admin' || user.role === 'editor'
}
