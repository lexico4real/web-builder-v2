import type { PayloadRequest } from 'payload'

export const isAdmin = ({ req }: { req: PayloadRequest }): boolean => {
  return req.user?.role === 'admin'
}