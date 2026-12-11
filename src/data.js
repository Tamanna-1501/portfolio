export const profile = {
  name: "Tamanna",
  headline: "I build reliable websites.",
  subtitle:
    "Full-stack developer working with MERN, Next.js and Java, focused on secure APIs, clean interfaces and maintainable code.",
  email: "aryatamanna15@gmail.com",
  github: "https://github.com/Tamanna-1501",
  linkedin: "https://www.linkedin.com/in/tamanna-arya/",
  resume: "/Tamanna.pdf",
};

export const about = [
  "I'm a final-year B.Tech Computer Science (AI-ML) student and a full-stack developer who enjoys turning real requirements into working software.",
  "I completed a 3-month Java web development with AI training at HCLTech and a 6-month internship at WebTechAge Pvt Ltd, where I worked on a multi-tenant inventory and CRM system: building features from feature requests, fixing access issues in the existing codebase and testing APIs with Postman.",
  "I like solid fundamentals, including DSA, OOP in Java and careful debugging, and I'm looking for a Software Engineer or Full-Stack Developer role where I can keep learning and ship quality code.",
];

export const stats = [
  { value: "6 mo", label: "Internship" },
{ value: "4", label: "Projects" },
  { value: "120+", label: "LeetCode problems" },
];

export const marquee = [
  "JavaScript",
  "Java",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Prisma",
  "REST APIs",
  "JWT",
  "RBAC",
  "Postman",
  "Git",
  "GitHub",
  "HTML5",
  "CSS3",
  "Bootstrap",
];

export const workProcess = [
  {
    step: "01",
    title: "Understand",
    text: "Read the requirement or feature request and clarify exactly what needs to be built.",
  },
  {
    step: "02",
    title: "Plan",
    text: "Break the work into small tasks and design the data model and API routes.",
  },
  {
    step: "03",
    title: "Build",
    text: "Write clean, reusable code with secure APIs and server-side role checks.",
  },
  {
    step: "04",
    title: "Test",
    text: "Test every endpoint in Postman, including wrong-role cases, and debug issues.",
  },
  {
    step: "05",
    title: "Deliver",
    text: "Push with Git and GitHub, document the module and keep improving it.",
  },
];

export const skillGroups = [
  { title: "Languages", items: ["Java", "JavaScript"] },
  {
    title: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "REST APIs", "JWT", "RBAC"],
  },
  { title: "Databases", items: ["MySQL", "MongoDB", "Prisma ORM"] },
  { title: "Tools", items: ["Git", "GitHub", "Postman"] },
  {
    title: "Core Skills",
    items: [
      "Postman Debugging",
      "Troubleshooting",
      "Error Handling",
      "DSA",
      "OOP (Java)",
      "Problem Solving",
    ],
  },
];

