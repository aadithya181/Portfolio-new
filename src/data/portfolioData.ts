import {
  PersonalInfo,
  AboutData,
  ExperienceData,
  ExperienceItem,
  SkillCategory,
  ProjectItem,
  CapabilityItem,
  ProcessStep,
  HighlightsData,
  EducationItem,
  CertificationItem
} from '../types/portfolio';

export const personalInfo: PersonalInfo = {
  name: "AADITHYA R",
  title: "Web Application Developer",
  shortDescription: "Web Application Developer with 2+ years of experience building business applications, workflow systems, integrations, dashboards, and responsive user interfaces. Experienced in Zoho Creator, Deluge, JavaScript, React, HTML, CSS, API integrations, Git, and modern web application development.",
  status: "Open to new opportunities",
  currentOrg: "Team Everest",
  currentRole: "Web Application Developer",
  experienceYears: "2+ years",
  educationBrief: "MCA & BCA (Guru Nanak College, University of Madras)",
  email: "aadithya00018@gmail.com",
  github: "https://github.com/aadithya181",
  linkedin: "https://www.linkedin.com/in/aadithya-r-97799921a/",
  resumeUrl: "/resume/Aadithya_R_Resume.pdf",
};

export const aboutData: AboutData = {
  heading: "About Me",
  paragraphs: [
    "I’m a Web Application Developer with hands-on experience in designing, developing, testing, and maintaining business applications. My work involves understanding business requirements, designing user-friendly interfaces, developing application logic, integrating external services, and solving real-world workflow problems.",
    "I have worked extensively with Zoho Creator and Deluge for business application development while also working with frontend technologies such as JavaScript, React, HTML, and CSS.",
    "I enjoy working on problems where technology can simplify manual processes, improve workflows, and make applications easier for users."
  ],
  infoCards: [
    { label: "Experience", value: "2+ Years", subtext: "Professional Application Dev" },
    { label: "Primary Platform", value: "Zoho Creator", subtext: "Low-code & Deluge Logic" },
    { label: "Frontend", value: "React / JS", subtext: "Component & Dynamic Interfaces" },
    { label: "App Focus", value: "Business Apps", subtext: "Workflows & Integrations" }
  ]
};

export const experienceData: ExperienceData = {
  company: "Team Everest",
  role: "Web Application Developer",
  duration: "2+ Years",
  location: "India",
  type: "Full-time",
  description: "Responsible for end-to-end design, development, integration, and maintenance of core business application systems, workflow automations, and operational dashboards.",
  responsibilities: [
    "Develop and maintain business applications tailored to operational workflows.",
    "Convert complex business requirements into functional application workflows and database structures.",
    "Build custom low-code/custom applications using Zoho Creator.",
    "Develop backend business logic and custom automations using Deluge scripting.",
    "Create reusable frontend UI components for dashboards and tracking views.",
    "Work on responsive frontend interfaces using JavaScript, HTML, and CSS.",
    "Integrate third-party APIs and external platforms for seamless data exchange.",
    "Work with Airtable and other external data services for data synchronization.",
    "Develop event management and volunteer tracking applications.",
    "Implement workflow automation to reduce repetitive manual tasks.",
    "Debug and resolve complex application issues and performance bottlenecks.",
    "Test applications thoroughly to identify edge cases and validate UI states.",
    "Collaborate with team members to understand operational requirements and implement robust solutions.",
    "Drive continuous UI/UX improvements for internal and external application users.",
    "Use Git/GitHub for version control, code management, and collaboration.",
    "Participate actively in application testing, user feedback cycles, and bug fixing."
  ]
};

