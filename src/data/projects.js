export const projects = [
  {
    id: 1,
    slug: "pqu",
    name: "PesantrenQu",
    tagline: "One dashboard for santri, tahfiz, and tuition.",
    category: "Mobile App",
    type: "Mobile App",
    client: "Solusi Infotech Semesta Indonesia",
    year: "2023-2024",
    iconText: "p",
    iconBg: "#C8FF55",
    iconFg: "#080808",
    thumbnail: "/projects/pqu-logo.png",
    preview: "/projects/pqu-1.jpg",
    gallery: [
      {
        src: "/projects/pqu-2.jpg",
      },
      {
        src: "/projects/pqu-3.jpg",
      },
    ],
    overview: {
      about:
        "PesantrenQu is an Industry 4.0 digital platform for Islamic boarding schools (pesantren), offering seamless convenience for caretakers, administrators, teachers, and parents to monitor and guide students during their studies.",
    },
    techStack: ["React Native", "TypeScript", "REST API"],
    href: "https://play.google.com/store/apps/details?id=id.siesta.app.pesantrenqu",
    linkLabel: "View on Play Store",
  },
  {
    id: 2,
    slug: "tripco",
    name: "Tripco",
    tagline: "Travel smarter, together.",
    category: "Web App",
    type: "Web App",
    client: "Tripco Inc.",
    year: "2025",
    iconText: "",
    iconBg: "#080808",
    iconFg: "#FFFFFF",
    thumbnail: "",
    preview: "",
    gallery: [
      {
        src: "",
        caption:
          "Dashboard overview — A clean analytics view for trip planning and collaboration.",
      },
      {
        src: "",
        caption:
          "Itinerary builder — Simple drag-and-drop planning with a focus on clarity.",
      },
    ],
    overview: {
      about:
        "Tripco is a collaborative trip planning platform that helps groups organize itineraries, budgets, and bookings in one place.",
      problem:
        "Group travel planning is scattered across chats, docs, and spreadsheets, making coordination slow and confusing.",
      solution:
        "A single, structured workspace with shared itineraries, real-time updates, and a calm interface that keeps everyone aligned.",
    },
    techStack: ["React", "Tailwind CSS", "JavaScript"],
    href: "#",
  },
]

export const categories = ["All", "Web App", "Mobile App"]
