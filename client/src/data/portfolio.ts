import portfolioImage from "../assets/port.webp";
import bookstoreImage from "../assets/bookstore.webp";
import procterVisionImage from "../assets/procterVisionAI.webp";
import emailBotImage from "../assets/emailbot.webp";
import keyboardImage from "../assets/keyboard.webp";
import examImage from "../assets/exam.webp";
import awsCertificate from "../assets/AWS.webp";
import agileCertificate from "../assets/IBM_agile.webp";
import webCertificate from "../assets/IBM_WEB.webp";
import emergingTechCertificate from "../assets/ibm_edunet.webp";
import quizCertificate from "../assets/quiz.webp";
import iotCertificate from "../assets/sgc.webp";
import railwayCertificate from "../assets/swr.webp";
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
  // Add liveUrl to activate a button; set showLiveButton: false to remove it from a project.
  archiveProjects: [
    {
      name: "My-PortFolio",
      image: portfolioImage,
      technologies: [
        "React",
        "Tailwindcss",
        "css",
        "vite",
        "Framer Motions",
        "Draggable Interface",
      ],
      description:
        "A fully responsive and interactive personal portfolio website designed to highlight my skills, projects, and experience. The site features a unique book-style project layout, draggable Read More panels, custom dark mode toggle with animation, and smooth transitions — all optimized for performance and mobile responsiveness. Built to reflect both design and development proficiency.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/Portfolio.git",
    },
    {
      name: "Inventory Management System",
      image: null,
      technologies: ["Spring Boot", "MongoDB", "REST API", "Postman"],
      description:
        "A backend application that manages product inventory using CRUD operations. Features include adding, updating, deleting, and retrieving products, as well as managing stock levels and identifying low-stock items. Built using Spring Boot and MongoDB with clean, modular service and controller layers.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/Inventory-Management-System",
    },
    {
      name: "ProcterVisionAI",
      image: procterVisionImage,
      technologies: ["Python", "OpenCV", "MediaPipe", "Gdrive"],
      description:
        "An AI-powered proctoring tool that records video only when multiple people are detected in the frame for over 3 seconds. This ensures intentional monitoring and reduces false alerts, enhancing exam security through smart computer vision.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/ProctorVisionAI",
    },
    {
      name: "Online Exam Proctering System",
      image: examImage,
      technologies: ["Node.js+Express.js", "React.js", "TenserFlow", "Jwt"],
      description:
        "An AI-powered web platform that enables secure online exams without human proctors. It supports real-time face monitoring, automatic cheating detection (like multiple faces, mobile phones, or absence of the user), and auto-submission of exams. Admins can track logs, scores, and manage exams efficiently.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/",
    },
    {
      name: "MystiGlyph",
      image: keyboardImage,
      technologies: ["In - progress"],
      description:
        "MystiGlyph is a custom keyboard prototype designed to type in a symbolic or encrypted language for private messaging. It allows users to communicate using visually encoded symbols, enhancing privacy. Future plans include integrating AI for dynamic encryption and automated decoding.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/MystiGlyph",
    },
    {
      name: "Email-Bot",
      image: emailBotImage,
      technologies: ["Python", "PyPDF2", "Regex", "email.mime", "dotenv"],
      description:
        "A Python-based Email Automation Bot that reads recipient data from PDF files and sends customized emails to each person. Designed for bulk communication, it personalizes messages based on fields like name, email, and company. Ideal for marketing, HR, or academic use.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/Email-Bot",
    },
    {
      name: "Bookstore Management",
      image: bookstoreImage,
      technologies: ["Go", "MySQL", "Gorilla Mux", "GORM"],
      description:
        "A backend service built using Go, Gorilla Mux, and GORM with MySQL integration. It supports full CRUD operations to manage book data via RESTful endpoints. Focused on performance, clean architecture, and efficient database handling.",
      showLiveButton: true,
      liveUrl: null,
      github: "https://github.com/Rakesh-honawad/Book-store",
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
