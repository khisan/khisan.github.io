import React from "react"

// Data Projects (Diambil dari desain portofolio lamamu & disesuaikan)
const projects = [
  {
    id: 1,
    title: "PesantrenQu",
    category: "Mobile App",
    description: "Platform Pesantren Digital 4.0",
    tags: ["React Native", "Typescript"],
    image: "/projects/pqu.webp",
    imagePosition: "object-top",
    href: "https://play.google.com/store/apps/details?id=id.siesta.app.pesantrenqu",
  },
  {
    id: 2,
    title: "Enterprise Infrastructure Loan Management System",
    category: "Financial & Enterprise Web App",
    description:
      "Sistem manajemen pinjaman terintegrasi untuk pembiayaan infrastruktur, mencakup pengelolaan agunan (Collateral & Guarantor), pencairan dana (Disbursement), pembuatan faktur (Invoice Creation), hingga pelunasan kredit (Loan Settlement).",
    tags: ["Mendix", "PostgreSQL", "Rest API"],
    image: "/projects/iif home page.png",
    href: "https://app-portal-accp.apps.ap-5a.mendixcloud.com/",
  },
]

// Data Skill (Mengubah progress bar % lama menjadi Material Chips yang modern)
const skills = [
  "React",
  "React Native",
  "Mendix",
  "Tailwind CSS",
  "JavaScript",
  "PHP",
  "CodeIgniter",
  "Java",
  "MySQL",
  "PostgreSQL",
  "Git & GitHub",
]

export default function App() {
  return (
    <div className="min-h-screen bg-[#121318] text-[#E2E2E9] font-sans pb-24 selection:bg-indigo-500 selection:text-white">
      {/* 1. M3 Floating Navigation Dock */}
      <nav className="fixed bottom-6 inset-x-0 w-fit mx-auto z-50 bg-[#1E1F25]/90 backdrop-blur-md border border-[#33343A] px-6 py-3 rounded-full shadow-2xl flex items-center gap-6 text-sm font-medium">
        <a href="#hero" className="hover:text-indigo-400 transition-colors">
          Home
        </a>
        <a href="#about" className="hover:text-indigo-400 transition-colors">
          About
        </a>
        <a href="#projects" className="hover:text-indigo-400 transition-colors">
          Projects
        </a>
      </nav>

      <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1E1F25] border border-[#33343A] rounded-br-2xl text-xs font-mono text-slate-300 mb-6 shadow-inner">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
        <span className="text-emerald-400 font-bold ml-1">buth3ng@dev</span>
        <span className="text-slate-500">:</span>
        <span className="text-indigo-400 font-bold">~</span>
        <span className="text-slate-400">$ ./welcome.sh</span>
      </div>

      {/* 2. Hero Section (Material 3 Large Container) */}
      <section id="hero" className="max-w-5xl mx-auto px-6 pt-16 pb-12">
        <div className="bg-[#1D1B26] border border-[#322F3D] rounded-[32px] p-8 md:p-14 relative overflow-hidden shadow-xl">
          {/* Subtle Accent Glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <span className="px-4 py-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full text-xs font-semibold tracking-wide inline-block mb-6">
            Software Engineer / Fullstack Developer
          </span>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4 leading-tight">
            Hi, I'm Khisan 👋
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl leading-relaxed">
            Software Engineer specializing in{" "}
            <span className="text-indigo-400 font-semibold">
              Mendix Development
            </span>{" "}
            &{" "}
            <span className="text-indigo-400 font-semibold">
              React Native / Fullstack Web
            </span>
            . Building scalable enterprise apps and seamless mobile experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-6 py-3 bg-indigo-400 hover:bg-indigo-300 text-slate-950 font-bold rounded-full transition-all shadow-lg hover:shadow-indigo-500/25"
            >
              View My Work
            </a>
            <a
              href="https://github.com/khisan"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 bg-[#2B2938] hover:bg-[#363346] text-white font-medium rounded-full border border-[#403C52] transition-all"
            >
              GitHub Profile
            </a>
          </div>
        </div>
      </section>

      {/* 3. About & Skills Section (Transformasi Progress Bar ke Chips) */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Bio Card */}
          <div className="md:col-span-1 bg-[#1A1C23] border border-[#2E3038] rounded-[28px] p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">About Me</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-4">
                Fullstack Developer with hands-on experience in modern web
                frameworks and backend systems. Passionate about clean code, UI
                design, and problem-solving.
              </p>
            </div>
            <div className="pt-4 border-t border-[#2E3038]">
              <span className="text-xs text-slate-500 block">Based in</span>
              <span className="text-sm font-semibold text-slate-300">
                Indonesia 🇮🇩
              </span>
            </div>
          </div>

          {/* Tech Stack Chips Card */}
          <div className="md:col-span-2 bg-[#1A1C23] border border-[#2E3038] rounded-[28px] p-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              Skills & Technologies
            </h2>
            <p className="text-slate-400 text-sm mb-6">
              Modern replace for percentage bars — flexible & expandable tech
              stack:
            </p>

            <div className="flex flex-wrap gap-2.5">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-[#252833] hover:bg-indigo-500/20 hover:border-indigo-500/40 text-slate-200 border border-[#353847] rounded-full text-sm font-medium transition-all cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Projects Section (Material 3 Elevated Grid Cards) */}
      <section id="projects" className="max-w-5xl mx-auto px-6 py-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              A showcase of projects I've built and developed.
            </p>
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-[#1A1C23] hover:bg-[#20232D] border border-[#2E3038] hover:border-indigo-500/30 rounded-[28px] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl group flex flex-col justify-between"
            >
              <div>
                {/* Image Banner Container */}
                <div className="h-48 w-full rounded-[20px] overflow-hidden mb-5 bg-[#252833] relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`w-full h-full object-cover ${project.imagePosition || "object-center"} group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100`}
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-slate-950/70 backdrop-blur-md text-slate-300 text-xs font-semibold rounded-full border border-white/10">
                    {project.category}
                  </span>
                </div>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full border border-indigo-500/20 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Desc */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Card Action */}
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-4 border-t border-[#2E3038]/60 flex justify-between items-center"
              >
                <span className="text-xs text-slate-500 font-medium group-hover:text-indigo-400 transition-colors">
                  View details
                </span>
                <div className="w-9 h-9 rounded-full bg-[#252833] group-hover:bg-indigo-500 group-hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all shadow-sm">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: "20px" }}
                  >
                    arrow_outward
                  </span>
                </div>
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Footer */}
      <footer
        id="contact"
        className="max-w-5xl mx-auto px-6 pt-12 text-center border-t border-[#2E3038] mt-12"
      >
        <p className="text-slate-400 text-sm">
          © {new Date().getFullYear()} Khisan. Built with React, Tailwind CSS &
          Material 3 concepts.
        </p>
      </footer>
    </div>
  )
}
