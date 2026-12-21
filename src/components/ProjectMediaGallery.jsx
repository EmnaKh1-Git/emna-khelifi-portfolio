import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function ProjectMediaGallery({ id, media, projectName, fallbackImage, fallbackAlt }) {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const items = media?.length
    ? media
    : fallbackImage
      ? [{ type: 'image', src: fallbackImage, alt: fallbackAlt ?? `${projectName} preview` }]
      : []

  function navigate(direction) {
    const nextIndex = Math.max(0, Math.min(items.length - 1, activeIndex + direction))
    const track = trackRef.current

    if (track) {
      track.scrollTo({
        left: nextIndex * track.clientWidth,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }

    setActiveIndex(nextIndex)
  }

  function updateActiveIndex() {
    const track = trackRef.current
    if (!track?.clientWidth) return

    const nextIndex = Math.min(items.length - 1, Math.round(track.scrollLeft / track.clientWidth))
    setActiveIndex((currentIndex) => currentIndex === nextIndex ? currentIndex : nextIndex)
  }

  return (
    <div className="project-thumbnail">
      {items.length > 0 && (
        <>
          <div
            className="project-media-track"
            id={id}
            ref={trackRef}
            role="group"
            aria-roledescription="carousel"
            aria-label={`${projectName} project interfaces`}
            tabIndex={0}
            onScroll={updateActiveIndex}
          >
            {items.map((item, index) => (
              <div
                className="project-media-slide"
                key={item.src}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${items.length}`}
              >
                {item.type === 'video' ? (
                  <video controls playsInline preload="metadata" aria-label={`${projectName} video preview`}>
                    <source src={item.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                ) : (
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                )}
              </div>
            ))}
          </div>
          {items.length > 1 && (
            <div className="project-gallery-controls">
              <button
                className="project-gallery-control is-previous"
                type="button"
                aria-label={`Previous interface for ${projectName}`}
                aria-controls={id}
                disabled={activeIndex === 0}
                onClick={() => navigate(-1)}
              >
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <span className="project-gallery-count" aria-live="polite" aria-atomic="true">
                {activeIndex + 1} / {items.length}
              </span>
              <button
                className="project-gallery-control is-next"
                type="button"
                aria-label={`Next interface for ${projectName}`}
                aria-controls={id}
                disabled={activeIndex === items.length - 1}
                onClick={() => navigate(1)}
              >
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
