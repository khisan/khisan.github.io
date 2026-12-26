export const projects = [
  {
    id: 1,
    slug: "pqu",
    name: "PesantrenQu",
    tagline: "One dashboard for santri, tahfiz, and tuition.",
    category: "Mobile App",
    type: "Mobile App",
    client: "PT. Solusi Infotech Semesta Indonesia",
    year: "2023-2024",
    iconText: "p",
    iconBg: "#C8FF55",
    iconFg: "#080808",
    thumbnail: "/projects/pqu/pqu-logo-rounded.png",
    preview: "/projects/pqu/pqu-1.jpg",
    gallery: [
      {
        src: "/projects/pqu/pqu-2.jpg",
      },
      {
        src: "/projects/pqu/pqu-3.jpg",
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
    slug: "iif",
    name: "Enterprise Infrastructure Loan Management System",
    tagline:
      "A comprehensive platform for managing infrastructure financing and enterprise loans.",
    category: "Web App",
    type: "Web App",
    client: "PT. Indonesia Infrastructure Finance",
    year: "2025-2026",
    iconText: "l",
    iconBg: "orange",
    iconFg: "#FFFFFF",
    thumbnail: "/projects/iif/logo-iif-rounded.png",
    preview: "/projects/iif/home-iif.jpeg",
    gallery: [
      {
        src: "/projects/iif/login-iif.jpeg",
      },
      {
        src: "/projects/iif/collateral-iif.jpeg",
      },
      {
        src: "/projects/iif/invoice-iif.jpeg",
      },
      {
        src: "/projects/iif/disbursement-iif.jpeg",
      },
      {
        src: "/projects/iif/guarantor-iif.jpeg",
      },
      {
        src: "/projects/iif/billing-iif.jpeg",
      },
    ],
    overview: {
      about:
        "The Enterprise Infrastructure Loan Management System is a comprehensive platform designed to streamline the management of infrastructure financing and enterprise loans. It provides a user-friendly interface for administrators, loan officers, and clients to efficiently handle loan applications, approvals, and disbursements.",
    },
    techStack: ["Mendix", "CSS", "PostgreSQL", "REST API", "JavaScript"],
    href: "https://app-portal-accp.apps.ap-5a.mendixcloud.com/",
  },
  {
    id: 3,
    slug: "loan-hub",
    name: "LoanHub",
    tagline:
      "End-to-end lending platform with maker-checker approvals, digital invoice PDFs, and full audit trails.",
    category: "Web App",
    type: "Full-Stack Web App",
    client: "Personal Project",
    year: "2026",
    iconText: "l",
    iconBg: "blue",
    iconFg: "#FFFFFF",
    thumbnail: "/loanhub-icon.svg",
    preview: "/projects/loan/home-loan.png",
    gallery: [
      {
        src: "/projects/loan/customer-loan.png",
      },
      {
        src: "/projects/loan/add_customer-loan.png",
      },
      {
        src: "/projects/loan/detail_customer-loan.png",
      },
      {
        src: "/projects/loan/approval-loan.png",
      },
      {
        src: "/projects/loan/detail_approval-loan.png",
      },
      {
        src: "/projects/loan/audit_trail-loan.png",
      },
      {
        src: "/projects/loan/detail_audit_trail-loan.png",
      },
    ],
    overview: {
      about:
        "LoanHub is a full-stack loan management platform for handling customers, loans, collaterals, guarantors, invoices, and disbursements. It includes maker-checker approval workflows, role-based access, audit trails, and a React dashboard connected to a Spring Boot + PostgreSQL backend.",
    },
    techStack: ["React", "Vite", "Tailwind CSS", "Spring Boot", "PostgreSQL"],
    href: "https://finance-dashboard.khisan8.workers.dev",
    linkLabel: "View app",
  },
  {
    id: 4,
    slug: "bon-voyage",
    name: "Bon Voyage",
    tagline:
      "A couple's travel wishlist to plan, track, and revisit dream destinations together.",
    category: "Web App",
    type: "Web App",
    client: "Personal Project",
    year: "2026",
    iconText: "b",
    thumbnail: "/projects/bon-voyage/bon-voyage-icon.svg",
    preview: "/projects/bon-voyage/bon-voyage_home.png",
    gallery: [
      {
        src: "/projects/bon-voyage/bon-voyage_login.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_home.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_tanya_ai_start.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_tanya_ai_end.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_edit.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_detail.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_map.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_kelola.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_catur.png",
      },
      {
        src: "/projects/bon-voyage/bon-voyage_settings.png",
      },
    ],
    overview: {
      about:
        "Bon Voyage is a couple's travel wishlist web app for collecting dream destinations and turning them into real trips. Places can be added manually or imported from a spreadsheet, automatically enriched with maps links, coordinates, city/country, and photos, then tracked through wishlist, planned, and visited statuses. Editing is protected by Google login with a two-person allowlist (everyone else gets read-only access), data syncs two ways with Google Sheets and Supabase, an AI assistant can suggest new places and add them to the wishlist, and a two-player chess game is built in for downtime.",
    },
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Cloudflare Workers",
      "Google Sheets API",
    ],
    href: "https://bon-voyage-wishlist.khisan8.workers.dev/",
    linkLabel: "View app",
  },
]

export const categories = ["All", "Web App", "Mobile App"]
