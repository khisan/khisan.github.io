import { useEffect, useMemo, useRef, useState, useCallback } from "react"

const COLORS = [
  "from-indigo-500/20 to-purple-500/10",
  "from-purple-500/20 to-pink-500/10",
  "from-cyan-500/20 to-blue-500/10",
  "from-emerald-500/20 to-teal-500/10",
  "from-amber-500/20 to-orange-500/10",
  "from-rose-500/20 to-red-500/10",
]

function getColorForId(id) {
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash << 5) - hash + id.charCodeAt(i)
  return COLORS[Math.abs(hash) % COLORS.length]
}

function Skeleton({ className = "" }) {
  return (
    <div className={className + " relative overflow-hidden bg-gradient-to-br from-[#1E2028] via-[#1A1C23] to-[#1E2028] animate-pulse"}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-[shimmer_2s_infinite]" />
    </div>
  )
}

function getGradientStyle(gradient) {
  return { background: "linear-gradient(135deg, " + gradient.replace("from-", "").replace(" to-", ", ") + ")" }
}

export function ScreenshotGallery({ screenshots, singleProject = false }) {
  const [query, setQuery] = useState("")
  const [project, setProject] = useState("all")
  const [activeId, setActiveId] = useState(null)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [loadedImages, setLoadedImages] = useState(new Set())
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null)

  // Inject global keyframes once on mount
  useEffect(() => {
    if (typeof document === "undefined" || document.getElementById("screenshot-gallery-keyframes")) return
    const style = document.createElement("style")
    style.id = "screenshot-gallery-keyframes"
    style.textContent = "@keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } } @keyframes fadeInUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } } @keyframes scaleIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } } .animate-fade-in-up { animation: fadeInUp 0.4s ease-out forwards; } .animate-scale-in { animation: scaleIn 0.3s ease-out forwards; }"
    document.head.appendChild(style)
  }, [])

  const projects = useMemo(
    () => Array.from(new Set(screenshots.map((shot) => shot.project))).sort(),
    [screenshots],
  )

  const showProjectFilter = !singleProject && projects.length > 1
  const showSearch = screenshots.length > 3

  const filteredScreenshots = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return screenshots.filter((shot) => {
      const matchesProject = project === "all" || shot.project === project
      if (!matchesProject) return false
      if (!normalizedQuery) return true
      return [shot.title, shot.caption, shot.tag, shot.alt]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery)
    })
  }, [project, query, screenshots])

  const activeIndex = filteredScreenshots.findIndex((shot) => shot.id === activeId)
  const activeScreenshot = activeIndex >= 0 ? filteredScreenshots[activeIndex] : null

  const openScreenshot = useCallback((event, shot) => {
    triggerRef.current = event.currentTarget
    setActiveId(shot.id)
    setIsLightboxOpen(true)
    document.body.style.overflow = "hidden"
  }, [])

  const closeScreenshot = useCallback(() => {
    setIsLightboxOpen(false)
    setActiveId(null)
    document.body.style.overflow = ""
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  const showRelativeScreenshot = useCallback((offset) => {
    if (filteredScreenshots.length === 0) return
    const currentIndex = activeIndex >= 0 ? activeIndex : 0
    const nextIndex = (currentIndex + offset + filteredScreenshots.length) % filteredScreenshots.length
    setActiveId(filteredScreenshots[nextIndex].id)
  }, [activeIndex, filteredScreenshots])

  const handleImageLoad = useCallback((id) => {
    setLoadedImages((prev) => new Set([...prev, id]))
  }, [])

  useEffect(() => {
    if (!isLightboxOpen) return

    closeButtonRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeScreenshot()
      } else if (event.key === "ArrowRight") {
        event.preventDefault()
        showRelativeScreenshot(1)
      } else if (event.key === "ArrowLeft") {
        event.preventDefault()
        showRelativeScreenshot(-1)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [isLightboxOpen, closeScreenshot, showRelativeScreenshot])

  useEffect(() => {
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <div className="relative">
      {(showSearch || showProjectFilter) && (
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          {showSearch && (
            <label className="relative flex-1 min-w-0 group">
              <span className="absolute -top-2 left-3 text-[10px] font-medium uppercase tracking-wider text-indigo-400/60">
                Search
              </span>
              <div className="relative">
                <svg
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari halaman, fitur, atau detail..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl border border-[#2E3038] bg-[#121318]/80 backdrop-blur-sm text-sm text-slate-100 placeholder:text-slate-500/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all duration-200"
                />
              </div>
            </label>
          )}
          {showProjectFilter && (
            <label className="relative shrink-0 w-full sm:w-56 group">
              <span className="absolute -top-2 left-3 text-[10px] font-medium uppercase tracking-wider text-indigo-400/60">
                Project
              </span>
              <div className="relative">
                <select
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="appearance-none w-full pl-3.5 pr-10 py-3 rounded-xl border border-[#2E3038] bg-[#121318]/80 backdrop-blur-sm text-sm text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/50 transition-all duration-200 cursor-pointer"
                >
                  <option value="all">Semua project</option>
                  {projects.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </label>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-4 mb-5">
        <p className="text-sm font-medium text-slate-500" aria-live="polite">
          {filteredScreenshots.length} screenshot{filteredScreenshots.length === 1 ? "" : "s"}
        </p>
        {filteredScreenshots.length > 0 && (
          <span className="text-xs text-slate-400/60 font-mono">
            {showSearch || showProjectFilter ? "filtered" : "all"}
          </span>
        )}
      </div>

      {filteredScreenshots.length === 0 ? (
        <div className="relative rounded-[28px] border border-dashed border-[#2E3038]/50 bg-gradient-to-br from-[#1A1C23] to-[#16181F] p-12 sm:p-16 text-center overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-from)_0%,_transparent_70%)] from-indigo-500/10 via-transparent to-transparent" />
          <div className="relative flex flex-col items-center gap-4">
            <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/10 flex items-center justify-center">
              <svg className="w-10 h-10 text-indigo-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Belum ada screenshot</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400 max-w-xs">
                Tambahkan gambar ke <code className="text-slate-300 bg-[#121318] px-1.5 py-0.5 rounded text-xs font-mono">public/screenshots/</code> lalu entri di
                <code className="text-slate-300 bg-[#121318] px-1.5 py-0.5 rounded text-xs font-mono">src/data/screenshots.js</code>.
              </p>
            </div>
            {(query || project !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setQuery("")
                  setProject("all")
                }}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#353847] bg-[#121318]/50 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-[#252833] hover:border-indigo-500/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Reset filter
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          role="list"
          aria-label="Screenshot gallery"
        >
          {filteredScreenshots.map((shot, index) => (
            <article
              key={shot.id}
              role="listitem"
              className="group relative animate-fade-in-up"
              style={{ animationDelay: Math.min(index * 50, 300) + "ms" }}
            >
              <ScreenshotCard
                shot={shot}
                isLoaded={loadedImages.has(shot.id)}
                onLoad={() => handleImageLoad(shot.id)}
                onClick={(e) => openScreenshot(e, shot)}
              />
            </article>
          ))}
        </div>
      )}

      {isLightboxOpen && activeScreenshot && (
        <Lightbox
          screenshot={activeScreenshot}
          index={activeIndex}
          total={filteredScreenshots.length}
          onClose={closeScreenshot}
          onPrev={() => showRelativeScreenshot(-1)}
          onNext={() => showRelativeScreenshot(1)}
          hasNav={filteredScreenshots.length > 1}
          closeButtonRef={closeButtonRef}
        />
      )}
    </div>
  )
}

function ScreenshotCard({ shot, isLoaded, onLoad, onClick }) {
  const colorGradient = getColorForId(shot.id)
  const imgRef = useRef(null)
  const [failed, setFailed] = useState(false)

  // A cached image can finish loading before React attaches onLoad, which would
  // leave the skeleton up forever. Check the element state on mount as well.
  useEffect(() => {
    const img = imgRef.current
    if (!img || !img.complete) return
    if (img.naturalWidth > 0) onLoad()
    else setFailed(true)
  }, [onLoad, shot.src])

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={"Buka screenshot: " + shot.title}
      className="relative group w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#121318]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-gradient-to-br from-[#1E2028] to-[#1A1C23] border border-[#2E3038] transition-all duration-300 group-hover:border-indigo-500/30 group-hover:shadow-[0_20px_40px_-12px_rgb(99,102,241,0.25)] group-hover:-translate-y-1">
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={getGradientStyle(colorGradient)}
          aria-hidden="true"
        />

        {!isLoaded && !failed && (
          <Skeleton className="absolute inset-0" aria-hidden="true" />
        )}

        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-6 text-center">
            <svg className="w-8 h-8 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m0 3.75h.008v.008H12v-.008zM10.34 3.94l-7.5 12.99A1.5 1.5 0 004.14 19.5h15.72a1.5 1.5 0 001.3-2.57l-7.5-12.99a1.5 1.5 0 00-2.6 0z" />
            </svg>
            <p className="text-xs font-medium text-slate-400">Gambar gagal dimuat</p>
            <p className="text-[10px] font-mono text-slate-500 break-all">{shot.src}</p>
          </div>
        ) : (
          <img
            ref={imgRef}
            src={shot.src}
            alt={shot.alt ?? shot.title}
            loading="lazy"
            decoding="async"
            onLoad={onLoad}
            onError={() => setFailed(true)}
            className={`relative h-full w-full object-contain object-center p-3 transition-all duration-500 ${isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.02]"} group-hover:scale-[1.01]`}
            style={{ backgroundColor: "#121318" }}
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" aria-hidden="true" />

        <div className="absolute left-3 top-3 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
          <span className="rounded-full border border-white/10 bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            {shot.tag ?? "Web"}
          </span>
          <span className="rounded-full border border-white/10 bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium text-indigo-300 hidden sm:inline-flex">
            {shot.project}
          </span>
        </div>

        <div className="absolute right-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
          <div className="rounded-full bg-indigo-500/90 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-slate-950 flex items-center gap-1.5 shadow-lg shadow-indigo-500/25">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7z" />
            </svg>
            Lihat
          </div>
        </div>
      </div>

      <div className="mt-3.5 px-1">
        <h3 className="text-sm font-semibold text-white line-clamp-1 group-hover:text-indigo-300 transition-colors">
          {shot.title}
        </h3>
        {shot.caption && (
          <p className="mt-1.5 text-xs leading-relaxed text-slate-400/80 line-clamp-2">
            {shot.caption}
          </p>
        )}
      </div>
    </button>
  )
}

function Lightbox({ screenshot, index, total, onClose, onPrev, onNext, hasNav, closeButtonRef }) {
  const colorGradient = getColorForId(screenshot.id)

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/95 backdrop-blur-sm p-3 sm:p-6"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      aria-describedby="lightbox-desc"
    >
      <div className="relative flex max-h-[94vh] w-full max-w-7xl flex-col overflow-hidden rounded-[24px] border border-[#2E3038] bg-[#1A1C23] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] animate-scale-in">
        <div className="relative">
          <div className="absolute inset-0 opacity-5" aria-hidden="true" style={getGradientStyle(colorGradient)} />

          <div className="relative flex flex-1 items-center justify-center p-3 sm:p-6 min-h-[50vh]">
            <img
              src={screenshot.src}
              alt={screenshot.alt ?? screenshot.title}
              className="max-h-[75vh] w-auto object-contain"
              style={{ maxWidth: "100%" }}
            />
          </div>

          {hasNav && (
            <>
              <button
                type="button"
                onClick={onPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/10 p-2 text-slate-300 hover:bg-indigo-500/20 hover:border-indigo-500/30 hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-400"
                aria-label="Sebelumnya"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/10 p-2 text-slate-300 hover:bg-indigo-500/20 hover:border-indigo-500/30 hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-400"
                aria-label="Berikutnya"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        <div className="border-t border-[#2E3038] bg-slate-950/50 backdrop-blur-sm">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 sm:p-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="rounded-full bg-gradient-to-r from-indigo-500/20 to-purple-500/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-300 border border-indigo-500/20">
                  {screenshot.project}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {index + 1} / {total}
                </span>
              </div>
              <h3 id="lightbox-title" className="text-lg sm:text-xl font-bold text-white">
                {screenshot.title}
              </h3>
              <p id="lightbox-desc" className="mt-1.5 text-sm text-slate-400 hidden sm:block">
                Gunakan <span className="font-mono">\u2190 \u2192</span> untuk navigasi, Esc untuk tutup.
              </p>
            </div>

            <div className="flex items-center gap-2 sm:ml-auto">
              {screenshot.href && (
                <a
                  href={screenshot.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:from-indigo-400 hover:to-purple-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 shadow-lg shadow-indigo-500/25 transition-all"
                >
                  Buka project
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup lightbox"
                className="rounded-full bg-slate-950/80 backdrop-blur-sm border border-white/10 p-2 text-slate-300 hover:bg-slate-800 hover:border-white/20 hover:text-white transition-all duration-200 focus-visible:outline-2 focus-visible:outline-indigo-400"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {screenshot.caption && (
            <div className="px-4 sm:px-6 pb-4 sm:pb-6 border-t border-[#2E3038]/50">
              <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-slate-400/80">
                {screenshot.caption}
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="sr-only">
        Screenshot {index + 1} of {total}: {screenshot.title}. {screenshot.caption ?? ""}
      </p>
    </div>
  )
}