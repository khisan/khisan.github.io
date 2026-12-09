import { Link, useLocation } from "react-router-dom"

export function Navbar({ variant = "home" }) {
  const isHome = variant === "home"
  const location = useLocation()
  const path = location.pathname === "/" ? "~" : `~${location.pathname}`

  const handleDownloadCv = async () => {
    const response = await fetch("/cv_resume.pdf")
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.download = "CV_Khisan Ihza Wahyu Rifaldi.pdf"
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#2f3542] bg-[#16181d] font-mono">
      <div
        className={`mx-auto flex h-14 items-center justify-between px-6 sm:px-8 max-w-[1152px]`}
      >
        <Link
          to="/"
          className="flex min-w-0 items-center gap-3 hover:opacity-90 transition-opacity"
          aria-label="khisan home"
        >
          <span className="hidden items-center gap-1.5 shrink-0 sm:flex">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </span>
          <span className="flex min-w-0 items-center gap-1.5 text-[12px] sm:text-[13px]">
            <span className="shrink-0 text-emerald-400">
              0xkhisan@portfolio
            </span>
            <span className="text-stone-500">:</span>
            <span className="truncate text-sky-400">{path}</span>
            <span className="shrink-0 text-stone-300">$</span>
            <span
              className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-stone-300/80 align-middle"
              aria-hidden="true"
            />
          </span>
        </Link>

        {isHome ? (
          <a
            // href="/cv_resume.pdf"
            // download="CV_Khisan Ihza Wahyu Rifaldi.pdf"
            onClick={handleDownloadCv}
            className="cursor-pointer inline-flex shrink-0 items-center gap-2 rounded-md border border-[#3a3f4b] bg-[#1f232b] px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-medium text-stone-200 hover:bg-[#2a2f39] hover:text-white transition-colors"
          >
            <span className="text-emerald-400">$</span>
            <span>Download CV</span>
          </a>
        ) : (
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-2 rounded-md border border-[#3a3f4b] bg-[#1f232b] px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-medium text-stone-200 hover:bg-[#2a2f39] hover:text-white transition-colors"
          >
            <span className="text-emerald-400">$</span>
            <span>cd ..</span>
          </Link>
        )}
      </div>
    </header>
  )
}
