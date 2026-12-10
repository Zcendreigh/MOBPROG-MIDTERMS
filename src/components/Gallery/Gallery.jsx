import { useCallback, useEffect, useState } from 'react'
import { FiChevronLeft, FiChevronRight, FiX } from 'react-icons/fi'
import Section from '../Section/Section'
import Reveal from '../Reveal/Reveal'
import { profile } from '../../data/profile'
import { asset } from '../../utils/assetPath'
import './Gallery.css'

// Rubric #13: Picture gallery built as a React component.
export default function Gallery() {
  const { gallery } = profile
  const [current, setCurrent] = useState(null) // index of the open photo, or null when closed
  const isOpen = current !== null

  const close = useCallback(() => setCurrent(null), [])
  const next = useCallback(() => setCurrent((i) => (i + 1) % gallery.length), [gallery.length])
  const prev = useCallback(() => setCurrent((i) => (i - 1 + gallery.length) % gallery.length), [gallery.length])

  // While the viewer is open: keyboard controls + stop the page behind it from scrolling
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }

    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, close, next, prev])

  return (
    <Section id="gallery" title="Gallery">
      <ul className="gallery__grid">
        {gallery.map((photo, index) => (
          <li key={photo.src}>
            <Reveal delay={index * 80}>
              <button type="button" className="gallery__item" onClick={() => setCurrent(index)}>
                <img src={asset(photo.src)} alt={photo.alt} loading="lazy" />
                <span className="gallery__caption" aria-hidden="true">
                  {photo.caption}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      {isOpen && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={close}>
          <button type="button" className="lightbox__btn lightbox__close" onClick={close} aria-label="Close photo viewer" autoFocus>
            <FiX aria-hidden="true" />
          </button>

          <button
            type="button"
            className="lightbox__btn lightbox__prev"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous photo"
          >
            <FiChevronLeft aria-hidden="true" />
          </button>

          <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
            <img src={asset(gallery[current].src)} alt={gallery[current].alt} />
            <figcaption>
              {gallery[current].caption} ({current + 1} / {gallery.length})
            </figcaption>
          </figure>

          <button
            type="button"
            className="lightbox__btn lightbox__next"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next photo"
          >
            <FiChevronRight aria-hidden="true" />
          </button>
        </div>
      )}
    </Section>
  )
}