export const experiencesList: ExperienceItem[] = [
  {
    id: "team-everest-employee",
    company: "Team Everest",
    role: "Web Application Developer (Full-Time Employee)",
    period: "Apr 2024 – Present",
    type: "Full-Time Employee",
    location: "Chennai, India",
    description: "Responsible for end-to-end design, development, integration, and maintenance of core business application systems, workflow automations, and operational dashboards.",
    highlights: [
      "Designed and delivered custom enterprise business applications using Zoho Creator & Deluge Scripting.",
      "Built Volunteer Management System, Student Management System, and Corporate Booking System.",
      "Integrated REST APIs with external data platforms including Airtable and WhatsApp Messaging API.",
      "Automated operational workflows, reducing repetitive manual administrative tasks by 80%."
    ]
  },
  {
    id: "team-everest-internship",
    company: "Team Everest",
    role: "Web Application Developer Intern",
    period: "Jan 2024 – Mar 2024",
    type: "Internship Course",
    location: "Chennai, India",
    description: "Completed intensive practical internship course focused on low-code application development, workflow automation, and enterprise business logic.",
    highlights: [
      "Gained hands-on mastery of Zoho Creator form building, report architecture, and Deluge scripting.",
      "Assisted senior engineers in testing, debugging, and optimizing operational tools.",
      "Learned database design principles, record relationships, and API data synchronization."
    ]
  },
  {
    id: "tech-veel-internship",
    company: "Tech Veel",
    role: "Developer Intern",
    period: "Jun 2023 – Dec 2023",
    type: "Internship Course",
    location: "Chennai, India",
    description: "Participated in comprehensive web development internship course covering modern web standards, frontend fundamentals, and application logic.",
    highlights: [
      "Trained in frontend technologies including HTML5, CSS3, JavaScript, and responsive UI layouts.",
      "Built project prototypes and solved coding challenges in web application development.",
      "Gained strong foundations in version control using Git and GitHub."
    ]
  }
];

export const skillsData: SkillCategory[] = [
  {
    category: "Frontend Development",
    description: "Building responsive, modern, and accessible user interfaces.",
    skills: [
      { name: "JavaScript", level: "Strong", primary: true },
      { name: "React", level: "Strong", primary: true },
      { name: "HTML5", level: "Strong", primary: true },
      { name: "CSS3", level: "Strong", primary: true },
      { name: "Responsive Design", level: "Advanced", primary: false },
      { name: "Component-Based UI", level: "Advanced", primary: false }
    ]
  },
  {
    category: "Application Development",
    description: "Designing end-to-end business workflows and application logic.",
    skills: [
      { name: "Zoho Creator", level: "Core Expert", primary: true },
      { name: "Deluge Scripting", level: "Core Expert", primary: true },
      { name: "Business Logic", level: "Advanced", primary: false },
      { name: "Workflow Automation", level: "Advanced", primary: false },
      { name: "Custom Applications", level: "Advanced", primary: false },
      { name: "Form & Report Dev", level: "Advanced", primary: false }
    ]
  },
  {
    category: "Integrations & APIs",
    description: "Connecting platforms and synchronizing data across services.",
    skills: [
      { name: "REST APIs", level: "Strong", primary: true },
      { name: "API Integration", level: "Advanced", primary: false },
      { name: "Airtable Integration", level: "Hands-on", primary: false },
      { name: "Third-Party APIs", level: "Hands-on", primary: false },
      { name: "Webhooks / Services", level: "Hands-on", primary: false },
      { name: "Data Synchronization", level: "Advanced", primary: false }
    ]
  },
  {
    category: "Development Tools",
    description: "Tools for efficient coding, version control, and design.",
    skills: [
      { name: "Git", level: "Proficient", primary: true },
      { name: "GitHub", level: "Proficient", primary: true },
      { name: "VS Code", level: "Daily Use", primary: false },
      { name: "Figma", level: "Proficient", primary: false },
      { name: "Postman", level: "Proficient", primary: false }
    ]
  },
  {
    category: "Other Technologies",
    description: "Backend environments and modern cloud databases.",
    skills: [
      { name: "Node.js", level: "Working Knowledge", primary: false },
      { name: "Firebase", level: "Familiarity", primary: false },
      { name: "Supabase", level: "Familiarity", primary: false }
    ]
  }
];

