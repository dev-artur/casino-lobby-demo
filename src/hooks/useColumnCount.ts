import { useState, useEffect, type RefObject } from 'react'

function getColumns(width: number): number {
  if (width < 640) return 2
  if (width < 768) return 3
  if (width < 1024) return 4
  if (width < 1280) return 5
  return 6
}

export function useColumnCount(ref: RefObject<HTMLElement | null>): number {
  const [columns, setColumns] = useState(4)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0
      setColumns(getColumns(width))
    })

    observer.observe(el)
    setColumns(getColumns(el.clientWidth))

    return () => observer.disconnect()
  }, [ref])

  return columns
}
