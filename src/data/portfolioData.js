export const experience = [
  {
    version: "v3",
    file: "2026_05_01_000000_freelance_full_stack_developer.php",
    role: "Freelance Full Stack Developer",
    org: "Independent",
    period: "May 2026 — Present",
    bullets: [
      "Deliver full-stack web development for client projects using Laravel, CodeIgniter, React.js, and MySQL, covering both front-end and back-end implementation.",
      "Own end-to-end development including UI design, backend architecture, REST API integration, and relational database design.",
    ],
  },
  {
    version: "v2",
    file: "2025_01_01_000000_software_developer_siddhrans.php",
    role: "Software Developer",
    org: "Siddhrans Technologies",
    period: "Jan 2025 — Apr 2026",
    bullets: [
      "Developed and maintained full-stack web applications using Laravel, CodeIgniter, React.js, and MySQL for live production environments.",
      "Designed complete front-end and back-end architecture for client-facing production projects, improving performance and maintainability.",
      "Built and managed a CRM system (siddhranscrm.in) featuring user authentication, role-based access management, and reporting dashboards.",
      "Led the ‘Praadan’ project end to end, from database schema design through UI implementation and deployment.",
    ],
  },
  {
    version: "v1",
    file: "2022_01_01_000000_software_development_intern_coss_india.php",
    role: "Software Development Intern",
    org: "Coss India",
    period: "Jan 2022 — Jul 2022",
    bullets: [
      "Developed a web-based car rental platform enabling users to browse, book, and manage vehicle reservations, including a secure payment system.",
      "Built the front-end using HTML, CSS, and JavaScript, and integrated backend APIs to power booking functionality.",
      "Collaborated with backend developers to ensure consistent, reliable data flow across the application.",
    ],
  },
];

export const projects = [
  {
    name: "Senior Chamber International",
    url: "seniorchamberinternational.net.in",
    screenshot: "/senior-chamber.webp",
    screenshotAlt: "Senior Chamber International member directory",
    description:
      "Membership-based web application for a professional organization, covering secure member registration, admin management, payment workflows, and public content publishing.",
    stack: ["Laravel", "PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap"],
    details: [
      "Developed and maintained a membership-based web application with secure user registration, login, and profile management.",
      "Built membership registration workflows covering personal information, plan selection, and contribution details for different membership durations.",
      "Implemented membership plan and fee management, including category-based member directories like Active, National, Legion, and NGB members.",
      "Created admin-side management features to handle members, registrations, content updates, and website information efficiently.",
      "Integrated online payment-related workflows for membership and contribution plans and published news, FAQ, policies, and contact sections for a complete user experience.",
    ],
  },
  {
    name: "Dhatri Store",
    url: "dhatri.store",
    description:
      "Responsive B2B e-commerce platform for grocery and wholesale ordering, designed to simplify product discovery, cart flow, and order management.",
    stack: ["Laravel", "PHP", "JavaScript", "HTML5", "CSS3", "Bootstrap", "MySQL"],
    details: [
      "Developed and maintained responsive B2B e-commerce interfaces for grocery and wholesale products with clear category-based browsing.",
      "Built product listing and detail views for rice, dals, flours, and other essential grocery items with pricing, stock, warehouse, and discount information.",
      "Improved shopping cart and checkout UI to deliver a smoother ordering experience and supported product search and category navigation.",
      "Worked on stock history, inventory-related interfaces, and product management workflows including cloning, visibility controls, and automatic activation.",
      "Contributed to shipping, invoice, GST, returns, exchange, trust/privacy, and other e-commerce modules while fixing production issues and improving deployment readiness.",
    ],
  },
  {
    name: "Tranquil Vacations",
    url: "tranquilvacations.in",
    description:
      "Customized WordPress website for a luxury villa and resort brand, focused on bookings, amenities, accommodations, and travel information.",
    stack: ["WordPress", "PHP", "HTML5", "CSS3", "JavaScript", "Bootstrap"],
    details: [
      "Developed and customized a responsive WordPress website for a luxury villa and resort near Nandi Hills with a hospitality-focused design.",
      "Created villa accommodation pages for 1 BHK, 2 BHK, and 3 BHK properties along with pricing, packages, inclusions, and stay details.",
      "Added resort amenities and activity sections including the swimming pool, indoor and outdoor games, dining, boardroom, and landscaped areas.",
      "Built image gallery, destination highlights, and enquiry/contact sections to improve user engagement and booking conversion.",
      "Managed content updates, navigation, page layouts, and responsive frontend adjustments across mobile, tablet, and desktop views.",
    ],
  },
];

export const skillGroups = [
  {
    column: "languages frameworks",
    type: "varchar[]",
    items: ["PHP (Laravel, CodeIgniter)", "Java", "JavaScript (ES6)", "React.js"],
  },
  {
    column: "web development",
    type: "varchar[]",
    items: ["HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "WordPress"],
  },
  {
    column: "database",
    type: "varchar[]",
    items: ["MySQL", "SQL", "Database Design & Optimization"],
  },
  {
    column: "tools",
    type: "varchar[]",
    items: ["Git", "GitHub", "XAMPP", "MySQL Workbench"],
  },
];
