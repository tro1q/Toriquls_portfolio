(function (global) {
  "use strict";

  function deepFreeze(obj) {
    if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
      Object.freeze(obj);
      Object.keys(obj).forEach(function (key) {
        deepFreeze(obj[key]);
      });
    }
    return obj;
  }

  var data = {
    profile: {
      name: "Toriqul Islam",
      email: "toriqul6812@gmail.com",
      resumePath: "assets/resume/Toriqul-Islam-Resume.pdf",
      socials: {
        github: "https://github.com/tro1q",
        linkedin: "https://www.linkedin.com/in/toriqul-islam-8915072bb/",
        instagram: "https://www.instagram.com/toriq_islm/"
      }
    },

    skills: [
      {
        id: "languages",
        title: "Programming Languages",
        description: "Core languages used across systems, desktop, and web engineering.",
        items: ["Java", "C#", "C++", "JavaScript", "Python", "PHP"]
      },
      {
        id: "frontend",
        title: "Frontend",
        description: "Building responsive, accessible, and component-driven interfaces.",
        items: ["HTML5", "CSS3", "JavaScript", "React.js"]
      },
      {
        id: "backend",
        title: "Backend",
        description: "Server-side application logic, validation, and RESTful API design.",
        items: ["Node.js", "Express.js", "REST APIs"]
      },
      {
        id: "database",
        title: "Database",
        description: "Relational and document data modeling, querying, and persistence.",
        items: ["MongoDB", "SQL"]
      },
      {
        id: "tools",
        title: "Tools and Technologies",
        description: "Version control, development environments, Linux workflows, and UI design.",
        items: ["Git", "GitHub", "VS Code", "Visual Studio", "Linux", "Figma"]
      },
      {
        id: "additional",
        title: "Additional",
        description: "AI workflows, architectural thinking, and object-oriented engineering.",
        items: [
          "AI/LLM API Integration",
          "Software Architecture and Design",
          "Object-Oriented Programming"
        ]
      }
    ],

    projectCategories: [
      { id: "all", label: "All Projects" },
      { id: "fullstack", label: "Full-Stack & Web" },
      { id: "ai-backend", label: "AI & Backend Systems" },
      { id: "desktop-db", label: "Desktop & Database" }
    ],

    featuredProjects: [
      {
        id: "ai-interview-platform",
        title: "AI-Powered Interview Preparation Platform",
        category: "fullstack",
        categoryLabel: "Full-Stack & AI",
        context: "Full-Stack Web Application",
        summary:
          "Full-stack platform combining a React/Vite frontend with an Express.js REST backend and MongoDB to generate tailored interview reports and resume summaries.",
        highlights: [
          "Built a React and Vite frontend connected to an Express.js REST API and MongoDB database.",
          "Engineered AI/LLM analysis pipelines combining job descriptions, resume PDFs, and self-descriptions.",
          "Implemented user authentication and end-to-end storage and management for generated interview reports.",
          "Designed a responsive UI for creating, reviewing, and organizing personalized interview preparation plans."
        ],
        stack: ["React", "Vite", "Node.js", "Express.js", "MongoDB", "AI/LLM Integration"],
        image: "assets/images/projects/interview-platform.svg",
        imageAlt: "System architecture diagram of the AI-Powered Interview Preparation Platform",
        isDiagram: true,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "night-watch",
        title: "Night Watch — Stateful Transaction Decision Engine",
        category: "ai-backend",
        categoryLabel: "Backend & Rule Engine",
        context: "RUET CSE Fest 2K27 Byte City AI Hackathon (Mission 01)",
        summary:
          "Stateful HTTP transaction decision engine featuring deterministic rule evaluation, decision prioritization, strict API validation, and automated test coverage.",
        highlights: [
          "Developed for RUET CSE Fest 2K27 Byte City AI Hackathon (Mission 01).",
          "Implemented stateful transaction processing across sequential HTTP requests.",
          "Built deterministic rule evaluation and decision prioritization pipelines.",
          "Added strict API input validation alongside automated tests covering validation, sequencing, and decision logic."
        ],
        stack: ["Node.js", "JavaScript", "HTTP", "Deterministic Rule Engine", "Automated Testing"],
        image: "assets/images/projects/night-watch.svg",
        imageAlt: "Flow diagram of Night Watch stateful transaction validation and deterministic rule engine",
        isDiagram: true,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "clubkit",
        title: "ClubKit — University Club Management System",
        category: "fullstack",
        categoryLabel: "Frontend Architecture",
        context: "Academic Web Application",
        summary:
          "Responsive university club management interfaces supporting role-specific workflows for club members, executives, event coordinators, and treasurers.",
        highlights: [
          "Designed dedicated role-specific interfaces for members, club executives, event coordinators, and treasurers.",
          "Built interactive client-side workflows covering login, registration, club management, events, volunteers, scheduling, finance, and reporting.",
          "Structured clean HTML, CSS, and Vanilla JavaScript components backed by browser-side mock data."
        ],
        stack: ["HTML", "CSS", "Vanilla JavaScript"],
        image: "assets/images/projects/clubkit.svg",
        imageAlt: "Module diagram showing ClubKit role-based portals and workflow modules",
        isDiagram: true,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "gridwise",
        title: "GridWise — Campus Microgrid Optimizer",
        category: "ai-backend",
        categoryLabel: "AI & Optimization",
        context: "BUP CSE Fest 2026 Hackathon",
        summary:
          "AI-assisted 24-hour campus microgrid optimization and decision-support system coordinating solar generation, battery storage, and grid supply.",
        highlights: [
          "Built for the BUP CSE Fest 2026 Hackathon.",
          "Implemented natural language interpretation to convert operator notes into structured operational directives.",
          "Developed Python dispatch optimization logic coordinating solar, battery storage, and grid supply to minimize energy cost under physical and operational constraints."
        ],
        stack: ["Python", "AI/LLM Integration", "Optimization"],
        image: "assets/images/projects/gridwise.svg",
        imageAlt: "Schematic diagram of GridWise natural language directive parsing and 24-hour dispatch optimizer",
        isDiagram: true,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "gym-management-system",
        title: "Gym Management System",
        category: "desktop-db",
        categoryLabel: "Desktop & SQL",
        context: "Database-Driven Desktop Application",
        summary:
          "Database-driven management application handling member registration, attendance tracking, billing operations, and staff salary records.",
        highlights: [
          "Implemented CRUD workflows to add, update, and delete member records with SQL database integration.",
          "Built membership fee billing, payment tracking, and attendance monitoring modules.",
          "Structured staff information and salary management features using Object-Oriented Programming in C#/.NET."
        ],
        stack: ["C#/.NET", "SQL", "OOP"],
        image: "assets/images/gym.png",
        imageAlt: "Login interface screenshot of the C#/.NET Gym Management System",
        isDiagram: false,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "shop-management-system",
        title: "Shop Management System",
        category: "desktop-db",
        categoryLabel: "Java Swing Desktop",
        context: "Desktop Inventory & Sales App",
        summary:
          "Java Swing desktop application for product, sales, and inventory management with automatic profit/loss calculation and stock alerts.",
        highlights: [
          "Built product, sales, and inventory management workflows using event-driven Java Swing interfaces.",
          "Implemented automatic profit and loss calculation from purchase and sales data.",
          "Added low-stock and out-of-stock warning alerts alongside a monthly sales tracking Data Grid View."
        ],
        stack: ["Java", "Java Swing", "OOP"],
        image: "assets/images/projects/shop-management.svg",
        imageAlt: "Desktop module diagram of the Java Swing Shop Management System",
        isDiagram: true,
        repoUrl: null,
        liveUrl: null
      }
    ],

    foundationalProjects: [
      {
        id: "tic-tac-toe",
        title: "Tic-Tac-Toe Game",
        context: "Vanilla JavaScript Practice",
        summary:
          "Interactive browser game featuring dynamic DOM state updates, turn management, win/draw detection, and game reset logic.",
        highlights: [
          "Implemented board state tracking and winning pattern evaluation in Vanilla JavaScript.",
          "Updated UI cells dynamically using safe DOM manipulation and event listeners."
        ],
        stack: ["JavaScript", "DOM", "HTML5", "CSS3"],
        image: "assets/images/tic-tac-toe.png",
        imageAlt: "Screenshot of the browser-based Tic-Tac-Toe game",
        isDiagram: false,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "rock-paper-scissors",
        title: "Rock Paper Scissors",
        context: "Vanilla JavaScript Practice",
        summary:
          "Responsive browser game with computer move generation, live score counters, and real-time round outcome feedback.",
        highlights: [
          "Built event-driven choice handling and randomized computer opponent logic.",
          "Maintained live player vs. computer scores with clear visual round feedback."
        ],
        stack: ["HTML5", "CSS3", "JavaScript"],
        image: "assets/images/rock-paper-scissors.png",
        imageAlt: "Screenshot of the Rock Paper Scissors browser game",
        isDiagram: false,
        repoUrl: null,
        liveUrl: null
      },
      {
        id: "amazon-clone",
        title: "Amazon Homepage UI Clone",
        context: "Frontend Layout Practice",
        summary:
          "Static e-commerce homepage layout built to practice responsive navigation bars, multi-column product grids, and CSS Flexbox.",
        highlights: [
          "Structured multi-tier header, search bar, category cards, and responsive grid sections.",
          "Practiced CSS Flexbox alignment, spacing consistency, and visual hierarchy."
        ],
        stack: ["HTML5", "CSS3", "Flexbox"],
        image: "assets/images/amazon-clone.jpg",
        imageAlt: "Screenshot of the static Amazon Homepage UI Clone layout",
        isDiagram: false,
        repoUrl: null,
        liveUrl: null
      }
    ]
  };

  global.PortfolioData = deepFreeze(data);
})(window);
