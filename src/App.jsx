import { BrowserRouter, Route, Routes } from "react-router-dom"
import { ProjectDetailPage } from "./components/ProjectDetailPage"
import { Navbar } from "./components/Navbar"
import { ProjectCard } from "./components/ProjectCard"
import { CategoryFilter } from "./components/CategoryFilter"
import { projects, categories } from "./data/projects"
import { useMemo, useState } from "react"

const skills = [
  "React",
  "React Native",
  "Mendix",
  "Tailwind CSS",
  "JavaScript",
  "TypeScript",
  "PHP",
  "CodeIgniter",
  "Java",
  "MySQL",
  "PostgreSQL",
  "Git & GitHub",
]

function Home() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return projects
    return projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <div className="min-h-screen bg-white text-[#080808]">
      <Navbar variant="home" />

      <main className="mx-auto max-w-[1152px] px-8 py-12">
        {/* Profile Hero */}
        <section className="mb-12" aria-labelledby="profile-heading">
          <div className="w-16 h-16 rounded-full bg-[#F3F3F3] border border-[#E7E7E7] overflow-hidden mb-4 flex items-center justify-center">
            <img
              src="/profile.jpg"
              alt="Khisan"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = "none"
                e.currentTarget.parentElement.innerHTML =
                  '<span style="font-size:20px;font-weight:600;color:#555">K</span>'
              }}
            />
          </div>
          <h1
            id="profile-heading"
            className="text-[30px] leading-[38px] font-bold tracking-[-0.5px] text-[#080808]"
          >
            Hi, I&apos;m Khisan
          </h1>
          <p className="mt-1 text-sm leading-[22px] text-[#555555]">
            A Software Engineer with over 4 years of experience specializing in
            Mendix development and React Native / Fullstack web.
          </p>

          <div className="mt-6 max-w-[750px]">
            <p
              className="text-xs font-medium text-[#555555]
             mb-3"
            >
              Tech & Skills
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#E7E7E7] bg-[#F3F3F3] px-3 py-1.5 text-xs font-medium text-[#080808]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* My Works */}
        <section aria-labelledby="works-heading">
          <div className="mb-4">
            <h2
              id="works-heading"
              className="text-[20px] leading-7 font-bold tracking-[-0.3px] text-[#080808] mb-4"
            >
              My works
            </h2>
            <CategoryFilter
              categories={categories}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-6">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="py-16 text-center text-sm text-[#555555]">
              No projects found in this category.
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}
