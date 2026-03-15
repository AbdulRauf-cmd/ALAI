// ── NAVIGATION ────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Team",     href: "#team" },
  { label: "Why Us",   href: "#why-us" },
  { label: "Contact",  href: "#contact" },
];

// ── HERO STATS ────────────────────────────────────────────────
export const HERO_STATS = [
  { value: "ERP",  label: "Core Expertise" },
  { value: "4",    label: "Service Domains" },
  { value: "3+",   label: "Platforms" },
  { value: "100%", label: "Commitment" },
];

// ── SERVICES ──────────────────────────────────────────────────
export const SERVICES = [
  {
    id: "web",
    icon: "🌐",
    title: "Web Applications",
    tagline: "Scalable platforms for the modern enterprise",
    desc: "We design and engineer high-performance web applications — from internal management systems to customer-facing platforms — built to handle enterprise-grade load with pixel-perfect UI.",
    features: [
      "Custom admin dashboards & business portals",
      "REST & GraphQL API design and integration",
      "Real-time data monitoring & analytics dashboards",
      "Multi-user role-based access control (RBAC)",
      "Progressive Web Apps (PWA) support",
      "Cloud-ready, horizontally scalable architecture",
      "Third-party integrations (payment, SMS, email)",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "REST API", "PWA"],
  },
  {
    id: "mobile",
    icon: "📱",
    title: "Mobile Applications",
    tagline: "Native-feel apps for iOS and Android",
    desc: "Cross-platform mobile applications built to feel native, perform reliably, and serve your teams in the field, on the floor, or with your customers — wherever work happens.",
    features: [
      "Cross-platform Android & iOS development",
      "Field operations & logistics mobile tools",
      "Inventory management & barcode scanning",
      "Offline-capable with automatic background sync",
      "Push notifications & real-time data updates",
      "Biometric authentication & secure storage",
      "Mobile-optimized ERP companion apps",
    ],
    tech: ["React Native", "Flutter", "SQLite", "Push Notifications", "Offline Sync"],
  },
  {
    id: "desktop",
    icon: "🖥️",
    title: "Desktop Applications",
    tagline: "Powerful software for Windows environments",
    desc: "High-performance Windows desktop applications purpose-built for businesses that demand speed, local data control, and deep hardware integration — running reliably day in, day out.",
    features: [
      "Windows desktop business applications",
      "Point-of-sale (POS) & billing systems",
      "Invoice, accounting & financial tools",
      "Local database management with backup",
      "Hardware & thermal printer integration",
      "Barcode scanner & weighing machine support",
      "Automated PDF reporting & data export",
    ],
    tech: ["Electron", "WPF", ".NET", "SQLite", "Hardware APIs"],
  },
  {
    id: "erp",
    icon: "⚙️",
    title: "ERP Systems",
    tagline: "Our flagship — unified enterprise intelligence",
    desc: "Our deepest expertise. We architect and build custom Enterprise Resource Planning platforms that connect every layer of your business into one intelligent, unified system — from floor to finance.",
    features: [
      "Inventory & multi-warehouse management",
      "Finance, accounts payable/receivable & payroll",
      "Purchase orders, procurement & vendor management",
      "Sales order lifecycle & CRM integration",
      "HR, attendance & employee management",
      "Multi-branch, multi-currency, multi-user support",
      "Executive dashboards & advanced analytics",
    ],
    tech: ["Custom ERP", "Multi-module", "Analytics", "Multi-branch", "Finance Engine"],
  },
];

// ── PROJECTS ──────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: "invoice",
    status: "completed",
    label: "✅ Completed",
    year: "2024",
    title: "Invoice Management System",
    subtitle: "Desktop · Billing & Accounts",
    desc: "A production-ready desktop invoicing platform built for small and medium businesses. Designed for speed and simplicity — from client onboarding to final payment, every step is streamlined.",
    highlights: [
      "Full client & vendor registry with contact management",
      "Itemized invoice creation with tax & discount logic",
      "Real-time payment tracking & overdue alerts",
      "One-click professional PDF invoice generation",
      "Expense tracking & basic profit/loss reports",
      "Recurring invoice scheduling",
    ],
    tech: ["Desktop App", "Invoice Engine", "PDF Export", "Client Registry", "Payment Tracking", "Tax Module"],
    color: "cyan",
  },
  {
    id: "erp",
    status: "wip",
    label: "🚧 In Development",
    year: "2025",
    title: "Modular ERP Platform",
    subtitle: "Enterprise · Multi-platform",
    desc: "A comprehensive, modular ERP system under active development. Architected for growing businesses that need real operational intelligence — connecting every department in one unified platform.",
    highlights: [
      "Real-time inventory with multi-warehouse support",
      "Finance module: ledgers, P&L, balance sheet",
      "Purchase & sales order lifecycle management",
      "HR module: employees, attendance & payroll",
      "Multi-branch with role-based access control",
      "Executive dashboard with live KPI analytics",
    ],
    tech: ["ERP Core", "Inventory Module", "Finance Engine", "HR Module", "Analytics", "Multi-branch", "RBAC"],
    color: "orange",
  },
];

