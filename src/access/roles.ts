import type { User } from '@/payload-types'

export type UserRole = User['role']

type RoleUser = {
  role?: UserRole | null
}

const getRole = (user: unknown): UserRole | undefined => {
  if (!user || typeof user !== 'object') {
    return undefined
  }

  const role = (user as RoleUser).role

  return role ?? undefined
}

export const hasRole = (user: unknown, roles: UserRole[]): boolean => {
  const role = getRole(user)

  if (!role) {
    return false
  }

  return roles.includes(role)
}

export const isAdminRole = (user: unknown): boolean => {
  return hasRole(user, ['admin'])
}

export const isEditorRole = (user: unknown): boolean => {
  return hasRole(user, ['admin', 'editor'])
}

export const isNewsTeamRole = (user: unknown): boolean => {
  return hasRole(user, ['admin', 'editor', 'news_writer', 'news_editor', 'news_approver'])
}

export const isNewsWriterRole = (user: unknown): boolean => {
  return hasRole(user, ['news_writer'])
}

export const isNewsEditorRole = (user: unknown): boolean => {
  return hasRole(user, ['news_editor'])
}

export const isNewsApproverRole = (user: unknown): boolean => {
  return hasRole(user, ['news_approver'])
}

export const canPublishNews = (user: unknown): boolean => {
  return hasRole(user, ['admin', 'editor', 'news_approver'])
}
