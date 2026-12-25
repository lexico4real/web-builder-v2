import type { CollectionBeforeChangeHook } from 'payload'

type WorkflowStatus =
  'draft' | 'in_review' | 'changes_requested' | 'ready_for_approval' | 'approved'

const can = (role: string | undefined, roles: string[]) => {
  return Boolean(role && roles.includes(role))
}

export const protectNewsWorkflow: CollectionBeforeChangeHook = ({
  data,
  originalDoc,
  req,
  operation,
}) => {
  /*
   * CREATE
   *
   * Every new News article must start as draft.
   */
  if (operation === 'create') {
    const workflowStatus = data.workflowStatus ?? 'draft'

    if (workflowStatus !== 'draft') {
      throw new Error('New news articles must start as draft.')
    }

    data.workflowStatus = 'draft'

    return data
  }

  /*
   * There is nothing to compare against.
   */
  if (!originalDoc) {
    return data
  }

  const role = req.user?.role

  /*
   * Existing documents created before workflowStatus was added
   * may not have a value. Treat those documents as draft.
   */
  const previousStatus = (originalDoc.workflowStatus ?? 'draft') as WorkflowStatus

  /*
   * Payload normally provides the merged document here, but
   * fall back to the previous status so a partial update does
   * not accidentally become an undefined transition.
   */
  const nextStatus = (data.workflowStatus ?? previousStatus) as WorkflowStatus

  /*
   * No workflow transition.
   *
   * Editing title, content, image, etc. should not trigger
   * workflow authorization.
   */
  if (previousStatus === nextStatus) {
    return data
  }

  /*
   * DRAFT → IN REVIEW
   */
  if (previousStatus === 'draft' && nextStatus === 'in_review') {
    if (!can(role, ['admin', 'editor', 'news_writer', 'news_editor'])) {
      throw new Error('You do not have permission to submit news for review.')
    }

    return data
  }

  /*
   * IN REVIEW → CHANGES REQUESTED
   */
  if (previousStatus === 'in_review' && nextStatus === 'changes_requested') {
    if (!can(role, ['admin', 'editor', 'news_editor', 'news_approver'])) {
      throw new Error('You do not have permission to request changes.')
    }

    return data
  }

  /*
   * IN REVIEW → READY FOR APPROVAL
   */
  if (previousStatus === 'in_review' && nextStatus === 'ready_for_approval') {
    if (!can(role, ['admin', 'editor', 'news_editor'])) {
      throw new Error('You do not have permission to submit news for approval.')
    }

    return data
  }

  /*
   * READY FOR APPROVAL → CHANGES REQUESTED
   */
  if (previousStatus === 'ready_for_approval' && nextStatus === 'changes_requested') {
    if (!can(role, ['admin', 'editor', 'news_approver'])) {
      throw new Error('You do not have permission to request changes.')
    }

    return data
  }

  /*
   * CHANGES REQUESTED → DRAFT
   */
  if (previousStatus === 'changes_requested' && nextStatus === 'draft') {
    if (!can(role, ['admin', 'editor', 'news_writer', 'news_editor'])) {
      throw new Error('You do not have permission to return news to draft.')
    }

    return data
  }

  /*
   * READY FOR APPROVAL → APPROVED
   */
  if (previousStatus === 'ready_for_approval' && nextStatus === 'approved') {
    if (!can(role, ['admin', 'editor', 'news_approver'])) {
      throw new Error('You do not have permission to approve news.')
    }

    return data
  }

  throw new Error(`Invalid news workflow transition: ${previousStatus} → ${nextStatus}.`)
}