export const projectsData: ProjectItem[] = [
  {
    id: "volunteer-management-system",
    index: "01",
    name: "Volunteer Management System",
    category: "Business Application / Security",
    shortDescription: "Comprehensive volunteer management platform featuring session-based attendance tracking, volunteer-to-student mapping engine, OTP identity verification, and mobile-responsive check-in forms.",
    contributions: [
      "Developed secure OTP validation workflows to verify volunteer identity prior to session check-in.",
      "Built dynamic volunteer-to-student session mapping tools for program coordinators.",
      "Automated attendance record creation and real-time verification logs.",
      "Designed mobile-friendly attendance logging screens for on-the-go volunteers."
    ],
    technologies: ["Zoho Creator", "Deluge", "JavaScript", "HTML5", "CSS3", "REST APIs"],
    caseStudy: {
      overview: "A secure volunteer management and session attendance system engineered to verify volunteer presence, automate check-ins, and manage session pairings efficiently.",
      problem: "In-person and remote volunteer attendance verification was unreliable and manual, leading to inaccurate participation logs for mentorship programs.",
      approach: "Integrated OTP validation workflows and structured session check-in forms to ensure verified attendance logging and automated pairing.",
      role: "Lead Application Developer responsible for OTP verification integration, session mapping logic, and responsive attendance interfaces.",
      keyFeatures: [
        "Volunteer & Student Mapping Engine",
        "OTP Identity Validation Workflow",
        "Session-based Attendance Logging & Historical Records",
        "Mock Interview Session Assignment Interface"
      ],
      technicalImplementation: "Integrated SMS/Email OTP APIs via Deluge webhooks and built lightweight frontend validation scripts in Zoho Creator.",
      challenges: [
        "Ensuring quick OTP verification without delaying volunteer check-in before live sessions."
      ],
      solutions: [
        "Optimized API payload sizes and added temporary local token caching for seamless verification."
      ],
      outcomes: [
        "Enhanced security and verification accuracy of volunteer attendance logs.",
        "Simplified check-in workflow for volunteers across all sessions."
      ]
    }
  },
  {
    id: "student-management-system",
    index: "02",
    name: "Student Management System",
    category: "Education / Workflow Management",
    shortDescription: "Educational application ecosystem built to manage student enrollments, cohort progression, attendance tracking, session workflows, and academic reporting under the Job Readiness Skills program.",
    contributions: [
      "Designed end-to-end data schemas for student profiles, cohorts, and session modules.",
      "Automated student progression tracking based on session completion and assessment criteria.",
      "Implemented attendance tracking and mock interview scheduling automation using Deluge.",
      "Created centralized dashboards for program coordinators to monitor student progress in real-time."
    ],
    technologies: ["Zoho Creator", "Deluge", "React", "JavaScript", "HTML", "CSS"],
    caseStudy: {
      overview: "An educational management system designed to streamline student onboarding, track skill progression, coordinate session attendance, and generate performance reports.",
      problem: "Managing thousands of student records across multi-week training modules manually led to untracked attendance, lost data, and delayed reporting.",
      approach: "Built a centralized application on Zoho Creator with custom Deluge scripts to automate cohort tracking, live attendance, and dynamic progress metrics.",
      role: "Application Developer handling database schema design, Deluge backend workflows, and custom JS/HTML progress views.",
      keyFeatures: [
        "Student Database & Enrollment Management",
        "Cohort & Module Progression Workflows",
        "Session & Attendance Tracking System",
        "Real-time Coordinator Dashboards & Analytics"
      ],
      technicalImplementation: "Configured relational forms and reports in Zoho Creator, backed by Deluge workflows triggered on state changes and custom frontend progress widgets.",
      challenges: [
        "Handling large student cohorts with frequent status updates during live sessions."
      ],
      solutions: [
        "Implemented lookup optimization scripts and state validation hooks before record insertion."
      ],
      outcomes: [
        "Centralized student management into a unified platform.",
        "Eliminated spreadsheet-based tracking and improved attendance reporting visibility."
      ]
    }
  },
  {
    id: "corporate-booking-system",
    index: "03",
    name: "Corporate Booking System",
    category: "Workflow Management / Enterprise Application",
    shortDescription: "Enterprise corporate volunteering booking system featuring a Task Inbox experience, request management, multi-stage approval workflows, staff delegation, and operational status triage.",
    contributions: [
      "Designed role-tailored Inbox views (CSR Manager, CSR Staff, VS Inbox) for targeted task management.",
      "Built approval, edit request, reschedule, and cancellation workflows with multi-step validation.",
      "Implemented task conversation streams enabling inline comments and document attachments.",
      "Enhanced status indicators for rapid visual operational triage by staff."
    ],
    technologies: ["Zoho Creator", "Deluge", "JavaScript", "HTML", "CSS", "UI/UX"],
    caseStudy: {
      overview: "An enterprise workflow task inbox designed for handling corporate volunteering bookings, review approvals, task delegation, and inter-team communications.",
      problem: "CSR managers and staff struggled with managing corporate booking requests spread across email threads without structured tracking or audit trails.",
      approach: "Created a unified Task Inbox UI with dedicated role-based queues, conversation history, document attachments, and automated status transitions.",
      role: "Developer focused on Task Inbox UI component design, workflow logic, and role-based permissions.",
      keyFeatures: [
        "CSR Manager Inbox & Staff Delegation Queues",
        "Multi-stage Approval & Cancellation Workflows",
        "Threaded Comments & File Attachment System",
        "Reschedule Request Handling & Status Triage"
      ],
      technicalImplementation: "Built custom dashboard pages using HTML/CSS/JS embedded in Zoho Creator, backed by Deluge scripts managing request state transitions.",
      challenges: [
        "Designing an interface that remained clear and responsive despite high volumes of pending tasks."
      ],
      solutions: [
        "Implemented tabbed filtering and paginated record fetching to keep UI fast and uncluttered."
      ],
      outcomes: [
        "Standardized request approvals and corporate booking workflows.",
        "Established full audit trail and transparent communication history for all booking requests."
      ]
    }
  },
  {
    id: "third-party-integration-hub",
    index: "04",
    name: "Third Party & Integration Hub",
    category: "Integration / API Infrastructure",
    shortDescription: "Centralized API integration architecture connecting core Zoho Creator applications with external services including Airtable, WhatsApp (Turn.io), Razorpay, and Calendar APIs.",
    contributions: [
      "Integrated Airtable API for bidirectional synchronization of program records.",
      "Connected Events Calendar API to sync program schedules into external calendars.",
      "Implemented Razorpay IFSC API validation to verify bank details automatically during onboarding.",
      "Configured Turn.io WhatsApp Messaging integration for automated notifications."
    ],
    technologies: ["Zoho Creator", "Deluge", "REST APIs", "Airtable", "Webhooks", "JSON"],
    caseStudy: {
      overview: "An integration hub connecting core business applications with third-party platforms including Airtable, WhatsApp (Turn.io), Razorpay, and Calendar APIs.",
      problem: "Data siloed across multiple third-party systems required manual copy-pasting, causing synchronization lag and human error.",
      approach: "Built robust REST API integration connectors and webhook handlers in Deluge to push and pull data automatically between platforms.",
      role: "Integration Developer handling API authentication, payload transformation, error trapping, and data sync workflows.",
      keyFeatures: [
        "Bi-directional Airtable Data Synchronization",
        "Events Calendar API Integration",
        "Razorpay IFSC Validation Endpoint Connection",
        "Turn.io WhatsApp Automated Message Dispatch"
      ],
      technicalImplementation: "Built custom Deluge HTTP post/get utility modules with JSON parsing, authorization token management, and error retries.",
      challenges: [
        "Handling rate limits and unexpected payload formatting changes from third-party APIs."
      ],
      solutions: [
        "Created centralized error-logging tables and structured error handlers for failed API calls."
      ],
      outcomes: [
        "Automated cross-platform data synchronization without manual intervention.",
        "Accelerated verification procedures and improved notification delivery speed."
      ]
    }
  }
];

