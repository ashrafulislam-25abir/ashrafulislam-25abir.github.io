/**
 * Portfolio Data File: js/data.js
 * Contains all structured data for Md. Ashraful Islam's Portfolio.
 * Edit only this file to update personal details, projects, experience, skills, etc.
 */

const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Md. Ashraful Islam",
    headline: "CSE Undergraduate • Aspiring Software Engineer • AI & Machine Learning Enthusiast • Research Enthusiast • CEO at StratifyX Global",
    typingRoles: [
      "Aspiring Software Engineer",
      "AI & ML Enthusiast",
      "Research Enthusiast",
      "CEO at StratifyX Global"
    ],
    email: "ashrafulislam.personal.info@gmail.com",
    phone: "01730634759",
    location: "Birulia, Savar, Dhaka, Bangladesh (Daffodil International University)",
    linkedin: "https://www.linkedin.com/in/md-ashraful-islam25/",
    github: "https://github.com/ashrafulislam-25abir",
    stratifyxWebsite: "https://stratifyxglobal.com",
    cvPath: "assets/cv/Md_Ashraful_Islam_CV.docx",
    languages: "Bengali (Native), English (Fluent)",
    aboutParagraphs: [
      "I am a Computer Science and Engineering (CSE) undergraduate at Daffodil International University with a strong interest in Software Engineering, Artificial Intelligence, Machine Learning, and research. I enjoy building practical solutions, exploring emerging technologies, and continuously expanding my technical knowledge.",
      "Beyond academics, I serve as the CEO of StratifyX Global, where I lead initiatives in research, content development, and project management while collaborating with multidisciplinary teams. These experiences have strengthened my leadership, communication, and organizational skills.",
      "I am passionate about learning, solving real-world problems through technology, and contributing to impactful software, Artificial Intelligence, Machine Learning, and research projects while continuously growing as a future Software Engineer and AI/ML Engineer."
    ],
    quickFacts: [
      { label: "Education", value: "B.Sc. in CSE, DIU", icon: "fa-solid fa-graduation-cap" },
      { label: "Role", value: "CEO, StratifyX Global", icon: "fa-solid fa-briefcase" },
      { label: "Focus", value: "Software, AI/ML, Research", icon: "fa-solid fa-microchip" },
      { label: "Languages", value: "Bengali (Native), English (Fluent)", icon: "fa-solid fa-language" }
    ]
  },

  experience: [
    {
      role: "Chief Executive Officer",
      company: "StratifyX Global",
      companyUrl: "https://stratifyxglobal.com",
      period: "March 2025 – Present",
      location: "Dhaka, Bangladesh",
      isLeadership: true,
      description: [
        "Lead initiatives in research, content development and project management, collaborating with multidisciplinary teams.",
        "Represented StratifyX Global at AI DEV FEST 2026 (AI Hackathon & Vibe Coding Track), building and presenting the SafeOrder Wallet prototype with teammates Gulam Sakaria and Sumiya Akter Nirjona.",
        "StratifyX Global delivered the official website for Badrakanda High School, a government school project (2026).",
        "Represented StratifyX Global in the Promptcraft Challenge at the 5th National Data Science Summit 2026."
      ]
    },
    {
      role: "Executive Member",
      company: "DIU Computer & Programming Club",
      companyUrl: null,
      period: "March 2026 – Present",
      location: "Daffodil International University",
      isLeadership: true,
      description: [
        "Active involvement in club operations, programming events, student engagement, and tech community activities."
      ]
    },
    {
      role: "Assistant Developer (Quality Assurance)",
      company: "Badrakanda High School Website project, StratifyX Global",
      companyUrl: "https://stratifyxglobal.com",
      period: "2026",
      location: "Dhaka, Bangladesh",
      isLeadership: false,
      description: [
        "Reviewed the website to identify functional and UI defects, analyzed root causes and reported them to the development team.",
        "Supported the team in resolving issues to improve the quality and stability of the final launch (1–2 month project)."
      ]
    }
  ],

  education: [
    {
      degree: "B.Sc. in Computer Science and Engineering",
      institution: "Daffodil International University, Dhaka",
      period: "2024 – Present",
      // NOTE: confirm the CGPA value before publishing
      grade: "CGPA 3.50 (as of Summer 2026); Spring 2026 SGPA 3.94",
      coursework: [
        "Data Structures",
        "Object Oriented Programming",
        "Database Management Systems",
        "Compiler Design",
        "Theory of Computation",
        "Digital Logic Design",
        "Numerical Methods"
      ]
    },
    {
      degree: "Higher Secondary Certificate (HSC), Science",
      institution: "BAF Shaheen College, Shamshernagar",
      period: "2022",
      grade: "GPA 5.00 / 5.00",
      coursework: []
    },
    {
      degree: "Secondary School Certificate (SSC), Science",
      institution: "Moulvibazar Govt. High School, Moulvibazar",
      period: "2020",
      grade: "GPA 5.00 / 5.00",
      coursework: []
    }
  ],

  skills: {
    "Programming": [
      "C", "C++", "Java", "JavaScript", "HTML", "CSS"
    ],
    "Databases & Frameworks": [
      "MySQL (stored procedures, triggers)", "Spring Boot", "JavaFX", "Bison"
    ],
    "Learning now": [
      "Frontend Development", "Artificial Intelligence", "Machine Learning"
    ],
    "Office & Tools": [
      "Microsoft Word", "Excel", "PowerPoint", "Microsoft 365 Copilot"
    ],
    "Professional": [
      "Leadership", "Teamwork", "Communication", "Problem-solving", "Content Writing", "Facebook Marketing & Content Strategy", "Project Management"
    ]
  },

  projects: [
    {
      id: "safeorder-wallet",
      title: "SafeOrder Wallet – AI-Powered F-Commerce Trust & Escrow",
      category: "AI & Systems",
      description: "AI-assisted seller trust verification, delivery-based escrow payment release, and fair dispute resolution platform for Facebook commerce (F-commerce) in Bangladesh. Developed as a prototype for AI DEV FEST 2026 (AI Hackathon & Vibe Coding Track) representing StratifyX Global alongside team members Gulam Sakaria (Team Lead) and Sumiya Akter Nirjona. Features a calibrated LightGBM seller risk model with plain-language risk factors, a simulated wallet with milestone payment release upon delivery confirmation, prompt injection defense, and human-in-the-loop dispute triage.",
      tags: ["Python", "FastAPI", "AI & ML", "LightGBM", "FinTech Escrow", "Cybersecurity"],
      team: [
        { name: "Gulam Sakaria (Lead)", url: "https://www.linkedin.com/in/gulamsakaria/" },
        { name: "Md. Ashraful Islam", url: "https://www.linkedin.com/in/md-ashraful-islam25/" },
        { name: "Sumiya Akter Nirjona", url: "https://www.linkedin.com/in/sumiya-akter-nirjona-590967433/" }
      ],
      codeLink: "https://github.com/gulamsakaria/safeorder",
      liveLink: "https://safeorder.stratifyxglobal.com/",
      image: "assets/images/certificates/cert-ai-dev-fest-2026.jpg"
    },
    {
      id: "reliefx",
      title: "ReliefX – Smart Flood Relief Management System",
      category: "Database",
      description: "Database-driven platform coordinating flood relief across multiple NGOs: beneficiaries, relief items, stock, distribution points and distribution records. Blocks duplicate relief for the same family within 7 days using stored procedures and triggers, protects beneficiary identity with salted cryptographic hashing, and includes an audit trail for blocked attempts and an area-wise fairness view. My role: requirement analysis and proposal, database implementation, feature development, QA and testing, technical documentation. DBMS Lab project, Team StratifyX, Summer 2026.",
      tags: ["MySQL", "Stored Procedures", "Triggers"],
      codeLink: "https://github.com/ashrafulislam-25abir/ReliefX-Smart-Flood-Relief-Management-System",
      liveLink: "https://lnkd.in/gYc_V5Zr",
      image: "assets/images/projects/reliefx.jpg"
    },
    {
      id: "badrakanda-school",
      title: "Badrakanda High School Website",
      category: "Web & Software",
      description: "Official website of a government school, delivered by StratifyX Global (2026). I worked as Assistant Developer on defect analysis and quality assurance.",
      tags: ["Web", "QA"],
      codeLink: null,
      liveLink: "https://badrakandahighschool.edu.bd/",
      image: "assets/images/projects/badrakanda-school.jpg"
    },
    {
      id: "omni-calc",
      title: "OmniCalc – Multi-Model DSL Calculator",
      category: "AI & Systems",
      description: "Domain-Specific Language calculator for CSE314 Compiler Design Lab. I built the Bison grammar (parser.y), expression evaluation, operator precedence and associativity, resolved shift/reduce conflicts and prepared the documentation. Summer 2026.",
      tags: ["C/C++", "Bison"],
      codeLink: "https://github.com/ashrafulislam-25abir/OmniCalc_A-MultiModel-DSL-Calculator",
      liveLink: null,
      image: "assets/images/projects/omni-calc.jpg"
    },
    {
      id: "5g-network",
      title: "5G Network Architecture Design for Smart City Applications",
      category: "AI & Systems",
      description: "Network architecture design for smart city applications using 5G.",
      tags: ["5G", "Network Design"],
      codeLink: "https://github.com/ashrafulislam-25abir/5G-Network-Architecture-Design-for-Smart-City-Applications",
      liveLink: null,
      image: null
    },
    {
      id: "uplift",
      title: "UpLift – Ride Sharing System",
      category: "Web & Software",
      description: "Desktop application with a JavaFX (FXML) frontend, Spring Boot REST API backend and MySQL database, using MVC architecture and role-based authentication and authorization. CSE222 OOP Lab, Fall 2025.",
      tags: ["Java", "JavaFX", "Spring Boot", "MySQL"],
      // TODO: Add GitHub repository link once public
      codeLink: null,
      liveLink: null,
      image: null
    },
    {
      id: "library-mgmt",
      title: "Library Management System",
      category: "Web & Software",
      description: "Terminal-based library application built with core data structures. CSE124 Data Structure Lab, Summer 2025.",
      tags: ["C/C++", "Data Structures"],
      // TODO: Add GitHub repository link once public
      codeLink: null,
      liveLink: null,
      image: null
    },
    {
      id: "digital-lock",
      title: "Digital Lock with Binary Code",
      category: "Hardware & Lab",
      description: "Digital lock project based on binary code.",
      tags: ["Digital Logic"],
      codeLink: "https://github.com/ashrafulislam-25abir/Digital_Lock_with_Binary_Code",
      liveLink: null,
      image: null
    },
    {
      id: "fire-alarm",
      title: "Fire Alarm Circuit",
      category: "Hardware & Lab",
      description: "Electronic Devices and Circuits lab project (CSE216, Fall 2025).",
      tags: ["Electronics"],
      codeLink: "https://github.com/ashrafulislam-25abir/CSE216-Lab-Project",
      liveLink: null,
      image: null
    },
    {
      id: "compiler-design",
      title: "Compiler Design Course Work",
      category: "AI & Systems",
      description: "Compiler Design course work and lab programs.",
      tags: ["C/C++", "Bison"],
      codeLink: "https://github.com/ashrafulislam-25abir/Compiler-Design",
      liveLink: null,
      image: null
    }
  ],

  achievements: [
    {
      title: "AI DEV FEST 2026 – AI Hackathon & Vibe Coding Track",
      organization: "DIU Computer & Programming Club (Title Sponsor: upay / UCB Fintech • Snacks Partner: ALL TIME)",
      detail: "Proudly represented StratifyX Global alongside teammates Gulam Sakaria and Sumiya Akter Nirjona in the competitive AI Hackathon and Vibe Coding track. Built 'SafeOrder Wallet' under pressure—an innovative AI-assisted seller trust check, held payment escrow, and dispute resolution system addressing trust issues in Facebook commerce. Awarded Certificate of Participation, kits, and gifts.",
      badge: "Hackathon Participant",
      link: "https://safeorder.stratifyxglobal.com/",
      linkText: "Try SafeOrder Wallet",
      image: "assets/images/certificates/cert-ai-dev-fest-2026.jpg"
    },
    {
      title: "Promptcraft Challenge Participant",
      organization: "5th National Data Science Summit 2026 (DIU Dept. of Software Engineering & Data Science Lab)",
      detail: "Represented StratifyX Global in the competitive Promptcraft Challenge. Awarded Certificate of Participation.",
      badge: "Certificate of Participation",
      image: "assets/images/certificates/cert-promptcraft-2026.jpg",
      eventImage: "assets/images/events/event-promptcraft-summit.jpg"
    },
    {
      title: "Idea Presentation at ICADHI 2026",
      organization: "IEEE International Congress on AI & Digital Health Innovations, DIU",
      detail: "Presented an innovative idea at the international congress. Recognized among the Top 45 ideas representing Team StratifyX Global.",
      badge: "Top 45 Ideas",
      image: "assets/images/certificates/cert-icadhi-2026.jpg",
      eventImage: "assets/images/events/event-icadhi-stratifyx-top45.jpg"
    },
    {
      title: "Generative AI Presentation",
      organization: "Compiler Design Course, DIU",
      detail: "Presented on the emerging applications and architecture of Generative AI, prompt engineering principles, and best practices.",
      badge: "Academic Presentation",
      eventImage: "assets/images/events/event-generative-ai-presentation.jpg"
    },
    {
      title: "TypeTrek Face-Off Typing Contest",
      organization: "DIU Computer & Programming Club",
      detail: "Secured 35th place in the Fall 2025 speed typing competition with 36.33 WPM.",
      badge: "35th Place",
      image: "assets/images/certificates/cert-typetrek-2025.jpg",
      eventImage: "assets/images/events/event-typetrek-leaderboard.jpg"
    },
    {
      title: "World Migratory Bird Day Art Competition",
      organization: "Bangladesh Forest Department & Nature Conservation Society (NCS)",
      detail: "Awarded Second Position in the Group A Art Competition on World Migratory Bird Day (May 10, 2017).",
      badge: "2nd Position",
      image: "assets/images/certificates/cert-migratory-bird-day-2017.jpg"
    },
    {
      title: "Unlock the Algorithms Contest",
      organization: "DIU Computer & Programming Club",
      detail: "Participated in the competitive programming algorithmic contest (Summer 2025).",
      badge: "Contestant"
    },
    {
      title: "Take-Off Programming Contest",
      organization: "DIU Computer & Programming Club",
      detail: "Participated in the freshman-level programming competition (Fall 2024).",
      badge: "Contestant"
    },
    {
      title: "National Olympiad Competitions",
      organization: "BDBO & Bangladesh Math Olympiad",
      detail: "BDBO Biology Olympiad participant (2021, National level) and Math Olympiad participant (2018).",
      badge: "National Participant"
    }
  ],

  certifications: [
    {
      title: "AI DEV FEST 2026 (AI Hackathon & Vibe Coding Track)",
      issuer: "DIU Computer & Programming Club (DIU CPC)",
      period: "October 2026",
      icon: "fa-solid fa-laptop-code",
      image: "assets/images/certificates/cert-ai-dev-fest-2026.jpg"
    },
    {
      title: "Promptcraft Challenge - Data Science Summit 2026",
      issuer: "DIU Dept. of Software Engineering & Data Science Lab",
      period: "July 2026",
      icon: "fa-solid fa-wand-magic-sparkles",
      image: "assets/images/certificates/cert-promptcraft-2026.jpg"
    },
    {
      title: "Idea Presentation at ICADHI 2026",
      issuer: "IEEE Congress on AI & Digital Health Innovations, DIU",
      period: "June 2026",
      icon: "fa-solid fa-brain",
      image: "assets/images/certificates/cert-icadhi-2026.jpg"
    },
    {
      title: "TypeTrek Face-Off Speed Typing",
      issuer: "DIU Computer & Programming Club",
      period: "Fall 2025",
      icon: "fa-solid fa-keyboard",
      image: "assets/images/certificates/cert-typetrek-2025.jpg"
    },
    {
      title: "Art of Problem Definition",
      issuer: "Passport to Earning Bangladesh, UNICEF (Generation Unlimited)",
      period: "December 2025",
      icon: "fa-solid fa-lightbulb",
      image: "assets/images/certificates/cert-art-of-problem-definition.jpg"
    },
    {
      title: "DIU_CYBERCON Workshop (AI Red Team & Threat Intelligence)",
      issuer: "Cyber Security Club, Daffodil International University",
      period: "October 2025",
      icon: "fa-solid fa-shield-halved",
      image: "assets/images/certificates/cert-cybercon-2025.jpg"
    },
    {
      title: "Smart Nanomaterials: Where Medicine, Energy, Material Science & AI Converge",
      issuer: "NanoBio Technology Center (NBTC), DIU & Coppin State University, USA",
      period: "2025",
      icon: "fa-solid fa-atom",
      image: "assets/images/certificates/cert-nanomaterials-ai-2025.jpg"
    },
    {
      title: "World Migratory Bird Day 2017 (2nd Position - Art)",
      issuer: "Bangladesh Forest Department & Nature Conservation Society (NCS)",
      period: "May 2017",
      icon: "fa-solid fa-palette",
      image: "assets/images/certificates/cert-migratory-bird-day-2017.jpg"
    },
    {
      title: "Microsoft 365 Copilot Learning Path",
      issuer: "Microsoft (Introduction, Create & Draft, Summarize, Analyze, Edit & Extend)",
      period: "2025",
      icon: "fa-brands fa-microsoft"
    },
    {
      title: "Professional Computer Skills and Spoken English",
      issuer: "Saifur's, Moulvibazar Branch",
      period: "2017",
      icon: "fa-solid fa-comments"
    }
  ],

  volunteering: [
    {
      title: "ICPC Asia Dhaka Regional Contest 2024",
      role: "Event Organizer & Volunteer",
      host: "Daffodil International University (DIU)",
      description: "Helped organize the prestigious regional collegiate programming contest, building leadership, event coordination, teamwork and communication skills.",
      certificate: "assets/images/certificates/cert-icpc-volunteer-2024.jpg",
      image: "assets/images/events/event-icpc-volunteer.jpg"
    },
    {
      title: "Monon-Moncho: The Mindset Olympiad",
      role: "Event Volunteer",
      host: "Inter-College Competition 2025, Hosted by DIU",
      description: "Assisted in program operations, welcoming participants, and managing logistic arrangements.",
      certificate: "assets/images/certificates/cert-mindset-olympiad-volunteer.jpg",
      image: "assets/images/events/event-mindset-olympiad-team.jpg"
    }
  ],

  volunteeringHighlight: "Actively volunteered in campus and community events, assisted in managing large programs and collaborated with teams to achieve goals."
};
