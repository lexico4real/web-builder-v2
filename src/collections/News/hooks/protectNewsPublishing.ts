import type { CollectionBeforeChangeHook } from 'payload'

import { canPublishNews } from '@/access/roles'

export const protectNewsPublishing: CollectionBeforeChangeHook = ({
  data,
  originalDoc,
  req,
  operation,
}) => {
  /*
   * Publishing only applies to existing documents.
   */
  if (operation !== 'update' || !originalDoc) {
    return data
  }

  const isTryingToPublish = data._status === 'published' && originalDoc._status !== 'published'

  if (!isTryingToPublish) {
    return data
  }

  if (!canPublishNews(req.user)) {
    throw new Error('You do not have permission to publish news.')
  }

  if (data.workflowStatus !== 'approved') {
    throw new Error('News must be approved before it can be published.')
  }

  return data
}
