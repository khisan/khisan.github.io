import { Link } from "react-router-dom"

export function ProjectCard({ project }) {
  return (
    <Link to={`/project/${project.slug}`} className="group flex flex-col gap-2">
      <div className="bg-[#F3F3F3] rounded-xl p-4">
        <div className="aspect-[4/2.9] rounded-lg overflow-hidden border border-[#E7E7E7] bg-white">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={`${project.name} preview`}
              className={`w-full h-full ${
                project.imageFit === "cover"
                  ? "object-cover"
                  : "object-contain p-6"
              } transition-transform duration-300 group-hover:scale-[1.02]`}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#F8F8F8] to-[#ECECEC]">
              <svg
                className="w-10 h-10 text-[#C0C0C0]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 overflow-hidden"
            style={{ backgroundColor: project.iconSrc ? "transparent" : (project.iconBg || "#C8FF55") }}
          >
            {project.iconSrc ? (
              <img src={project.iconSrc} alt="" className="w-6 h-6" aria-hidden="true" />
            ) : project.iconText ? (
              <span
                className="text-[12px] font-medium italic"
                style={{ color: project.iconFg || "#080808" }}
              >
                {project.iconText}
              </span>
            ) : (
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: project.iconFg || "#080808" }}
              />
            )}
          </div>
          <h3 className="text-[15px] font-semibold tracking-[-0.1px] text-[#080808] truncate">
            {project.name}
          </h3>
        </div>
        <span className="text-xs font-medium text-[#555555] shrink-0">
          {project.category}
        </span>
      </div>
    </Link>
  )
}
