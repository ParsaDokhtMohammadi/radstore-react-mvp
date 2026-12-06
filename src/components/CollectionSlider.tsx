import { useEffect, useId, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function CollectionSlider({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  const track = useRef<HTMLDivElement>(null)
  const id = useId()
  const [edges, setEdges] = useState({ previous: false, next: false })

  useEffect(() => {
    const el = track.current!
    function measure() {
      const progress = Math.abs(el.scrollLeft)
      const previous = progress > 2
      const next = progress < el.scrollWidth - el.clientWidth - 2
      setEdges((old) =>
        old.previous === previous && old.next === next
          ? old
          : { previous, next },
      )
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    el.addEventListener('scroll', measure, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [])

  function move(direction: number) {
    const el = track.current
    const card = el?.firstElementChild
    if (!el || !card) return
    const gap = parseFloat(getComputedStyle(el).columnGap)
    const stride = card.getBoundingClientRect().width + gap
    const count = Math.max(1, Math.floor((el.clientWidth + gap + 1) / stride))
    el.scrollBy({ left: -direction * stride * count, behavior: 'auto' })
  }

  return (
    <div
      className="collection-slider"
      role="region"
      aria-label={label}
      aria-roledescription="اسلایدر"
    >
      <div
        ref={track}
        id={id}
        className="collection-track"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(event) => {
          if (
            event.target !== event.currentTarget ||
            !['ArrowLeft', 'ArrowRight'].includes(event.key)
          )
            return
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? 1 : -1)
        }}
      >
        {children}
      </div>
      {(edges.next || edges.previous) && (
        <div className="collection-controls">
          <button
            type="button"
            aria-controls={id}
            aria-label={'قبلی در ' + label}
            disabled={!edges.previous}
            onClick={() => move(-1)}
          >
            <ChevronRight size={17} />
          </button>
          <button
            type="button"
            aria-controls={id}
            aria-label={'بعدی در ' + label}
            disabled={!edges.next}
            onClick={() => move(1)}
          >
            <ChevronLeft size={17} />
          </button>
        </div>
      )}
    </div>
  )
}
