import { useState } from "react"
import { Link, useParams } from "react-router-dom"
import { Navbar } from "./Navbar"
import { ImageLightbox } from "./ImageLightbox"
import { projects } from "../data/projects"

export function ProjectDetailPage() {
  const { slug } = useParams()
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="min-h-screen bg-white text-[#080808]">
        <Navbar variant="detail" />
        <main className="mx-auto max-w-[1024px] px-8 py-16">
          <p className="text-xs font-medium text-[#555555] mb-2">Not found</p>
          <h1 className="text-[30px] leading-[38px] font-bold tracking-[-0.5px] mb-4">
            Project not found
          </h1>
          <p className="text-sm text-[#555555] mb-6">
            The project you’re looking for doesn’t exist.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#E7E7E7] bg-white px-4 py-2 text-xs font-medium text-[#080808] hover:bg-[#F3F3F3]"
          >
            Back to works
          </Link>
        </main>
      </div>
    )
  }

  const galleryItems = project.gallery || []
  const images = [
    ...(project.preview
      ? [{ src: project.preview, caption: project.previewCaption || "" }]
      : []),
    ...galleryItems,
  ].filter((item) => item.src)

  const lightboxImages = images.map((item, index) => ({
    src: item.src,
    alt: item.caption || `${project.name} screenshot ${index + 1}`,
    caption: item.caption || "",
  }))

  const isMobileApp = project.category === "Mobile App"

  return (
    <div className="min-h-screen bg-white text-[#080808]">
      <Navbar variant="detail" />

      <main className="mx-auto max-w-[1152px] px-8 py-12">
        {/* Project header */}
        <section className="mb-10">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mb-4 overflow-hidden"
            style={{
              backgroundColor: project.iconSrc
                ? "transparent"
                : project.iconBg || "#C8FF55",
            }}
          >
            {project.iconSrc ? (
              <img
                src={project.iconSrc}
                alt=""
                className="w-12 h-12"
                aria-hidden="true"
              />
            ) : project.iconText ? (
              <span
                className="text-[20px] font-bold italic leading-7"
                style={{ color: project.iconFg || "#080808" }}
              >
                {project.iconText}
              </span>
            ) : (
              <span
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: project.iconFg || "#080808" }}
              />
            )}
          </div>

          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h1 className="text-[30px] leading-[38px] font-bold tracking-[-0.5px] text-[#080808]">
                {project.name}
              </h1>
              <p className="mt-1 text-sm leading-[22px] text-[#555555]">
                {project.tagline}
              </p>
            </div>

            {project.href && project.href !== "#" && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#E7E7E7] bg-white px-4 py-2 text-xs font-medium text-[#080808] hover:bg-[#F3F3F3] transition-colors shrink-0"
              >
                <span>{project.linkLabel || "Visit site"}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            )}
          </div>

          {/* Metadata */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-5 gap-x-6 gap-y-6 pt-8 border-t border-[#E7E7E7]">
            <MetaField label="Type" value={project.type} />
            <div className="col-span-2 md:col-span-2">
              <MetaField label="Client" value={project.client} />
            </div>
            <MetaField label="Category" value={project.category} />
            <MetaField label="Year" value={project.year} />
          </div>
        </section>

        {/* Screenshots */}
        {images.length > 0 && (
          <section aria-label="Project screenshots">
            <div
              className={`grid gap-3 sm:gap-4 ${
                isMobileApp ? "grid-cols-3" : "grid-cols-1 md:grid-cols-2"
              }`}
            >
              {images.map((item, index) => (
                <figure
                  key={index}
                  className="bg-[#F3F3F3] rounded-xl p-2 sm:p-3"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Zoom screenshot: ${
                      item.caption || `${project.name} screenshot ${index + 1}`
                    }`}
                    className="group relative block w-full cursor-zoom-in rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#080808]"
                  >
                    <div className="rounded-lg overflow-hidden border border-[#E7E7E7] bg-white">
                      <img
                        src={item.src}
                        alt={
                          item.caption ||
                          `${project.name} screenshot ${index + 1}`
                        }
                        className={`w-full h-auto block transition-transform duration-300 group-hover:scale-[1.01] ${
                          isMobileApp
                            ? ""
                            : "max-h-[560px] object-cover object-top"
                        }`}
                        loading="lazy"
                      />
                    </div>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#080808]/80 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
                      </svg>
                      Zoom
                    </span>
                  </button>
                  {item.caption && (
                    <figcaption className="mt-3 text-[12px] leading-5 text-[#555555]">
                      {item.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* About */}
        <section className="mt-9">
          <TextBlock title="About Project" text={project.overview.about} />

          {project.techStack && project.techStack.length > 0 && (
            <div className="mt-9">
              <h2 className="text-[18px] leading-[26px] font-bold tracking-[-0.2px] text-[#080808]">
                Tech Stack
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#E7E7E7] bg-[#F3F3F3] px-3 py-1.5 text-xs font-medium text-[#080808]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        {lightboxIndex !== null && (
          <ImageLightbox
            images={lightboxImages}
            index={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onNavigate={setLightboxIndex}
          />
        )}
      </main>
    </div>
  )
}

function MetaField({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium text-[#555555] leading-4">{label}</p>
      <p className="mt-1 text-sm font-bold tracking-[-0.1px] text-[#080808] leading-5">
        {value}
      </p>
    </div>
  )
}

function TextBlock({ title, text }) {
  return (
    <div>
      <h2 className="text-[18px] leading-[26px] font-bold tracking-[-0.2px] text-[#080808]">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-[22px] text-[#555555] text-justify">
        {text}
      </p>
    </div>
  )
}