export const projects = [
  {
    id: "mock-master",
    badge: "Individual project",
    title: "Mock Master",
    subtitle: "MERN stack mock test platform | Technical + Aptitude",
    short:
      "A MERN stack platform where students learn technical and aptitude topics and practise with timed, quiz-based mock tests. Includes JWT login, an admin panel, a countdown timer, automatic scoring with negative marking, and result analytics with a leaderboard.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    github: "", // paste the GitHub link here (button is hidden while empty)
    live: "", // paste the live link here (button is hidden while empty)
    details: {
      overview:
        "Mock Master is my individual project, built to help students prepare for both technical and aptitude topics. Students log in, pick a test, attempt it against a timer and get their score and review at the end, while an admin creates the tests and questions.",
      highlights: [
        {
          title: "React frontend",
          text: "The student journey runs through Login/Register, a Dashboard to browse and select tests, a Test intro (rules, duration, marks), the Quiz screen (question, options, timer, navigation) and a Result screen (score, review, analytics).",
        },
        {
          title: "Express and Node.js API",
          text: "A REST API with separate route groups for authentication, tests, submissions and results.",
        },
        {
          title: "MongoDB with Mongoose",
          text: "Four collections hold the data: Users, Questions, Tests and Submissions.",
        },
        {
          title: "Admin panel",
          text: "Admin-only access, where an admin creates tests and adds questions. Students cannot open it.",
        },
        {
          title: "Supporting services",
          text: "JWT authentication protects the routes, a timer service runs the countdown for each test, a scoring engine handles marks and negative marking, and analytics provides a leaderboard.",
          points: [
            "JWT Auth: the token is stored in localStorage and protects private routes.",
            "Timer service: a countdown for every test.",
            "Scoring engine: marks and negative marking.",
            "Analytics: leaderboard and result review.",
          ],
        },
      ],
      flowTitle: "Student journey",
      flow: [
        "Login / Register",
        "Dashboard",
        "Test intro",
        "Quiz screen",
        "Result screen",
      ],
      stack:
        "React.js, JavaScript (ES6+), Node.js, Express.js, MongoDB, Mongoose, JWT, REST APIs, Git, GitHub",
    },
  },
  {
    id: "expense-tracker",
    badge: "College final-year group project",
    title: "Personal & Business Expense Management Platform",
    subtitle: "MERN stack web application | Jan 2026 - Mar 2026",
    short:
      "Full-stack finance platform for tracking income, expenses, budgets, categories and group expenses, with a Groq-powered FinBot for AI financial insights.",
    tags: ["React.js", "Node.js", "MongoDB", "JWT"],
    github: "https://github.com/Tamanna-1501/Expense_Tracker",
    details: {
      overview:
        "A full-stack financial management platform for tracking income, expenses, budgets, categories, group expenses and AI-powered financial insights.",
      highlights: [
        {
          title: "REST APIs and security",
          text: "15+ RESTful API endpoints with JWT authentication, protected routes, ownership validation, server-side input validation, MongoDB indexing and centralized error handling.",
        },
        {
          title: "Core modules",
          text: "6 MongoDB models and 5+ core modules: authentication, expense and income tracking, budget management, group expense splitting, workspace management and a Groq-powered FinBot.",
        },
      ],
      stack:
        "React.js, Vite, JavaScript (ES6+), HTML5, CSS3, Node.js, Express.js, MongoDB, JWT, bcrypt, REST APIs, Groq API, Git, GitHub",
    },
  },
  {
    id: "inventory-crm",
    badge: "Internship project | WebTechAge Pvt Ltd",
    title: "CRM & Inventory Management System",
    subtitle: "Multi-tenant SaaS backend | Next.js, Prisma, MySQL",
    short:
      "Multi-tenant inventory and CRM backend built with Next.js, Prisma and MySQL. Session-based auth, server-side RBAC across 6+ roles, strict per-company data isolation, and two onboarding flows (self-registration and admin-led).",
    tags: ["Next.js", "Prisma", "MySQL", "RBAC"],
    github: "https://github.com/Tamanna-1501/Inventory-CRM",
    live: "",
    details: {
      overview:
        "A multi-tenant inventory platform where many organizations manage products, stock and billing in one application, with their data fully separated from each other.",
      role: "Maintained and extended an existing codebase: built new features from feature requests, fixed access-related issues, and tested the APIs.",
      highlights: [
        {
          title: "Multi-tenant data isolation",
          text: "Every request is tied to a logged-in user through cookie-based sessions. The user's company is read from the session on the server, never from the request body. Every database query is scoped to that company, so one organization can never read or change another's data, even if someone edits an ID in a request.",
        },
        {
          title: "Role-Based Access Control (6+ roles)",
          text: "Each API route checks the user's role itself before running any logic, so permissions are enforced on the server and not just by hiding buttons in the UI. Roles such as Company Admin, Supervisor, Manager, Staff and Biller each have different rights over products, billing and user records.",
        },
        {
          title: "Two onboarding flows",
          text: "Both flows create the same isolated company structure with the same role rules.",
          points: [
            "Self-registration: a company signs up and gets its own admin account.",
            "Admin-led setup: a Super Admin adds a company directly.",
          ],
        },
        {
          title: "REST APIs and testing",
          text: "Built endpoints for user management, roles, companies and products. I tested and debugged them with Postman, including cross-tenant and wrong-role requests to confirm they are blocked.",
        },
      ],
      challenge:
        "Applying role-based access correctly was the biggest problem in the project. With 6+ roles (Company Admin, Supervisor, Manager, Staff, Biller and others), some roles could reach actions or data they shouldn't, because permissions weren't being enforced consistently across the existing API routes.",
      solution:
        "I added a server-side role check inside each API route, based on the user's cookie session, so a request is rejected before any database work if the role isn't allowed. I also scoped every query to the user's company, so even a permitted role can only touch its own organization's data. Then I tested each route in Postman with different roles to confirm that allowed roles succeed and the others are blocked.",
      result:
        "Access rules are now enforced on the backend, not just hidden in the UI, and each role sees and changes only what it is supposed to.",
      flow: [
        "Request",
        "Read session cookie",
        "Identify user + company",
        "Check role in the API route",
        "Company-scoped Prisma query",
        "Response",
      ],
      stack:
        "Next.js, JavaScript (ES6+), Prisma ORM, MySQL, REST APIs, RBAC, Postman, Git, GitHub",
    },
  },
  {
       id: "digital-marketing-website",
    badge: "Internship project | WebTechAge Pvt Ltd",
    title: "Digital Marketing Website",
    subtitle: "Responsive website | React + Vite",
    short:
      "Responsive digital marketing website built with React and Vite, with a clean navbar, service sections and contact details, structured as reusable components.",
    tags: ["React.js", "Vite", "CSS3", "Responsive"],
    github: "", // paste the GitHub link here (button is hidden while empty)
    live: "https://bizsamparkx.in/", // paste the live website link here (button is hidden while empty)
    details: {
            overview:
        "A responsive digital marketing website built during my internship at WebTechAge Pvt Ltd, designed to present a company's services and contact details clearly on desktop and mobile.",
      highlights: [
        {
          title: "Reusable components",
          text: "The site is split into reusable React components such as the navbar, sections and contact area, which keeps the code easy to update and maintain.",
        },
        {
          title: "Responsive design",
          text: "The layout adapts to desktop, tablet and mobile screens with clean, consistent styling.",
        },
      ],
      stack: "React.js, Vite, JavaScript (ES6+), HTML5, CSS3",
    },
  },
];