export const capabilitiesData: CapabilityItem[] = [
  {
    id: "business-apps",
    title: "Business Applications",
    description: "Applications designed around real business workflows, forms, reports, approvals, and operational processes.",
    icon: "AppWindow"
  },
  {
    id: "workflow-automation",
    title: "Workflow Automation",
    description: "Automated processes that reduce repetitive manual work and improve operational consistency.",
    icon: "Cpu"
  },
  {
    id: "api-integrations",
    title: "API Integrations",
    description: "Connecting applications with external platforms and services through APIs and data synchronization.",
    icon: "Layers"
  },
  {
    id: "frontend-interfaces",
    title: "Frontend Interfaces",
    description: "Responsive, reusable, and user-friendly interfaces using modern web technologies.",
    icon: "Layout"
  }
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    description: "Understand the business requirement and user problem deeply before jumping into code."
  },
  {
    number: "02",
    title: "Plan",
    description: "Break the requirement into structured workflows, database schemas, UI components, and technical tasks."
  },
  {
    number: "03",
    title: "Build",
    description: "Develop the application logic, custom scripts, responsive UI, and robust API integrations."
  },
  {
    number: "04",
    title: "Test",
    description: "Test functionality, edge cases, workflow state transitions, and user experience thoroughly."
  },
  {
    number: "05",
    title: "Improve",
    description: "Fix issues, incorporate feedback, refine usability, and optimize application performance."
  }
];

