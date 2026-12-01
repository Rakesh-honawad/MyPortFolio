import aiSoftwareEngineerImage from "../assets/project-ai-software-engineer.png";
import rockyTravelImage from "../assets/project-rocky-travel.png";
import realWeekendImage from "../assets/project-real-weekend.png";
import o2cIntelligenceImage from "../assets/project-o2c-intelligence.png";
import sweetShopImage from "../assets/project-sweet-shop.png";
import itAdminAgentImage from "../assets/project-it-admin-agent.png";
import procureFlowImage from "../assets/project-procureflow.png";
import loanEngineImage from "../assets/project-loan-engine.png";
import awsCertificate from "../assets/AWS.webp";
import agileCertificate from "../assets/IBM_agile.webp";
import webCertificate from "../assets/IBM_WEB.webp";
import emergingTechCertificate from "../assets/ibm_edunet.webp";
import quizCertificate from "../assets/quiz.webp";
import iotCertificate from "../assets/sgc.webp";
import railwayCertificate from "../assets/swr.webp";
import portfolioImage from "../assets/port.webp";
import inventoryImage from "../assets/project-inventory-management.png";
import procterVisionImage from "../assets/procterVisionAI.webp";
import examProctoringImage from "../assets/exam.webp";
import mystiGlyphImage from "../assets/keyboard.webp";
import emailBotImage from "../assets/emailbot.webp";
import bookstoreImage from "../assets/bookstore.webp";
import resume from "../assets/Rakesh_Honawad_resume.pdf";

