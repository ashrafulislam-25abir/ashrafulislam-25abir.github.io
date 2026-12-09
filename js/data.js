/**
 * Portfolio Data File: js/data.js
 * Contains all structured data for Md. Ashraful Islam's Portfolio.
 * Edit only this file to update personal details, projects, experience, skills, etc.
 */

const PORTFOLIO_DATA = {
  personalInfo: {
    name: "Md. Ashraful Islam",
    headline: "CSE Undergraduate • Research Enthusiast • AI & Machine Learning Enthusiast • Aspiring Software Engineer • Executive Member, Research Wing at Daffodil AI Club • CEO at StratifyX Global",
    typingRoles: [
      "Research Enthusiast",
      "AI & ML Enthusiast",
      "Aspiring Software Engineer",
      "CEO at StratifyX Global"
    ],
    email: "ashrafulislam.personal.info@gmail.com",
    phone: "01730634759",
    location: "Birulia, Savar, Dhaka, Bangladesh (Daffodil International University)",
    linkedin: "https://www.linkedin.com/in/md-ashraful-islam25/",
    github: "https://github.com/ashrafulislam-25abir",
    stratifyxWebsite: "https://stratifyxglobal.com",
    googleSitesPortfolio: "https://sites.google.com/diu.edu.bd/ashraful-islam-portfolio",
    cvPath: "assets/cv/Md_Ashraful_Islam_CV.docx",
    researchCvPath: "assets/cv/Md_Ashraful_Islam_CV%20For%20Research.pdf",
    languages: "Bengali (Native), English (Fluent)",
    aboutParagraphs: [
      "My interests lean strongly toward research. I am an Executive Member of the Research Wing at Daffodil AI Club, where I help create opportunities for students to explore research and showcase ideas. At StratifyX Global, I lead initiatives in research, content development and project management, and I enjoy turning research ideas into working AI-powered projects.",
      "I am a Computer Science and Engineering (CSE) undergraduate at Daffodil International University with a strong interest in Software Engineering, Artificial Intelligence, Machine Learning, and research. I enjoy building practical solutions, exploring emerging technologies, and continuously expanding my technical knowledge.",
      "Beyond academics, I serve as the CEO of StratifyX Global, where I lead initiatives in research, content development, and project management while collaborating with multidisciplinary teams. These experiences have strengthened my leadership, communication, and organizational skills.",
      "I am passionate about learning, solving real-world problems through technology, and contributing to impactful software, Artificial Intelligence, Machine Learning, and research projects while continuously growing as a future Software Engineer and AI/ML Engineer."
    ],
    quickFacts: [
      { label: "Education", value: "B.Sc. in CSE, DIU", icon: "fa-solid fa-graduation-cap" },
      { label: "Role", value: "CEO, StratifyX Global", icon: "fa-solid fa-briefcase" },
      { label: "Focus", value: "Research, AI/ML & Software", icon: "fa-solid fa-microchip" },
      { label: "Languages", value: "Bengali (Native), English (Fluent)", icon: "fa-solid fa-language" }
    ]
  },

  experience: [
    {
      role: "Executive Member, Research Wing",
      company: "Daffodil AI Club (DIU AI Club)",
      companyUrl: null,
      period: "2026 – 2027 (Current)",
      location: "Daffodil International University",
      isLeadership: true,
      image: "assets/images/events/daic-executive-member-2026.jpg",
      description: [
        "Contribute to the club's research initiatives, helping students explore research and strengthening the research culture at Daffodil International University."
      ]
    },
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
      grade: "CGPA 3.67",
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

  // Note: "Embedded Systems (ESP32)" skipped because no dedicated Hardware/Embedded skill group exists.
  skills: {
    "Research": [
      "Research Methodology", "Data Collection & Annotation", "Data Quality Assurance", "Technical Writing & Documentation"
    ],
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
      id: "reliefx-2",
      title: "ReliefX 2.0: AI-Assisted Smart Flood Relief Distribution & Quality Assurance System",
      category: "AI & Systems",
      extraCategories: ["Database"],
      badge: "4th Place, SQAT Summit 2026",
      // TODO: Add my own contribution line for ReliefX 2.0 when provided.
      description: "Follow-up to my ReliefX project. Focuses on preventing duplicate relief distribution, protecting beneficiary information, and improving transparency and fairness in relief management. Presented in the Project Showcasing Competition at the first-ever SQAT Summit 2026 (18 November 2026), where Team StratifyX Global placed 4th among the Top 5 teams. Mentor: Shahariar Sarkar, Lecturer, Dept. of CSE, DIU.",
      tags: ["Database", "AI & Systems", "Quality Assurance"],
      codeLink: null,
      liveLink: "https://sqat.site",
      liveLabel: "SQAT Summit",
      image: "assets/images/projects/reliefx-2.jpg"
    },
    {
      id: "aquasense-ai",
      title: "AquaSense AI: Smart Soil-Moisture Irrigation System",
      category: "AI & Systems",
      extraCategories: ["Hardware & Lab"],
      // TODO: Add AquaSense AI links (GitHub/Live) and my own contribution line when provided.
      description: "My first hardware + software project. A system that irrigates only when the soil actually needs it: a soil moisture sensor and an ESP32 send live readings to a FastAPI server, an AI model forecasts soil moisture up to 24 hours ahead, and a web dashboard lets users monitor moisture and control the pump (Auto / Manual) with built-in safety limits (maximum pump run time, rest period, and wet-soil watering block). Addressing the problem where about 90% of groundwater pumping in Bangladesh goes to irrigation and water tables in parts of the Barind region have dropped significantly, tests on 6 unseen locations showed about 41% less error on 2-hour forecasts than a \"no change\" baseline (training data comes from US sensors, so it needs validation and fine-tuning with local Bangladeshi soil data before field use). Presented at the 6th International Robo Tech Olympiad 2026 at Daffodil International University (IEEE Computer Society Bangladesh Chapter as Technical Partner), Team StratifyX Global.",
      tags: ["ESP32", "Soil Moisture Sensor", "FastAPI", "ML Forecasting", "Web Dashboard", "Hardware"],
      codeLink: null,
      liveLink: null,
      image: "assets/images/projects/aquasense-ai.jpg"
    },
    {
      id: "commentlens-ai",
      title: "CommentLens AI: AI Builders Congress 2026 Finalist",
      category: "AI & Systems",
      badge: "Finalist",
      description: "CommentLens AI was entered by Team StratifyX Global in the CivicSphere AI domain of the AI Builders Congress 2026 and reached the final round. Work includes a labeled Bangla/Banglish social media comment dataset (32,632 comments) for toxicity, claim and opinion classification. My role: Domain Expert and Product/UX Designer: data analysis, data labeling, data quality assurance and UI/UX design. Mentor: Shahariar Sarkar, Lecturer, Dept. of CSE, DIU.",
      tags: ["Bangla/Banglish Dataset", "Data QA", "UI/UX Design"],
      codeLink: null,
      liveLink: "https://commentlens.stratifyxglobal.com/",
      liveLabel: "Live Site",
      image: "assets/images/projects/commentlens.jpg"
    },
    {
      id: "newslensbd",
      title: "NewsLensBD",
      category: "Web & Software",
      // TODO: Add detailed NewsLensBD description, technologies, and my own contribution line when provided.
      description: "NewsLensBD (News Beyond the Ordinary) — web project by Team StratifyX Global.",
      tags: ["Web", "Team StratifyX Global"],
      codeLink: null,
      liveLink: "https://newslensbd.com",
      liveLabel: "Live Site",
      image: "assets/images/projects/newslensbd.jpg"
    },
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
      description: "Database-driven platform coordinating flood relief across multiple NGOs: beneficiaries, relief items, stock, distribution points and distribution records. Blocks duplicate relief for the same family within 7 days using stored procedures and triggers, protects beneficiary identity with salted cryptographic hashing, and includes an audit trail for blocked attempts and an area-wise fairness view. My role: requirement analysis and proposal, database implementation, feature development, QA and testing, technical documentation. DBMS Lab project, Team StratifyX, Summer 2026. Note: ReliefX 2.0 is the follow-up to this project.",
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
      title: "4th Place, Research Poster Competition 2026",
      organization: "Daffodil AI Club, Daffodil International University",
      detail: "4th Place among 85 participating teams, representing StratifyX Global.",
      badge: "4th Place",
      highlight: true,
      image: "assets/images/certificates/cert-research-poster-2026.jpg",
      eventImage: "assets/images/events/research-poster-2026.jpg"
    },
    {
      title: "4th Place (Top 5), Project Showcasing Competition, SQAT Summit 2026",
      organization: "SQAT Summit 2026 (18 Nov 2026)",
      detail: "ReliefX 2.0, Team StratifyX Global — placed 4th among the Top 5 teams.",
      badge: "4th Place",
      highlight: true,
      link: "https://sqat.site",
      linkText: "SQAT Summit",
      image: "assets/images/certificates/cert-sqat-summit-2026.jpg",
      eventImage: "assets/images/events/sqat-summit-2026.jpg"
    },
    {
      title: "Finalist, AI Builders Congress 2026",
      organization: "AI Builders Congress 2026 • CivicSphere AI Domain",
      detail: "CivicSphere AI domain, Team StratifyX Global (CommentLens AI).",
      badge: "Finalist",
      highlight: true,
      link: "https://commentlens.stratifyxglobal.com/",
      linkText: "Live Site",
      image: "assets/images/events/ai-builders-congress-2026.jpg"
    },
    {
      title: "Presenter, 6th International Robo Tech Olympiad 2026",
      organization: "Daffodil International University (IEEE Computer Society Bangladesh Chapter as Technical Partner)",
      detail: "AquaSense AI, presented with Team StratifyX Global at Daffodil International University.",
      badge: "Presenter",
      eventImage: "assets/images/events/robo-tech-olympiad-2026.jpg"
    },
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
      title: "Optimization Using Artificial Intelligence: Hill Climbing Algorithm",
      issuer: "GoEdu.ac (GEAC Accredited)",
      period: "December 4, 2026",
      icon: "fa-solid fa-brain",
      description: "Completed with distinction from GoEdu.ac under Instructor Nuruzzaman Faruqui, covering AI optimization and the hill climbing algorithm.",
      image: "assets/images/certificates/cert-goedu-hill-climbing-2026.jpg"
    },
    {
      title: "Know Thyself – Get Selectively Better",
      issuer: "GoEdu.ac (GEAC Accredited)",
      period: "December 4, 2026",
      icon: "fa-solid fa-compass",
      description: "Completed with distinction from GoEdu.ac under Instructor Dr. Md. Sabur Khan, focused on self-awareness and personal effectiveness.",
      image: "assets/images/certificates/cert-goedu-know-thyself-2026.jpg"
    },
    {
      title: "Self Esteem & Be You",
      issuer: "GoEdu.ac (GEAC Accredited)",
      period: "December 4, 2026",
      icon: "fa-solid fa-user-check",
      description: "Completed with distinction from GoEdu.ac under Instructor Nishat Tasnim, focused on confidence, self-esteem, and authentic personal growth.",
      image: "assets/images/certificates/cert-goedu-self-esteem-2026.jpg"
    },
    {
      title: "ChatGPT Basics, Usage and Prospects",
      issuer: "GoEdu.ac (GEAC Accredited)",
      period: "December 3, 2026",
      icon: "fa-solid fa-robot",
      description: "Completed with distinction from GoEdu.ac under Instructor Foyjunnessa Happy, covering ChatGPT fundamentals, practical usage, and prospects.",
      image: "assets/images/certificates/cert-goedu-chatgpt-basics-2026.jpg"
    },
    {
      title: "SQAT Summit 2026 – 4th Place in Project Showcasing (ReliefX 2.0)",
      issuer: "Dept. of Software Engineering & SQAT, DIU",
      period: "November 18, 2026",
      icon: "fa-solid fa-trophy",
      description: "Certificate of Achievement presented to StratifyX Global for securing 4th Place in Project Showcasing at SQAT Summit 2026 with ReliefX 2.0.",
      image: "assets/images/certificates/cert-sqat-summit-2026.jpg"
    },
    {
      title: "Research Poster Competition 2026 – Final Round Certificate of Achievement",
      issuer: "Department of CSE & Daffodil AI Club, DIU",
      period: "November 2026",
      icon: "fa-solid fa-award",
      image: "assets/images/certificates/cert-research-poster-2026.jpg"
    },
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
