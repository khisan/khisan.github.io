import { useCallback, useEffect, useRef, useState } from "react"

const MIN_SCALE = 1
const MAX_SCALE = 4
const ZOOM_STEP = 0.5

function clampScale(value) {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, value))
}

/**
 * Full-screen zoom viewer for gallery images.
 * Zoom with the mouse wheel or buttons, pan by dragging while zoomed,
 * double-click toggles between fit and zoomed, arrows navigate, Esc closes.
 *
 * @param {Array<{src: string, alt: string, caption?: string}>} images
 * @param {number} index Currently displayed image.
 * @param {() => void} onClose
 * @param {(index: number) => void} onNavigate
 */
export function ImageLightbox({ images, index, onClose, onNavigate }) {
  const [scale, setScale] = useState(MIN_SCALE)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)

  const containerRef = useRef(null)
  const closeButtonRef = useRef(null)
  const dragRef = useRef(null)
  const scaleRef = useRef(scale)
  const panRef = useRef(pan)

  const currentImage = images[index]
  const hasNavigation = images.length > 1

  useEffect(() => {
    scaleRef.current = scale
    panRef.current = pan
  }, [scale, pan])

  // Lock body scroll while the viewer is open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  const clampPan = useCallback((candidate, forScale) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return candidate
    const maxX = (rect.width * (forScale - 1)) / 2
    const maxY = (rect.height * (forScale - 1)) / 2
    return {
      x: Math.min(maxX, Math.max(-maxX, candidate.x)),
      y: Math.min(maxY, Math.max(-maxY, candidate.y)),
    }
  }, [])

  const zoomTo = useCallback(
    (nextScale, centerPoint) => {
      const clamped = clampScale(nextScale)
      const currentScale = scaleRef.current
      if (clamped === currentScale) return

      if (centerPoint) {
        // Keep the point under the cursor stationary while scaling.
        const ratio = clamped / currentScale
        const nextPan = {
          x: centerPoint.x - (centerPoint.x - panRef.current.x) * ratio,
          y: centerPoint.y - (centerPoint.y - panRef.current.y) * ratio,
        }
        setPan(clampPan(nextPan, clamped))
      } else {
        setPan((prevPan) => clampPan(prevPan, clamped))
      }
      setScale(clamped)
    },
    [clampPan],
  )

  const zoomIn = useCallback(() => zoomTo(scaleRef.current + ZOOM_STEP), [zoomTo])
  const zoomOut = useCallback(() => zoomTo(scaleRef.current - ZOOM_STEP), [zoomTo])
  const resetZoom = useCallback(() => {
    setScale(MIN_SCALE)
    setPan({ x: 0, y: 0 })
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const onWheel = (event) => {
      event.preventDefault()
      const rect = container.getBoundingClientRect()
      const centerPoint = {
        x: event.clientX - (rect.left + rect.width / 2),
        y: event.clientY - (rect.top + rect.height / 2),
      }
      const direction = event.deltaY < 0 ? 1 : -1
      zoomTo(scaleRef.current + direction * ZOOM_STEP, centerPoint)
    }

    container.addEventListener("wheel", onWheel, { passive: false })
    return () => container.removeEventListener("wheel", onWheel)
  }, [zoomTo])

  const goToImage = useCallback(
    (nextIndex) => {
      setScale(MIN_SCALE)
      setPan({ x: 0, y: 0 })
      onNavigate(nextIndex)
    },
    [onNavigate],
  )

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose()
      } else if (event.key === "ArrowRight" && hasNavigation) {
        goToImage((index + 1) % images.length)
      } else if (event.key === "ArrowLeft" && hasNavigation) {
        goToImage((index - 1 + images.length) % images.length)
      } else if (event.key === "+" || event.key === "=") {
        zoomIn()
      } else if (event.key === "-") {
        zoomOut()
      } else if (event.key === "0") {
        resetZoom()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [goToImage, hasNavigation, images.length, index, onClose, resetZoom, zoomIn, zoomOut])

  const goToPrevious = () => goToImage((index - 1 + images.length) % images.length)
  const goToNext = () => goToImage((index + 1) % images.length)

  const handlePointerDown = (event) => {
    if (scaleRef.current <= MIN_SCALE) return
    dragRef.current = {
      pointerId: event.pointerId,
      lastX: event.clientX,
      lastY: event.clientY,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
  }

  const handlePointerMove = (event) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const deltaX = event.clientX - drag.lastX
    const deltaY = event.clientY - drag.lastY
    drag.lastX = event.clientX
    drag.lastY = event.clientY
    setPan((prevPan) =>
      clampPan({ x: prevPan.x + deltaX, y: prevPan.y + deltaY }, scaleRef.current),
    )
  }

  const endDrag = (event) => {
    if (dragRef.current?.pointerId !== event.pointerId) return
    dragRef.current = null
    setIsDragging(false)
  }

  const handleDoubleClick = () => {
    if (scaleRef.current > MIN_SCALE) resetZoom()
    else zoomTo(2.5)
  }

  if (!currentImage) return null

  return (
    <div
      className="fixed inset-0 z-[70] flex flex-col bg-slate-950/95 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Zoomed screenshot"
    >
      <div className="flex items-center justify-between gap-3 px-4 py-3 text-white">
        <span className="text-sm font-medium text-slate-300">
          {index + 1} / {images.length}
        </span>

        <div className="flex items-center gap-2">
          <LightboxButton onClick={zoomOut} label="Zoom out" disabled={scale <= MIN_SCALE}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3M8 11h6" />
            </svg>
          </LightboxButton>
          <span className="min-w-12 text-center text-sm font-medium tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <LightboxButton onClick={zoomIn} label="Zoom in" disabled={scale >= MAX_SCALE}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
            </svg>
          </LightboxButton>
          <LightboxButton onClick={resetZoom} label="Reset zoom" disabled={scale <= MIN_SCALE}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" />
            </svg>
          </LightboxButton>
          <LightboxButton ref={closeButtonRef} onClick={onClose} label="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </LightboxButton>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative flex flex-1 items-center justify-center overflow-hidden px-14 py-2"
        style={{ cursor: scale > MIN_SCALE ? (isDragging ? "grabbing" : "grab") : "zoom-in" }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={handleDoubleClick}
      >
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          draggable={false}
          className="max-h-full max-w-full select-none object-contain"
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
            transition: isDragging ? "none" : "transform 200ms ease-out",
          }}
        />

        {hasNavigation && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/10 p-2.5 text-slate-300 hover:bg-indigo-500/20 hover:border-indigo-500/30 hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-400"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/10 p-2.5 text-slate-300 hover:bg-indigo-500/20 hover:border-indigo-500/30 hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-400"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {currentImage.caption && (
        <p className="px-6 pb-5 pt-1 text-center text-sm leading-relaxed text-slate-400">
          {currentImage.caption}
        </p>
      )}
    </div>
  )
}

function LightboxButton({ children, onClick, label, disabled = false, ref }) {
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/10 p-2 text-slate-300 hover:bg-indigo-500/20 hover:border-indigo-500/30 hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  )
}
