import type { Access, Where } from 'payload'

const fullNewsAccessRoles = ['admin', 'editor'] as const

const canFullyManageNews = (role?: string) => {
  return fullNewsAccessRoles.includes(role as (typeof fullNewsAccessRoles)[number])
}

export const canCreateNews: Access = ({ req }) => {
  const role = req.user?.role

  return Boolean(
    req.user &&
    ['admin', 'editor', 'news_writer', 'news_editor', 'news_approver'].includes(role as string),
  )
}

export const canReadNews: Access = ({ req }) => {
  return Boolean(req.user)
}

export const canUpdateNews: Access = ({ req }): boolean | Where => {
  const user = req.user

  if (!user) {
    return false
  }

  const role = user.role

  /*
   * Admins and Editors have unrestricted News access.
   */
  if (canFullyManageNews(role)) {
    return true
  }

  /*
   * News Approvers can work on articles awaiting approval.
   *
   * They must still be in Payload's draft state. Once the
   * article is published, they cannot edit/unpublish it.
   */
  if (role === 'news_approver') {
    return {
      and: [
        {
          _status: {
            equals: 'draft',
          },
        },
        {
          workflowStatus: {
            in: ['ready_for_approval', 'approved'],
          },
        },
      ],
    }
  }

  /*
   * News Editors can edit articles during editorial review
   * and articles returned for changes.
   *
   * They cannot publish.
   */
  if (role === 'news_editor') {
    return {
      and: [
        {
          _status: {
            equals: 'draft',
          },
        },
        {
          workflowStatus: {
            in: ['in_review', 'changes_requested'],
          },
        },
      ],
    }
  }

  /*
   * News Writers can only edit their own articles while
   * they are under writer control.
   */
  if (role === 'news_writer') {
    return {
      and: [
        {
          _status: {
            equals: 'draft',
          },
        },
        {
          workflowStatus: {
            in: ['draft', 'changes_requested'],
          },
        },
        {
          authors: {
            contains: user.id,
          },
        },
      ],
    }
  }

  return false
}

export const canDeleteNews: Access = ({ req }) => {
  const role = req.user?.role

  return Boolean(req.user && canFullyManageNews(role))
}