export const portfolio = {
  routes: [
    { path: "/", label: "Home", target: "client" },
    { path: "/project", label: "Project archive", target: "service" },
  ],
  stages: [
    { id: "client", number: "01", label: "CLIENT", latency: "12ms" },
    { id: "api", number: "02", label: "API", latency: "18ms" },
    { id: "service", number: "03", label: "SERVICE", latency: "24ms" },
    { id: "database", number: "04", label: "DATABASE", latency: "31ms" },
    { id: "response", number: "05", label: "RESPONSE", latency: "12ms" },
  ],
  profile: {
    name: "Rakesh Honawad",
    title: "Electronics engineer turned backend engineer.",
    previousTagline: "I build modern & user-centric web experiences.",
    about:
      "I’m Rakesh Honawad, a software developer who thrives on turning ideas into reality with clean, maintainable code. I began in Electronics & Communication engineering, where following signals to their source taught me to think in systems. Now I build backend and AI software with the same method: trace a problem, understand the context, and make the whole thing work.",
    originalAboutBlocks: [
      {
        title: "Who I Am",
        content:
          "I'm Rakesh Honawad, a software developer who thrives on turning ideas into reality with clean, maintainable code.",
      },
      {
        title: "My Passion",
        content:
          "I love exploring new frameworks and architectures, constantly pushing the boundaries of what's possible on the web.",
      },
      {
        title: "Education",
        content:
          "B.E. in E&C Engineering (MS Ramaiah Institute, 2021–24) • Diploma in E&C (Govt Polytechnic Belagavi, 2018–21)",
      },
    ],
    facts: [
      { label: "LOCATION", value: "Bengaluru, India" },
      { label: "FOCUS", value: "Backend systems · Applied AI" },
      {
        label: "EDUCATION",
        value: "B.E. Electronics & Communication · MS Ramaiah Institute",
      },
      { label: "STATUS", value: "Open to entry-level roles" },
    ],
    email: "rakeshhonawad46@gmail.com",
    resume,
    links: {
      github: "https://github.com/Rakesh-honawad",
      linkedin: "https://www.linkedin.com/in/rakesh-honawad/",
      leetcode: "https://leetcode.com/u/iZD2EZzvWb",
      instagram: "https://instagram.com/raki_1432_",
    },
  },
  contact: {
    intro:
      "Let’s Chat! Whether you have a question, a project idea, or just want to connect, I’m always happy to hear from you. Drop me a message, and I’ll be in touch soon!",
    fields: [
      { name: "name", label: "NAME", placeholder: "Your name", type: "text" },
      { name: "email", label: "EMAIL", placeholder: "you@example.com", type: "email" },
      { name: "message", label: "MESSAGE", placeholder: "What would you like to talk about?", type: "textarea" },
    ],
    submitLabel: "Say Hello",
  },
  featuredProjects: [
    {
      name: "MiniAI",
      summary: "A compact AI project, focused on one clear interaction.",
      details:
        "A compact applied-AI project presented as a focused product idea. Its guiding question: how can intelligence make one useful task feel more direct?",
      tags: ["AI", "PRODUCT"],
      status: "EXPLORING",
    },
    {
      name: "AI Software Engineer",
      summary: "A bug-fixing agent designed to help investigate and repair code issues.",
      details:
        "An AI software-engineering agent centered on bug fixing: inspect the context around a defect, identify a likely cause, and make a repair easier to review.",
      tags: ["AI", "AGENT", "BUG FIXING"],
      status: "EXPLORING",
    },
    {
      name: "O2C Intelligence",
      summary: "An intelligence layer for order-to-cash workflows.",
      details:
        "An exploration of how an intelligence layer can make order-to-cash workflows easier to understand and act on.",
      tags: ["INTELLIGENCE", "O2C"],
      status: "EXPLORING",
    },
    {
      name: "ProcureFlow AI",
      summary: "AI-assisted workflows for the procurement process.",
      details:
        "An exploration of AI-assisted procurement workflows, connecting a request to a clearer next step.",
      tags: ["AI", "PROCUREMENT"],
      status: "EXPLORING",
    },
    {
      name: "MiniChat",
      summary: "An offline chat experience designed to work without a network.",
      details:
        "An offline-first chat concept designed to keep communication available when a network connection is not.",
      tags: ["OFFLINE", "CHAT"],
      status: "EXPLORING",
    },
    {
      name: "Real Weekend",
      summary: "A product concept for getting from weekend ideas to real plans.",
      details:
        "A project about making room for real plans, places, and time away from the feed.",
      tags: ["PRODUCT"],
      status: "EXPLORING",
    },
    {
      name: "Vantage",
      summary: "A focused view into the signals that matter.",
      details:
        "A project concept about turning a busy information space into one clearer point of view.",
      tags: ["SYSTEMS"],
      status: "EXPLORING",
    },
  ],
  // Add tools here; set liveUrl to enable the button or showLiveButton: false to hide it.
  tools: [],
  archiveProjects: [
    {
      name: "AI Software Engineer",
      image: aiSoftwareEngineerImage,
      technologies: ["Next.js", "FastAPI", "Tree-sitter", "Supabase", "GitHub Actions"],
      features: ["Repository knowledge graph", "Impact and dead-code analysis", "Evidence-grounded bug investigation", "Reviewable patches with baseline/patched tests", "Feature-branch delivery"],
      description:
        "A repository-aware engineering workspace that parses code into a symbol and dependency graph, then uses retrieved evidence to explain code, trace change impact, and investigate bugs. Candidate fixes stay in an isolated workspace as reviewable diffs; baseline-versus-patched tests and explicit developer approval keep the workflow grounded. The AI proposes a hypothesis—the tests and human review decide.",
      liveUrl: "https://mini-ai-workspace.vercel.app",
      github: "https://github.com/Rakesh-honawad/AI-Software-Engineer",
    },
    {
      name: "ProcureFlow AI",
      image: procureFlowImage,
      technologies: ["React", "TypeScript", "Node.js", "Express", "Gemini", "SendGrid"],
      features: ["Natural-language RFP drafting", "Structured requirements and line items", "Vendor management and email distribution", "AI proposal parsing", "Side-by-side comparison"],
      description:
        "An RFP and vendor-proposal workflow: describe a purchasing need, review an AI-structured request, select vendors, and compare parsed proposals with AI-assisted insights. The README documents simulated vendor responses for the demo; automatic inbound replies require additional email-domain configuration. The current backend uses an in-memory store, so this is best presented as a workflow prototype rather than a persistent production service.",
      github: "https://github.com/Rakesh-honawad/ProcureFlow-AI",
    },
    {
      name: "IT Admin Agent",
      image: itAdminAgentImage,
      technologies: ["Python", "FastAPI", "browser-use", "Playwright", "Groq", "SQLite"],
      features: ["Natural-language IT tasks", "User onboarding and license assignment", "Session revocation and MFA reset", "Domain and step-count guardrails", "Per-step audit logs and screenshots"],
      description:
        "A browser-based agent demo that turns an IT request into visible actions in a web admin panel, such as onboarding a user, assigning a license, or locking down an account. It uses browser-use with Playwright rather than direct application APIs, and constrains runs with an allowed-domain policy, step and time limits, and confirmation for sensitive actions. Each run records an audit report and screenshots.",
      github: "https://github.com/Rakesh-honawad/IT-admin-panel-",
    },
    {
      name: "Loan Eligibility Engine",
      image: loanEngineImage,
      technologies: ["Python", "AWS Lambda", "Amazon S3", "PostgreSQL / RDS", "n8n", "Docker"],
      features: ["CSV application intake", "Event-triggered validation and processing", "Eligibility and loan-product matching", "Applicant notifications", "Private-network AWS architecture"],
      description:
        "An event-driven backend pipeline for bulk loan applications. A CSV uploaded to S3 triggers a Lambda that validates and stores applicant data in PostgreSQL; n8n workflows evaluate eligibility, match loan products, and trigger notifications. The repository focuses on the serverless and networking architecture rather than a public interactive frontend, so GitHub is the available project link.",
      github: "https://github.com/Rakesh-honawad/loan-eligibility-engine",
    },
    {
      name: "O2C Intelligence",
      image: o2cIntelligenceImage,
      technologies: ["React", "D3.js", "FastAPI", "Python", "SQLite", "Gemini / Groq"],
      features: ["Graph from 19 SAP entity types", "Interactive order-to-cash visualization", "Natural-language questions translated to SQL", "SQL and result transparency", "Query guardrails and node highlighting"],
      description:
        "A graph-based system for exploring SAP Order-to-Cash data across orders, deliveries, invoices, payments, and accounting. It loads 19 entity types into a connected graph, visualizes relationships, and answers natural-language questions using generated read-only SQL against the underlying data—showing the query and results while highlighting relevant nodes. The live demo is best viewed on desktop; the project README notes that the site is not yet responsive.",
      liveUrl: "https://graph-based-data-modeling-and-query-sandy.vercel.app",
      github: "https://github.com/Rakesh-honawad/Graph-Based-Data-Modeling-and-Query-System",
    },
    {
      name: "Online Exam Proctoring System",
      image: examProctoringImage,
      technologies: ["Node.js", "Express", "React", "TensorFlow", "JWT"],
      description:
        "An online examination platform with real-time face monitoring and automatic detection of potential issues such as multiple faces, mobile phones, or the test taker leaving the frame. It can submit exams automatically and provides administrators with exam, score, and activity-log management.",
    },
    {
      name: "Rocky Travel",
      image: rockyTravelImage,
      technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
      features: ["Holiday packages and itineraries", "Versioned package publishing", "Travel articles", "Role-based staff workspace", "Traveller enquiry management"],
      description:
        "A full-stack travel website and staff workspace for Kerala and South India holidays. Travellers can browse packages, itineraries, articles, and submit trip enquiries; staff work in role-specific tools for package publishing, blog content, and enquiry follow-up. Optional AI helps staff draft or organize information, but its suggestions remain reviewable.",
      liveUrl: "https://touroperatorswebsite.vercel.app/packages",
      github: "https://github.com/Rakesh-honawad/vantage",
      links: [{ label: "Staff workspace login", url: "https://touroperatorswebsite.vercel.app/login" }],
    },
    {
      name: "Sweet Shop",
      image: sweetShopImage,
      technologies: ["Java 17", "Spring Boot", "React", "TypeScript", "MongoDB", "JWT"],
      features: ["Traditional-sweets storefront", "Search and category filters", "Cart and order tracking", "Real-time inventory controls", "Role-based admin tools"],
      description:
        "A full-stack e-commerce platform for traditional Indian sweets. Customers can browse and filter products, manage a cart, place orders, and track order status; administrators manage products, stock, users, and fulfilment. The project pairs a React/TypeScript storefront with a Spring Boot API, MongoDB storage, and JWT-based role access.",
      liveUrl: "https://sweet-shop-management-system-khaki.vercel.app",
      github: "https://github.com/Rakesh-honawad/Sweet-Shop-Management-System",
    },
    {
      name: "Real Weekend",
      image: realWeekendImage,
      technologies: ["Next.js", "TypeScript", "Cloudflare Pages", "D1", "Open-Meteo"],
      features: ["Place-first weekend planning", "Recent, dated traveller photos", "Time-aware spot planner", "Weather and Plan B suggestions", "Rating and photo moderation"],
      description:
        "A weekend-trip planning companion that helps people decide what a destination is like before they go. Place ratings, recent dated photos, local updates, services, a five-day forecast, and a half-day-to-two-day planner bring the research together; a Plan B helps when weather or crowds change. The public demo uses clearly identified sample destination content and accepts traveller contributions.",
      liveUrl: "https://real-weekend.pages.dev",
      github: "https://github.com/Rakesh-honawad/real-weekend-redesign",
    },
    {
      name: "ProcterVisionAI",
      image: procterVisionImage,
      technologies: ["Python", "OpenCV", "MediaPipe", "Google Drive"],
      description:
        "A computer-vision proctoring tool that records video only after multiple people remain in frame for more than three seconds. The threshold-based trigger is intended to reduce false alerts while supporting exam monitoring.",
      github: "https://github.com/Rakesh-honawad/ProctorVisionAI",
    },
    {
      name: "Inventory Management System",
      image: inventoryImage,
      technologies: ["Spring Boot", "MongoDB", "REST API", "Postman"],
      description:
        "A Spring Boot backend for managing product inventory through RESTful CRUD operations. It supports adding, updating, deleting, and retrieving products, tracking stock levels, and identifying low-stock items, with modular service and controller layers.",
      github: "https://github.com/Rakesh-honawad/Inventory-Management-System",
    },
    {
      name: "Bookstore Management",
      image: bookstoreImage,
      technologies: ["Go", "MySQL", "Gorilla Mux", "GORM"],
      description:
        "A Go backend service for managing bookstore records through RESTful CRUD endpoints. It connects Gorilla Mux and GORM to MySQL, with a focus on clean service structure and reliable book-data operations.",
      github: "https://github.com/Rakesh-honawad/Book-store",
    },
    {
      name: "Email-Bot",
      image: emailBotImage,
      technologies: ["Python", "PyPDF2", "Regex", "email.mime", "python-dotenv"],
      description:
        "A Python email automation tool that reads recipient details from PDF files and sends personalized messages in bulk. It extracts fields such as name, email, and company to prepare customized outreach for academic, HR, or marketing use.",
      github: "https://github.com/Rakesh-honawad/Email-Bot",
    },
    {
      name: "My-PortFolio",
      image: portfolioImage,
      technologies: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
      description:
        "A responsive personal portfolio built to present my skills, experience, and projects. The original version used a book-style project browser, draggable detail panels, animated dark mode, and page transitions.",
      github: "https://github.com/Rakesh-honawad/Portfolio.git",
    },
    {
      name: "MystiGlyph",
      image: mystiGlyphImage,
      technologies: ["Keyboard prototype", "Symbol encoding", "In progress"],
      description:
        "A custom keyboard prototype for composing messages in a symbolic or encoded language. The concept explores visually distinct private messaging, with AI-assisted encoding and decoding as a future direction.",
      github: "https://github.com/Rakesh-honawad/MystiGlyph",
    },
  ],
  skillLayers: [
    {
      name: "Languages",
      index: "L1",
      skills: ["Java", "C++", "Go", "Python", "JavaScript", "HTML", "CSS"],
    },
    {
      name: "Backend",
      index: "L2",
      skills: [
        "Spring Boot",
        "Node.js",
        "Express.js",
        "REST API",
        "JDBC",
        "React",
        "Tailwind",
      ],
    },
    {
      name: "AI",
      index: "L3",
      skills: ["OpenCV", "MediaPipe", "TensorFlow", "AI proctoring"],
    },
    {
      name: "Data",
      index: "L4",
      skills: ["MySQL", "MongoDB", "PDF parsing", "Regex"],
    },
    {
      name: "Cloud & Tools",
      index: "L5",
      skills: [
        "AWS",
        "Terraform",
        "Docker",
        "Git",
        "Postman",
        "JUnit 5",
        "Maven",
        "Netlify",
        "Vercel",
      ],
    },
  ],
  originalSkillGroups: [
    {
      name: "Programming Languages",
      skills: ["Java", "C++", "Go", "MySql", "Python"],
    },
    {
      name: "Web & Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind"],
    },
    {
      name: "Cloud & DevOps",
      skills: ["AWS", "Terraform", "Docker", "Git"],
    },
    {
      name: "Frameworks & Tools",
      skills: ["Postman", "Junit5", "Maven", "Netlify", "Vercel"],
    },
  ],
  openSource: [
    {
      project: "OpenELIS Global 2",
      label: "OPEN SOURCE / CONTRIBUTOR",
      description:
        "Open-source work with the global project building public-health laboratory information systems.",
      href: "https://github.com/openelisglobal/OpenELIS-Global-2",
    },
  ],
  experience: [
    {
      title: "Java Developer Intern",
      company: "iStudio",
      duration: "May 2025 – August 2025",
      points: [
        "Completed a 3-month intensive internship focused on Core Java, covering OOP principles, exception handling, multithreading, collections, file I/O, and JDBC.",
        "Built modular Java applications implementing CRUD operations using JDBC, with debugging and performance optimization techniques.",
        "Collaborated on peer-reviewed mock projects, applied test-driven development practices, and used Git for version control and task tracking.",
      ],
    },
    {
      title: "Signal Communication Intern",
      company: "South Western Railways",
      duration: "February 2024 – April 2024",
      points: [
        "Conducted a thorough analysis of the Railway Intranet and Network Management System, enhancing my understanding of telecom infrastructure and contributing to operational efficiency.",
        "Gained hands-on experience in Telecom Exchange and ISDN operations, deepening understanding of railway telecommunications.",
        "Completed internship training with a 95% satisfaction rating and commendation from supervisors.",
      ],
    },
    {
      title: "IoT Intern",
      company: "SGC Infotech",
      duration: "August 2021 – September 2021",
      points: [
        "Designed and implemented various IoT applications with Arduino, GSM, and Blynk, optimizing real-time monitoring and enhancing response times by 30%.",
        "Integrated GSM and GPS modules for efficient remote communication and tracking, ensuring a high accuracy rate of 95% for real-time alerts.",
        "Delivered multiple IoT projects, demonstrating strong skills in embedded systems and real-time monitoring.",
      ],
    },
  ],
  education: [
    {
      title: "B.E. in Electronics & Communication Engineering",
      institution: "MS Ramaiah Institute of Technology",
      duration: "2021 – 2024",
    },
    {
      title: "Diploma in Electronics & Communication",
      institution: "Government Polytechnic Belagavi",
      duration: "2018 – 2021",
    },
  ],
  certifications: [
    {
      title: "AWS Cloud Practitioner Essentials",
      description:
        "Completed AWS Cloud Practitioner Essentials training by AWS. Gained foundational knowledge of AWS Cloud concepts, services, security, and billing.",
      issuedBy: "Amazon Web Services (AWS)",
      year: "2025",
      image: awsCertificate,
    },
    {
      title: "Agile Explorer",
      description:
        "This certification demonstrates a foundational understanding of Agile principles and practices, including Scrum roles, Agile ceremonies, and iterative development cycles.",
      issuedBy: "IBM SkillsBuild",
      year: "2025",
      image: agileCertificate,
    },
    {
      title: "Web Development Fundamentals",
      description:
        "This certification validates proficiency in HTML, CSS, JavaScript, and responsive design with fundamental front-end concepts.",
      issuedBy: "IBM SkillsBuild",
      year: "2025",
      image: webCertificate,
    },
    {
      title: "Internship - Emerging Technologies",
      description:
        "2-week virtual internship under IBM SkillsBuild. Gained practical exposure to AI, Cybersecurity, Data Analytics, and Front-end Development.",
      issuedBy: "Edunet Foundation",
      year: "2023",
      image: emergingTechCertificate,
    },
    {
      title: "IEEE Technical Quiz",
      description:
        "Achieved 1st place in a Technical Quiz Competition organized by IEEE PES Day at Ramaiah Institute of Technology.",
      issuedBy: "IEEE PES",
      year: "2022",
      image: quizCertificate,
    },
    {
      title: "IoT - Internship",
      description:
        "Completed inplant training at SGC Infotech. Worked on IoT hardware and protocols with hands-on project experience.",
      issuedBy: "SGC Infotech",
      year: "2021",
      image: iotCertificate,
    },
    {
      title: "Internship - Signal Communication",
      description:
        "2-month internship at South Western Railway, Bangalore. Gained experience in telecom exchange, ISDN, and railway intranet.",
      issuedBy: "South Western Railways",
      year: "2024",
      image: railwayCertificate,
    },
  ],
};