export const experience = [
  {
    id: "webtechage-intern",
    badge: "6-month internship",
    title: "Full Stack Development Intern",
    org: "WebTechAge Pvt Ltd",
    subtitle: "WebTechAge Pvt Ltd | 6-month internship",
    short:
      "Worked on two real projects: a multi-tenant CRM & Inventory Management System and a Digital Marketing Website. Built features from feature requests, fixed access issues in existing code and tested APIs with Postman.",
    tags: ["Next.js", "Prisma", "MySQL", "React.js", "RBAC"],
    links: [
      {
        label: "CRM & Inventory",
        url: "https://github.com/Tamanna-1501/Inventory-CRM",
      },
      {
        label: "Marketing Website",
        url: "https://bizsamparkx.in/",
      },
    ],
    details: {
      overview:
        "A 6-month internship where I worked as a full-stack developer on two real projects, building new features from requests and maintaining existing code.",
      highlights: [
        {
          title: "CRM & Inventory Management System",
          text: "Maintained and extended an existing Next.js, Prisma and MySQL codebase. Built REST APIs, user management and two onboarding flows, enforced server-side RBAC across 6+ roles and kept each company's data isolated.",
        },
        {
          title: "Digital Marketing Website",
          text: "Built a responsive website with React and Vite, split into reusable components (navbar, service sections, contact details) that work on desktop and mobile.",
        },
        {
          title: "Testing and documentation",
          text: "Tested and debugged endpoints with Postman, wrote documentation for modules and workflows, and used Git and GitHub for version control.",
        },
      ],
      stack:
        "Next.js, React.js, Vite, JavaScript (ES6+), Prisma ORM, MySQL, REST APIs, RBAC, Postman, Git, GitHub",
    },
  },
  {
    id: "hcltech-training",
    badge: "3-month training",
    title: "Java Web Development with AI",
    org: "HCLTech",
    subtitle: "HCLTech | 3-month training",
    short:
      "Worked on an e-commerce website, Instant Bazaar, and learned HTML5, CSS3, JSP, Servlets and MySQL.",
    tags: ["Java", "JSP", "Servlets", "MySQL"],
    details: {
      overview:
        "A 3-month Java web development training at HCLTech, where I built an e-commerce website while learning the Java web stack.",
      highlights: [
        {
          title: "Instant Bazaar",
          text: "Worked on an e-commerce website called Instant Bazaar as the training project.",
        },
        {
          title: "What I learned",
          text: "HTML5, CSS3, JSP, Servlets and MySQL.",
        },
      ],
      stack: "Java, JSP, Servlets, HTML5, CSS3, MySQL",
    },
  },
];

export const education = [
  {
    title: "B.Tech in CSE (AI-ML)",
    org: "Vidya College of Engineering, Meerut",
    meta: "2022 - 2026 | CGPA 7.89",
    text: "Coursework includes DSA, DBMS, Operating Systems, Computer Networks and Java (OOP).",
  },
  {
    title: "Class XII",
    org: "Raghunath Girls Inter College, Meerut",
    meta: "2020 - 2022 | 70%",
    text: "",
  },
  {
    title: "Class X",
    org: "Raghunath Girls Inter College, Meerut",
    meta: "80.2%",
    text: "",
  },
];

export const achievements = [
  {
    title: "LeetCode: Coding Badges (2025 and 2026)",
    text: "Earned the 50+ Days Coding Badge in 2025 and another coding badge in 2026, while solving 120+ problems through consistent Data Structures & Algorithms practice.",
  },
  {
    title: "TATA Crucible Campus Quiz 2025",
    text: "Certificate of Participation.",
  },
];