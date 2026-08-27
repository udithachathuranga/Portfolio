export const personalInfo = {
  name: "Uditha Chathuranga",
  role: "Software Engineer",
  subRoles: ["Associate Software Engineer", "Full-Stack Developer"],
  location: "Sri Lanka",
  email: "udithachathuranga99@gmail.com",
  phone: "0763886718",
  linkedin: "https://www.linkedin.com/in/uditha-chathuranga-4a143326a",
  gitlab: "https://gitlab.com/uditha",
  github: "https://github.com",
  cvUrl: "/cv.pdf",
};

export const aboutInfo = {
  bio: [
    "I am a Computer Science graduate and software engineer with practical experience building and maintaining web applications. I enjoy transforming complex business requirements into reliable, user-friendly, and production-ready software solutions.",
    "I have hands-on experience working across full-stack development, database design, API engineering, role-based access control, business logic implementation, and the maintenance of live applications. I am particularly interested in building scalable systems, writing clean code, learning modern technologies, and solving challenging engineering problems."
  ],
  highlights: [
    {
      title: "Full-Stack Development",
      description: "Experience bridging frontend visuals and backend systems with seamless data flow.",
      icon: "Layers"
    },
    {
      title: "API Development",
      description: "Designing structured, secure RESTful APIs to integrate clients and backend servers.",
      icon: "Cpu"
    },
    {
      title: "Database Design",
      description: "Structuring clean, optimized relational schemas and handling complex queries.",
      icon: "Database"
    },
    {
      title: "Production Applications",
      description: "Maintaining and improving live applications, handling workflows, bugs, and enhancements.",
      icon: "Activity"
    }
  ]
};

export const services = [
  {
    title: "Frontend Development",
    description: "Building responsive, highly interactive, and visually stunning user interfaces using React.js, Next.js, and modern CSS frameworks like Tailwind CSS.",
    icon: "Layout"
  },
  {
    title: "Backend Development",
    description: "Developing robust server-side applications, REST APIs, business logic, user authentication, and middleware services with Spring Boot and Laravel.",
    icon: "Server"
  },
  {
    title: "Full-Stack Development",
    description: "Designing and building complete web systems from scratch, linking intuitive frontends to secure databases through well-architected APIs.",
    icon: "Globe"
  },
  {
    title: "Database Development",
    description: "Designing, optimizing, and querying database schemas with PostgreSQL and MySQL. Managing application data flow using ORMs like Prisma.",
    icon: "Database"
  },
  {
    title: "Application Maintenance",
    description: "Debugging code bases, improving core performance, performing UAT bug fixes, and adding new features to existing production applications.",
    icon: "Wrench"
  }
];

export const skills = {
  frontend: [
    { name: "ReactJS", level: "Advanced" },
    { name: "Next.js", level: "Advanced" },
    { name: "JavaScript", level: "Advanced" },
    { name: "HTML5", level: "Advanced" },
    { name: "CSS3", level: "Advanced" },
    { name: "Tailwind CSS", level: "Advanced" }
  ],
  backend: [
    { name: "Java", level: "Intermediate" },
    { name: "Spring Boot", level: "Intermediate" },
    { name: "Laravel", level: "Advanced" },
    { name: "REST APIs", level: "Advanced" },
    { name: "Node.js", level: "Intermediate" }
  ],
  database: [
    { name: "PostgreSQL", level: "Advanced" },
    { name: "MySQL", level: "Advanced" },
    { name: "Prisma ORM", level: "Advanced" }
  ],
  security: [
    { name: "JWT", level: "Advanced" },
    { name: "Role-Based Access Control", level: "Advanced" },
    { name: "Secure API Development", level: "Advanced" }
  ],
  tools: [
    { name: "Git", level: "Advanced" },
    { name: "GitLab", level: "Advanced" },
    { name: "GitHub", level: "Advanced" },
    { name: "Postman", level: "Advanced" },
    { name: "VS Code", level: "Advanced" },
    { name: "Vite", level: "Advanced" }
  ]
};

export const experiences = [
  {
    company: "eBlix Technologies (Pvt) Ltd",
    role: "Associate Software Engineer",
    period: "December 2025 – June 2026",
    type: "Full-Time",
    responsibilities: [
      "Developed and maintained web application features across the frontend and backend stack.",
      "Developed REST APIs and integrated frontend applications with backend services.",
      "Worked with Laravel, React, relational databases, and modern web technologies to build features.",
      "Implemented complex business logic and database queries.",
      "Fixed bugs, resolved issues identified during User Acceptance Testing (UAT), and improved application performance.",
      "Worked on specific modules involving user onboarding, document management, digital signatures, role permissions, client packages, approvals, and organizational workflows.",
      "Collaborated closely with team members and managers to analyze requirements and deliver production-ready features.",
      "Utilized Git/GitLab-based development workflows, managing merge requests and code reviews."
    ],
    skillsUsed: ["Laravel", "React", "REST APIs", "PostgreSQL", "GitLab", "Workflow Automation"]
  },
  {
    company: "eBlix Technologies (Pvt) Ltd",
    role: "Software Engineering Intern",
    period: "June 2025 – December 2025",
    type: "Internship",
    responsibilities: [
      "Assisted in developing web application features and maintaining software environments.",
      "Worked with frontend and backend technologies under the guidance of senior developers.",
      "Learned and applied software engineering best practices, design patterns, and clean code principles.",
      "Identified and fixed software bugs and implemented requested enhancements.",
      "Worked with REST APIs, databases, Git version control, and application testing processes.",
      "Participated actively in team standups and real-world software maintenance cycles."
    ],
    skillsUsed: ["Laravel", "JavaScript", "HTML/CSS", "MySQL", "Git", "Testing"]
  }
];

