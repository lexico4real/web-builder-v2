import type { Endpoint } from 'payload'

import { transitionNewsWorkflow, type NewsWorkflowAction } from '../workflow'

const validActions: NewsWorkflowAction[] = [
  'submit_for_review',
  'request_changes',
  'send_for_approval',
  'approve',
  'return_to_draft',
]

export const transitionNewsWorkflowEndpoint: Endpoint = {
  path: '/:id/workflow',
  method: 'post',

  handler: async (req) => {
    if (!req.user) {
      return Response.json(
        {
          error: 'Authentication required.',
        },
        {
          status: 401,
        },
      )
    }

    const id = req.routeParams?.id

    if (typeof id !== 'string' || !id) {
      return Response.json(
        {
          error: 'News ID is required.',
        },
        {
          status: 400,
        },
      )
    }

    if (!req.json) {
      return Response.json(
        {
          error: 'Request body is not available.',
        },
        {
          status: 400,
        },
      )
    }

    let body: {
      action?: NewsWorkflowAction
    }

    try {
      body = await req.json?.()
    } catch {
      return Response.json(
        {
          error: 'Invalid request body.',
        },
        {
          status: 400,
        },
      )
    }

    const { action } = body

    if (!action || !validActions.includes(action)) {
      return Response.json(
        {
          error: 'Invalid workflow action.',
          validActions,
        },
        {
          status: 400,
        },
      )
    }

    try {
      const news = await transitionNewsWorkflow({
        req,
        id,
        action,
      })

      return Response.json({
        success: true,
        news,
      })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to transition news workflow.'

      return Response.json(
        {
          success: false,
          error: message,
        },
        {
          status: 403,
        },
      )
    }
  },
}
