import type { PayloadRequest } from 'payload'

import type { News } from '@/payload-types'

export type NewsWorkflowStatus = NonNullable<News['workflowStatus']>

export type NewsWorkflowAction =
  'submit_for_review' | 'request_changes' | 'send_for_approval' | 'approve' | 'return_to_draft'

const roleCanPerformAction = (role: string | undefined, action: NewsWorkflowAction): boolean => {
  if (role === 'admin' || role === 'editor') {
    return true
  }

  switch (action) {
    case 'submit_for_review':
      return role === 'news_writer' || role === 'news_editor'

    case 'request_changes':
      return role === 'news_editor' || role === 'news_approver'

    case 'send_for_approval':
      return role === 'news_editor'

    case 'approve':
      return role === 'news_approver'

    case 'return_to_draft':
      return role === 'news_writer' || role === 'news_editor'

    default:
      return false
  }
}

const getNextStatus = (
  currentStatus: NewsWorkflowStatus,
  action: NewsWorkflowAction,
): NewsWorkflowStatus => {
  switch (action) {
    case 'submit_for_review':
      if (currentStatus !== 'draft') {
        throw new Error('Only draft news can be submitted for review.')
      }

      return 'in_review'

    case 'request_changes':
      if (currentStatus !== 'in_review' && currentStatus !== 'ready_for_approval') {
        throw new Error('News is not currently available for changes.')
      }

      return 'changes_requested'

    case 'send_for_approval':
      if (currentStatus !== 'in_review') {
        throw new Error('Only news in review can be sent for approval.')
      }

      return 'ready_for_approval'

    case 'approve':
      if (currentStatus !== 'ready_for_approval') {
        throw new Error('Only news ready for approval can be approved.')
      }

      return 'approved'

    case 'return_to_draft':
      if (currentStatus !== 'changes_requested') {
        throw new Error('Only news with requested changes can be returned to draft.')
      }

      return 'draft'

    default:
      throw new Error('Invalid workflow action.')
  }
}

export const transitionNewsWorkflow = async ({
  req,
  id,
  action,
}: {
  req: PayloadRequest
  id: string
  action: NewsWorkflowAction
}): Promise<News> => {
  const user = req.user

  if (!user) {
    throw new Error('Authentication required.')
  }

  if (!roleCanPerformAction(user.role, action)) {
    throw new Error(`You do not have permission to perform "${action}" on news.`)
  }

  const news = await req.payload.findByID({
    collection: 'news',
    id,
    depth: 0,
    overrideAccess: false,
    user,
  })

  const currentStatus = news.workflowStatus

  /*
   * Writers can only submit articles they authored.
   */
  if (action === 'submit_for_review' && user.role === 'news_writer') {
    const authorIds = (news.authors ?? []).map((author) =>
      typeof author === 'object' ? author.id : author,
    )

    if (!authorIds.includes(user.id)) {
      throw new Error('You can only submit your own news articles for review.')
    }
  }

  const nextStatus = getNextStatus(currentStatus, action)

  const performedAt = new Date().toISOString()

  const history = [
    ...(news.workflowHistory ?? []),
    {
      action,
      from: currentStatus,
      to: nextStatus,
      performedBy: user.id,
      performedAt,
    },
  ]

  const updated = await req.payload.update({
    collection: 'news',
    id,
    data: {
      workflowStatus: nextStatus,
      workflowLastAction: action,
      workflowLastActionBy: user.id,
      workflowLastActionAt: performedAt,
      workflowHistory: history,
    },
    depth: 0,
    overrideAccess: false,
    user,
    context: {
      newsWorkflowTransition: true,
    },
  })

  return updated
}