export const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Ruhuna",
    period: "2021 – 2025",
    details: "Focus areas: Computer Science, Software Engineering, Database Systems, Algorithms and Data Structures, Web Development, Object-Oriented Programming."
  },
  {
    degree: "Advanced Level",
    institution: "Asoka College, Colombo 10",
    period: "Completed",
    details: "Subjects: Combined Mathematics, Physics, Chemistry."
  }
];

export const projects = [
  {
    id: "surendra-textile",
    name: "Surendra Textile Business Management Platform",
    shortDescription: "A comprehensive business management platform with investment tracking, product inventory, sales, and analytics functionality.",
    description: "Developed a custom business management platform for Surendra Textile that integrates product inventory operations with financial and investment performance management. The solution replaces scattered spreadsheets with a single relational database system providing actionable insights for business owners and investors.",
    technologies: ["Next.js", "Prisma ORM", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Product and inventory management",
      "Product pricing management",
      "Investment tracking & investor ownership management",
      "Sales tracking and automated revenue/profit calculations",
      "Investment performance monitoring with investor dashboards",
      "Business performance analytics & data visualizations",
      "Database-driven business logic and dynamic pricing functionality",
      "Secure database operations using Prisma and PostgreSQL"
    ],
    role: "Full-Stack Software Engineer",
    contribution: "Designed the relational database schema using Prisma ORM and PostgreSQL. Built the backend inventory algorithms and investment calculation engines. Developed the dashboard UI using Next.js and Tailwind CSS, featuring interactive charts to visualize profit margins and investor ownership shares.",
    demoLink: "#",
    codeLink: personalInfo.gitlab,
  },
  {
    id: "uniearn-job-portal",
    name: "UniEarn Job Portal",
    shortDescription: "A full-stack job portal connecting job seekers and employers with automated matching workflows.",
    description: "Designed and built a complete job listing and application web portal. The system handles secure user registrations, resumes, job posts, search indexes, and application states for recruiters and candidates.",
    technologies: ["Spring Boot", "ReactJS", "PostgreSQL"],
    features: [
      "Role-based user authentication (Candidate / Employer)",
      "Job listing management & posting workflow",
      "Advanced job search filter options",
      "Application tracking system (applied, reviewed, accepted)",
      "Employer and candidate user dashboard workflows",
      "Structured REST API endpoints secured with Spring Security",
      "Relational PostgreSQL database management",
      "Highly responsive React user interface"
    ],
    role: "Full-Stack Software Engineer",
    contribution: "Developed the complete backend service using Java and Spring Boot. Configured JPA/Hibernate entities, designed REST APIs, and integrated Spring Security. Built the frontend dashboard using React, managing user state and api integrations.",
    demoLink: "#",
    codeLink: personalInfo.gitlab,
  },
  {
    id: "task-timesheet-management",
    name: "Task & Time Sheet Management System",
    shortDescription: "A productivity application for tracking daily tasks, weekly timesheets, and work hour logs.",
    description: "Developed an internal dashboard system to manage tasks, log billable hours, and analyze worker productivity. It helps teams track individual project allocations with role-based visibility rules.",
    technologies: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "JWT"],
    features: [
      "Secure JWT authentication and cookie management",
      "Task creation, sorting, and priority settings",
      "Daily and weekly interactive timesheet timelines",
      "Role-based permissions (Admin view vs. Employee view)",
      "Database integration and operations handled via Prisma",
      "PostgreSQL database integration",
      "Responsive visual dashboard layout"
    ],
    role: "Full-Stack Developer",
    contribution: "Implemented JWT authentication and middleware route guards. Designed the interactive weekly grid timeline where employees log hours, and built the admin panel to generate project time reports.",
    demoLink: "#",
    codeLink: personalInfo.gitlab,
  },
  {
    id: "traveller-social",
    name: "Traveller / Travel Social Platform",
    shortDescription: "A travel-focused social media interface for sharing destinations, reels, and location insights.",
    description: "Designed a feature-rich frontend for a travel social network. The UI is custom-tailored for dynamic content delivery, showcasing interactive layouts, location tagging, and media feeds.",
    technologies: ["ReactJS", "JavaScript", "Tailwind CSS"],
    features: [
      "Detailed traveller user profiles",
      "Travel post and reels vertical feed layouts",
      "Explore tab with grid animations",
      "Interactive location tagging",
      "Hotel, restaurant, and landmark tagging",
      "Social features: follower counters, comments section",
      "Content visibility toggles (public/private)",
      "Responsive mobile-first user interface"
    ],
    role: "Frontend Engineer",
    contribution: "Built the entire component library and pages using React and Tailwind CSS. Implemented smooth layout transitions, interactive content carousels, and responsive layouts to simulate native mobile apps.",
    demoLink: "#",
    codeLink: personalInfo.gitlab,
  },
  {
    id: "eduorange",
    name: "EduOrange LMS Landing",
    shortDescription: "A modern, highly responsive web interface for a digital education and learning management platform.",
    description: "A component-focused UI project aiming to build a high-performance landing experience and dashboard for online academies. It focuses on modular React components and responsive styling layouts.",
    technologies: ["ReactJS", "Tailwind CSS"],
    features: [
      "Modular components for reuse (cards, buttons, banners)",
      "Clean visual hierarchy with custom typography",
      "Fully responsive grids adjusting from mobile up to ultra-wide displays",
      "Interactive course filters and price toggles",
      "Micro-interactions and hover animation states"
    ],
    role: "Frontend Developer",
    contribution: "Constructed the modular component design system. Standardized buttons, typography styles, and card structures to maximize styling consistency. Evaluated layout behaviors across various mobile screens.",
    demoLink: "#",
    codeLink: personalInfo.gitlab,
  }
];
