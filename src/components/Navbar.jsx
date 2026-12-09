import { Link } from "react-router-dom"

export function Navbar({ variant = "home" }) {
  const isHome = variant === "home"

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#E7E7E7]">
      <div
        className={`mx-auto flex h-16 items-center justify-between px-8 ${isHome ? "max-w-[1152px]" : "max-w-[1024px]"}`}
      >
        <Link
          to="/"
          className="text-[15px] font-semibold tracking-[-0.38px] text-[#080808] hover:opacity-80 transition-opacity"
          aria-label="maliux home"
        >
          0xkhisan
        </Link>

        {isHome ? (
          <a
            href="/cv_resume.pdf"
            download="CV_Khisan.pdf"
            className="inline-flex items-center justify-center rounded-full bg-[#050505] px-6 py-2 text-xs font-medium text-white hover:bg-[#1a1a1a] transition-colors"
          >
            Download CV
          </a>
        ) : (
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E7E7E7] bg-white px-4 py-2 text-xs font-medium text-[#080808] hover:bg-[#F3F3F3] transition-colors"
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            Back to works
          </Link>
        )}
      </div>
    </header>
  )
}
