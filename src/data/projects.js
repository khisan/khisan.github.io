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
    thumbnail: "/projects/logo-iif.png",
    preview: "/projects/home-iif.jpeg",
    gallery: [
      {
        src: "/projects/login-iif.jpeg",
      },
      {
        src: "/projects/collateral-iif.jpeg",
      },
      {
        src: "/projects/invoice-iif.jpeg",
      },
      {
        src: "/projects/disbursement-iif.jpeg",
      },
      {
        src: "/projects/guarantor-iif.jpeg",
      },
      {
        src: "/projects/billing-iif.jpeg",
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
    preview: "/projects/home-loan.png",
    gallery: [
      {
        src: "/projects/customer-loan.png",
      },
      {
        src: "/projects/add_customer-loan.png",
      },
      {
        src: "/projects/detail_customer-loan.png",
      },
      {
        src: "/projects/approval-loan.png",
      },
      {
        src: "/projects/detail_approval-loan.png",
      },
      {
        src: "/projects/audit_trail-loan.png",
      },
      {
        src: "/projects/detail_audit_trail-loan.png",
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
]

export const categories = ["All", "Web App", "Mobile App"]
