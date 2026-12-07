import { useCallback, useEffect, useRef, useState } from 'react'
import { EMAIL } from '../data/site'

export function useCopyEmail() {
  const [hint, setHint] = useState<string | null>(null)
  const timer = useRef<number | null>(null)

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setHint('Email copied')
    } catch {
      setHint(EMAIL)
    }

    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setHint(null), 2000)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'c') return
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const tag = (event.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      void copy()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [copy])

  return { hint, copy }
}