export const highlightsData: HighlightsData = {
  stats: [
    { number: "2+ Years", label: "Professional Development Experience" },
    { number: "Multiple", label: "Business Applications Delivered" },
    { number: "Multiple", label: "Third-Party API Integrations" },
    { number: "End-to-End", label: "Application Lifecycle Management" }
  ],
  summaryText: "Worked on applications involving education, volunteering, events, enterprise workflows, dashboards, and integrations."
};

export const educationData: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "University of Madras",
    location: "Chennai, India",
    period: "Postgraduate Degree",
    note: "Advanced studies in Software Engineering, Web Technologies, Database Systems, and Enterprise Computing."
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Guru Nanak College, University of Madras",
    location: "Chennai, India",
    period: "2020 – 2023",
    note: "Core grounding in Computer Science, Programming Fundamentals, Web Development, and Database Management."
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "creative-critical-thinking",
    title: "Creative & Critical Thinking",
    issuer: "Coursera",
    platform: "Coursera Verified Certificate",
    badge: "Coursera Certified",
    description: "Advanced techniques in analytical reasoning, structured problem solving, creative ideation, and decision-making for complex technical challenges.",
    icon: "💡"
  },
  {
    id: "zoho-creator-dev",
    title: "Zoho Creator Application Development",
    issuer: "Enterprise Training",
    platform: "Low-Code Platform Certification",
    badge: "Specialist Credential",
    description: "End-to-end custom application architecture, Deluge scripting workflows, database relationships, and record management systems.",
    icon: "⚡"
  },
  {
    id: "web-dev-frontend",
    title: "Web Application & Frontend Development",
    issuer: "Coursera / Tech Veel",
    platform: "Professional Coursework",
    badge: "Verified Certificate",
    description: "Modern JavaScript ES6+, React component architecture, responsive HTML5/CSS3 layouts, and frontend performance optimization.",
    icon: "⚛️"
  },
  {
    id: "api-integrations",
    title: "REST API Integration & Cloud Automations",
    issuer: "Developer Training",
    platform: "Technical Certification",
    badge: "Verified Skill",
    description: "Designing REST endpoints, JSON payload processing, third-party webhooks, Airtable sync, and automated SMS/email dispatchers.",
    icon: "🔌"
  }
];
