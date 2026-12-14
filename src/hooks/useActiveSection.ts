import { useEffect, useState } from 'react'

/**
 * Modo celular: devolve o `id` da seção com maior área visível (research.md R8).
 */
export function useActiveSection(ids: readonly string[], initial: string): string {
  const [active, setActive] = useState(initial)

  useEffect(() => {
    const ratios = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRect.height : 0)
        }
        let best = ''
        let bestHeight = 0
        for (const [id, height] of ratios) {
          if (height > bestHeight) {
            best = id
            bestHeight = height
          }
        }
        if (best) setActive(best)
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    )
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [ids])

  return active
}
