'use client'

import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef } from 'react'

type UseClickableCardType<T extends HTMLElement> = {
  cardRef: (node: T | null) => void
  linkRef: (node: HTMLAnchorElement | null) => void
}

interface Props {
  external?: boolean
  newTab?: boolean
  scroll?: boolean
}

function useClickableCard<T extends HTMLElement>({
  external = false,
  newTab = false,
  scroll = true,
}: Props): UseClickableCardType<T> {
  const router = useRouter()

  const cardNodeRef = useRef<T | null>(null)
  const linkNodeRef = useRef<HTMLAnchorElement | null>(null)

  const timeDown = useRef(0)
  const hasActiveParent = useRef(false)
  const pressedButton = useRef(0)

  const setCardRef = useCallback((node: T | null) => {
    cardNodeRef.current = node
  }, [])

  const setLinkRef = useCallback((node: HTMLAnchorElement | null) => {
    linkNodeRef.current = node
  }, [])

  const handleMouseDown = useCallback((e: MouseEvent) => {
    const target = e.target as Element | null

    if (!target) return

    const parent = target.closest('a')

    pressedButton.current = e.button

    if (!parent) {
      hasActiveParent.current = false
      timeDown.current = Date.now()
    } else {
      hasActiveParent.current = true
    }
  }, [])

  const handleMouseUp = useCallback(
    (e: MouseEvent) => {
      const linkNode = linkNodeRef.current

      if (!linkNode?.href) return

      const difference = Date.now() - timeDown.current

      if (
        difference <= 250 &&
        !hasActiveParent.current &&
        pressedButton.current === 0 &&
        !e.ctrlKey
      ) {
        if (external) {
          window.open(linkNode.href, newTab ? '_blank' : '_self')
        } else {
          router.push(linkNode.href, { scroll })
        }
      }
    },
    [external, newTab, router, scroll],
  )

  useEffect(() => {
    const cardNode = cardNodeRef.current

    if (!cardNode) return

    const abortController = new AbortController()

    cardNode.addEventListener('mousedown', handleMouseDown, {
      signal: abortController.signal,
    })

    cardNode.addEventListener('mouseup', handleMouseUp, {
      signal: abortController.signal,
    })

    return () => {
      abortController.abort()
    }
  }, [handleMouseDown, handleMouseUp])

  return {
    cardRef: setCardRef,
    linkRef: setLinkRef,
  }
}

export default useClickableCard
