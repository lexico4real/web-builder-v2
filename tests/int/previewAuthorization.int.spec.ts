import { describe, expect, it } from 'vitest'
import { canPreviewNews, canPreviewPage, isSafePreviewPath } from '@/utilities/previewAuthorization'

describe('Preview authorization', () => {
  describe('Pages', () => {
    it('allows administrators and editors', () => {
      expect(canPreviewPage('admin')).toBe(true)
      expect(canPreviewPage('editor')).toBe(true)
    })

    it('rejects News team roles', () => {
      expect(canPreviewPage('news_writer')).toBe(false)
      expect(canPreviewPage('news_editor')).toBe(false)
      expect(canPreviewPage('news_approver')).toBe(false)
    })
  })

  describe('News writers', () => {
    const base = {
      role: 'news_writer',
      documentStatus: 'draft',
      currentUserId: 'user-1',
      authorIds: ['user-1'],
    }

    it('allows an author to preview their draft', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'draft',
        }),
      ).toBe(true)
    })

    it('allows an author to preview changes requested', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'changes_requested',
        }),
      ).toBe(true)
    })

    it('rejects another author’s article', () => {
      expect(
        canPreviewNews({
          ...base,
          authorIds: ['user-2'],
          workflowStatus: 'draft',
        }),
      ).toBe(false)
    })

    it('rejects articles outside writer workflow', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'in_review',
        }),
      ).toBe(false)
    })
  })

  describe('News editors', () => {
    const base = {
      role: 'news_editor',
      documentStatus: 'draft',
      currentUserId: 'editor-1',
      authorIds: [],
    }

    it('allows in-review articles', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'in_review',
        }),
      ).toBe(true)
    })

    it('allows articles returned for changes', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'changes_requested',
        }),
      ).toBe(true)
    })

    it('rejects articles awaiting approval', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'ready_for_approval',
        }),
      ).toBe(false)
    })
  })

  describe('News approvers', () => {
    const base = {
      role: 'news_approver',
      documentStatus: 'draft',
      currentUserId: 'approver-1',
      authorIds: [],
    }

    it('allows articles awaiting approval', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'ready_for_approval',
        }),
      ).toBe(true)
    })

    it('allows approved but unpublished articles', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'approved',
        }),
      ).toBe(true)
    })

    it('rejects articles still in review', () => {
      expect(
        canPreviewNews({
          ...base,
          workflowStatus: 'in_review',
        }),
      ).toBe(false)
    })
  })

  describe('Published documents', () => {
    it('rejects published News for non-admin roles', () => {
      expect(
        canPreviewNews({
          role: 'news_writer',
          workflowStatus: 'draft',
          documentStatus: 'published',
          currentUserId: 'user-1',
          authorIds: ['user-1'],
        }),
      ).toBe(false)
    })

    it('allows administrators to preview published News', () => {
      expect(
        canPreviewNews({
          role: 'admin',
          workflowStatus: 'draft',
          documentStatus: 'published',
          currentUserId: 'admin-1',
          authorIds: [],
        }),
      ).toBe(true)
    })
  })

  describe('Redirect validation', () => {
    it('accepts the expected local path', () => {
      expect(isSafePreviewPath('/news/example', '/news/example')).toBe(true)
    })

    it('rejects external and protocol-relative paths', () => {
      expect(isSafePreviewPath('//evil.example', '/news/example')).toBe(false)
      expect(isSafePreviewPath('https://evil.example', '/news/example')).toBe(false)
    })

    it('rejects backslashes and control characters', () => {
      expect(isSafePreviewPath('/\\evil.example', '/news/example')).toBe(false)
      expect(isSafePreviewPath('/news/\nexample', '/news/example')).toBe(false)
    })

    it('rejects paths different from the signed destination', () => {
      expect(isSafePreviewPath('/news/other', '/news/example')).toBe(false)
    })
  })
})
