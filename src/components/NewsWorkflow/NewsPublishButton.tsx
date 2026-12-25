'use client'

import React from 'react'

import { PublishButton, useAuth, useDocumentInfo } from '@payloadcms/ui'

export default function NewsPublishButton() {
  const { user } = useAuth()
  const { collectionSlug, initialData } = useDocumentInfo()

  if (collectionSlug !== 'news') {
    return null
  }

  if (!user) {
    return null
  }

  const role = user.role
  const workflowStatus = initialData?.workflowStatus

  /*
   * Only these roles can publish News.
   */
  const canPublishRole = ['admin', 'editor', 'news_approver'].includes(role)

  if (!canPublishRole) {
    return null
  }

  /*
   * News must pass the editorial workflow before publishing.
   */
  if (workflowStatus !== 'approved') {
    return null
  }

  return <PublishButton />
}