// ── WHY CHOOSE US ─────────────────────────────────────────────
export const WHY_US = [
  {
    icon: "🎯",
    title: "Business-First Thinking",
    desc: "We spend time understanding your workflows before writing a single line of code. The result is software that fits your business, not the other way around.",
  },
  {
    icon: "🔧",
    title: "End-to-End Delivery",
    desc: "From discovery and design to development, testing, deployment, and support — we own the entire product lifecycle so nothing falls through the cracks.",
  },
  {
    icon: "📐",
    title: "Modular & Scalable",
    desc: "Every system we build is architected to grow. Add new modules, users, or branches without rebuilding from scratch — your investment compounds over time.",
  },
  {
    icon: "🤝",
    title: "Direct Communication",
    desc: "You work directly with the developers building your product. No project managers as middlemen — faster feedback loops, fewer misunderstandings.",
  },
  {
    icon: "🔒",
    title: "Security by Default",
    desc: "Role-based access control, encrypted data, audit trails, and input validation are baked in from day one — not bolted on as an afterthought.",
  },
  {
    icon: "⚡",
    title: "Lean & Fast",
    desc: "A focused two-person team means lean process, fast decisions, and no bureaucracy. We move with urgency without sacrificing quality.",
  },
];

// ── TEAM ──────────────────────────────────────────────────────
export const TEAM = [
  {
    initials: "SA",
    name: "Saied Ali S",
    role: "Founder & Developer",
    bio: "Visionary founder and seasoned software architect who leads the technical strategy and system design at ALAI Solutions. Brings deep expertise in enterprise application architecture, database design, and building business software that solves real operational problems at scale.",
    skills: ["System Architecture", "ERP Design", "Database Engineering", "Project Leadership", "Backend Development"],
    focus: "Architecture & Strategy",
  },
  {
    initials: "AR",
    name: "Abdul Rauf S.A",
    role: "Co-Founder & Developer",
    bio: "Co-founder and full-stack developer specializing in cross-platform application development and modern UI/UX engineering. Drives the product development cycle from design system to deployment, ensuring every solution is both technically excellent and genuinely intuitive to use.",
    skills: ["Full-Stack Development", "UI/UX Engineering", "Mobile Apps", "Web Platforms", "Desktop Software"],
    focus: "Product & Development",
  },
];

// ── COMPANY INFO ──────────────────────────────────────────────
export const COMPANY = {
  name: "ALAI Solutions",
  tagline: "Flowing Forward, Powering Progress",
  description: "Enterprise software company based in Kanyakumari, Tamil Nadu.",
  location: "Kanyakumari, Tamil Nadu, India",
  founded: "2024",
  email: "hello@alaisolutions.com",   // placeholder
  phone: "+91 00000 00000",           // placeholder
  website: "www.alaisolutions.com",   // placeholder
};

// ── PROCESS STEPS ─────────────────────────────────────────────
export const PROCESS = [
  {
    step: "01",
    title: "Discovery",
    desc: "We deep-dive into your business processes, pain points, and goals. No assumptions — just listening and understanding.",
  },
  {
    step: "02",
    title: "Architecture",
    desc: "We design the system blueprint — data models, module structure, integration points — before writing a single line of code.",
  },
  {
    step: "03",
    title: "Development",
    desc: "Iterative development with regular builds. You see progress every week and provide feedback that shapes the product.",
  },
  {
    step: "04",
    title: "Delivery",
    desc: "Thorough testing, smooth deployment, and comprehensive handoff documentation. We don't disappear after launch.",
  },
];
