import * as React from "react"

const DRAG_THRESHOLD_PX = 4

type DragLock = "x" | "y" | null

type DragState = {
  startX: number
  startY: number
  startScrollLeft: number
  lock: DragLock
  isDragging: boolean
}

const initialState: DragState = {
  startX: 0,
  startY: 0,
  startScrollLeft: 0,
  lock: null,
  isDragging: false,
}

export function useHorizontalDragScroll<T extends HTMLElement>() {
  const scrollRef = React.useRef<T | null>(null)
  const dragStateRef = React.useRef<DragState>(initialState)

  const begin = React.useCallback((clientX: number, clientY: number) => {
    const node = scrollRef.current
    if (!node) {
      return
    }

    dragStateRef.current = {
      startX: clientX,
      startY: clientY,
      startScrollLeft: node.scrollLeft,
      lock: null,
      isDragging: true,
    }
  }, [])

  const end = React.useCallback(() => {
    dragStateRef.current.isDragging = false
    dragStateRef.current.lock = null
  }, [])

  const move = React.useCallback((clientX: number, clientY: number) => {
    const node = scrollRef.current
    const dragState = dragStateRef.current

    if (!node || !dragState.isDragging) {
      return false
    }

    const deltaX = clientX - dragState.startX
    const deltaY = clientY - dragState.startY

    if (!dragState.lock) {
      if (
        Math.abs(deltaX) < DRAG_THRESHOLD_PX &&
        Math.abs(deltaY) < DRAG_THRESHOLD_PX
      ) {
        return false
      }

      dragState.lock = Math.abs(deltaX) >= Math.abs(deltaY) ? "x" : "y"
    }

    if (dragState.lock !== "x") {
      return false
    }

    node.scrollLeft = dragState.startScrollLeft - deltaX
    return true
  }, [])

  const onTouchStart = React.useCallback(
    (event: React.TouchEvent<T>) => {
      const touch = event.touches[0]
      if (!touch) {
        return
      }
      begin(touch.clientX, touch.clientY)
    },
    [begin],
  )

  const onTouchMove = React.useCallback(
    (event: React.TouchEvent<T>) => {
      const touch = event.touches[0]
      if (!touch) {
        return
      }
      const didScroll = move(touch.clientX, touch.clientY)
      if (didScroll) {
        event.preventDefault()
      }
    },
    [move],
  )

  const onTouchEnd = React.useCallback(() => {
    end()
  }, [end])

  const onTouchCancel = React.useCallback(() => {
    end()
  }, [end])

  return {
    scrollRef,
    dragHandlers: {
      onTouchStart,
      onTouchMove,
      onTouchEnd,
      onTouchCancel,
    },
  }
}
