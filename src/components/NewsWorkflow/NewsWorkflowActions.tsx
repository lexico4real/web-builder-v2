'use client'

import React, { useState } from 'react'

import { useAuth, useDocumentInfo } from '@payloadcms/ui'

type Action =
  'submit_for_review' | 'request_changes' | 'send_for_approval' | 'approve' | 'return_to_draft'

const actions: Record<
  Action,
  {
    label: string
  }
> = {
  submit_for_review: {
    label: 'Submit for Review',
  },

  request_changes: {
    label: 'Request Changes',
  },

  send_for_approval: {
    label: 'Send for Approval',
  },

  approve: {
    label: 'Approve',
  },

  return_to_draft: {
    label: 'Return to Draft',
  },
}

export const NewsWorkflowActions = () => {
  const { id, collectionSlug, initialData } = useDocumentInfo()
  const { user } = useAuth()

  const [loading, setLoading] = useState<Action | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (collectionSlug !== 'news' || !id || !user) {
    return null
  }

  const status = initialData?.workflowStatus
  const role = user.role

  const availableActions: Action[] = []

  /*
   * Draft → In Review
   *
   * Writers can submit their own articles.
   * Admins and Editors can also perform this transition.
   */
  if (status === 'draft' && ['admin', 'editor', 'news_writer', 'news_editor'].includes(role)) {
    availableActions.push('submit_for_review')
  }

  /*
   * In Review → Changes Requested
   */
  if (
    status === 'in_review' &&
    ['admin', 'editor', 'news_editor', 'news_approver'].includes(role)
  ) {
    availableActions.push('request_changes')
  }

  /*
   * In Review → Ready for Approval
   */
  if (status === 'in_review' && ['admin', 'editor', 'news_editor'].includes(role)) {
    availableActions.push('send_for_approval')
  }

  /*
   * Ready for Approval → Changes Requested
   */
  if (status === 'ready_for_approval' && ['admin', 'editor', 'news_approver'].includes(role)) {
    availableActions.push('request_changes')
  }

  /*
   * Ready for Approval → Approved
   */
  if (status === 'ready_for_approval' && ['admin', 'editor', 'news_approver'].includes(role)) {
    availableActions.push('approve')
  }

  /*
   * Changes Requested → Draft
   */
  if (
    status === 'changes_requested' &&
    ['admin', 'editor', 'news_writer', 'news_editor'].includes(role)
  ) {
    availableActions.push('return_to_draft')
  }

  if (!availableActions.length) {
    return null
  }

  const executeAction = async (action: Action) => {
    setLoading(action)
    setError(null)

    try {
      const response = await fetch(`/api/news/${id}/workflow`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result?.error ?? 'Unable to update workflow.')
      }

      window.location.reload()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to update workflow.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flexWrap: 'wrap',
      }}
    >
      {availableActions.map((action) => {
        const config = actions[action]

        return (
          <button
            key={action}
            type="button"
            disabled={loading !== null}
            onClick={() => executeAction(action)}
          >
            {loading === action ? 'Processing...' : config.label}
          </button>
        )
      })}

      {error && (
        <span
          role="alert"
          style={{
            width: '100%',
            color: 'var(--theme-error-500)',
          }}
        >
          {error}
        </span>
      )}
    </div>
  )
}
export default NewsWorkflowActions
