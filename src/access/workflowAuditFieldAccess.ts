import type { FieldAccess } from 'payload'

export const workflowAuditFieldUpdateAccess: FieldAccess = ({ req }) => {
  return req.context?.newsWorkflowTransition === true
}
