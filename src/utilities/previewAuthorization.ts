import type { PreviewCollection } from './previewToken'

type NewsPreviewStatus =
  'draft' | 'in_review' | 'changes_requested' | 'ready_for_approval' | 'approved'

type NewsPreviewAccess = {
  role: string
  workflowStatus: NewsPreviewStatus
  documentStatus: string | null | undefined
  currentUserId: string
  authorIds: string[]
}

export const isSafePreviewPath = (path: string, expectedPath: string): boolean => {
  if (
    !path.startsWith('/') ||
    path.startsWith('//') ||
    path.includes('\\') ||
    /[\u0000-\u001f\u007f]/.test(path)
  ) {
    return false
  }

  return path === expectedPath
}

export const canPreviewPage = (role: string): boolean => role === 'admin' || role === 'editor'

export const canPreviewNews = ({
  role,
  workflowStatus,
  documentStatus,
  currentUserId,
  authorIds,
}: NewsPreviewAccess): boolean => {
  if (role === 'admin' || role === 'editor') {
    return true
  }

  if (documentStatus !== 'draft') {
    return false
  }

  switch (role) {
    case 'news_writer':
      return (
        authorIds.includes(currentUserId) && ['draft', 'changes_requested'].includes(workflowStatus)
      )

    case 'news_editor':
      return ['in_review', 'changes_requested'].includes(workflowStatus)

    case 'news_approver':
      return ['ready_for_approval', 'approved'].includes(workflowStatus)

    default:
      return false
  }
}

export const canPreviewCollection = (collection: PreviewCollection, role: string): boolean => {
  if (collection === 'pages') {
    return canPreviewPage(role)
  }

  return ['admin', 'editor', 'news_writer', 'news_editor', 'news_approver'].includes(role)
}
