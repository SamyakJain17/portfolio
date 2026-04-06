export const personalInfo = {
  name: "Samyak Jain",
  title: "Principal Software Engineer",
  subtitle: "Java Full Stack · Cloud-Native · Distributed Systems",
  email: "jainsamyak550@gmail.com",
  phone: "+91 9460762137",
  location: "Jaipur, Rajasthan, India",
  linkedin: "https://www.linkedin.com/in/samyak--jain/",
  github: "https://github.com/SamyakJain17",
  twitter: "https://twitter.com/jainsamyak550",
  resumeUrl: "/resume.pdf",
  bio: "Principal Software Engineer with 5+ years of experience designing and scaling cloud-native, distributed systems. Deep expertise in Java, Spring Boot, microservices, Apache Kafka, Redis, and event-driven architectures across AWS and Azure. Skilled in writing high-concurrency, multithreaded backend services and applying SOLID principles and design patterns to build maintainable, production-grade platforms at scale.",
  shortBio:
    "I architect cloud-native distributed systems that scale. Currently building enterprise platforms with Java, Spring Boot, and AWS — turning complex business requirements into elegant, high-performance solutions.",
};

export const roles = [
  "Principal Software Engineer",
  "Java Full Stack Developer",
  "Cloud-Native Architect",
  "Distributed Systems Engineer",
  "Backend Specialist",
];

export interface Experience {
  id: string;
  company: string;
  location: string;
  roles: {
    title: string;
    period: string;
  }[];
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    id: "infoobjects",
    company: "InfoObjects Inc.",
    location: "Jaipur, Rajasthan",
    roles: [
      { title: "Principal Software Engineer – Java Full Stack", period: "Oct 2025 – Present" },
      { title: "Senior Software Engineer", period: "May 2024 – Sep 2025" },
    ],
    highlights: [
      "Architected and owned a cloud-native recommendation platform serving enterprise-scale workloads, increasing user engagement by 30% through intelligent, context-aware suggestions backed by Elasticsearch and Redis for low-latency data retrieval.",
      "Led system design, data modeling, and performance optimization using Spring Boot, DynamoDB, and Elasticsearch; applied SOLID principles and design patterns (Strategy, Factory, Observer) to keep services modular, testable, and easy to extend.",
      "Migrated container workloads from ECS to AWS EKS (Kubernetes), configuring auto-scaling, health checks, and rolling deployments — reducing deployment time by 40% and improving production resilience.",
      "Implemented a high-volume, event-driven notification system using AWS Lambda, SNS, SQS, and DynamoDB, with EventBridge for event routing and orchestration — handling large-scale asynchronous workloads with dead-letter queue support.",
      "Designed and built multithreaded backend services handling concurrent request processing; used thread pooling, locks, and concurrent data structures to eliminate race conditions and maximize throughput under peak load.",
      "Acted as technical owner across services, conducting architectural reviews, enforcing SOLID best practices, and mentoring engineers across experience levels.",
    ],
  },
  {
    id: "thoughtpearls",
    company: "Thoughtpearls Infotech Private Limited",
    location: "Jaipur, Rajasthan",
    roles: [
      { title: "Senior Software Developer", period: "Jan 2023 – May 2024" },
      { title: "Software Developer – Java", period: "Sep 2020 – Jan 2023" },
    ],
    highlights: [
      "Progressed from Software Developer to Senior Software Developer, taking increasing ownership of backend architecture, platform scalability, and security.",
      "Designed and developed a modular, extensible AI-driven platform enabling dynamic application workflows using Java, Spring Boot, AWS, and Azure; applied design patterns (Builder, Singleton, Abstract Factory) and SOLID principles across core modules.",
      "Architected secure, multi-tenant authentication and authorization using Auth0, improving access control and tenant isolation across organizations.",
      "Automated large-scale cloud infrastructure provisioning using Azure Marketplace offers and ARM templates, reducing environment setup time by 80%.",
      "Designed and implemented backend microservices supporting secure transaction flows, GraphQL APIs, and blockchain-integrated workflows; introduced Redis caching for frequently accessed reference data, significantly reducing database load and improving API response times.",
      "Built multithreaded, concurrent data processing services leveraging ExecutorService and CompletableFuture for non-blocking async operations — improving throughput on data-intensive workflows.",
      "Established robust testing strategies using JUnit, MockMvc, and integration testing, increasing test coverage by 30%.",
      "Led code reviews, refactoring initiatives, and mentored junior developers, improving overall team productivity.",
    ],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  techStack: string[];
  highlights: string[];
  github?: string;
  live?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "edupearl",
    title: "Edupearl – AI-Powered Learning Platform",
    description:
      "An AI-enabled learning platform providing real-time assistance for students, interviews, and assessments.",
    longDescription:
      "Developed an AI-enabled learning platform providing real-time assistance for students, interviews, and assessments. Improved user engagement by 40% through features such as image and PDF-based test generation, multilingual audio support, OCR-based content extraction, and intelligent personalization.",
    techStack: ["Spring Boot", "Azure AI", "Redis", "Apache Kafka", "OCR", "Multilingual Audio"],
    highlights: [
      "Improved user engagement by 40%",
      "Image and PDF-based test generation",
      "Multilingual audio support",
      "OCR-based content extraction",
      "Intelligent personalization engine",
      "Redis caching for session state",
      "Apache Kafka for async event handling",
    ],
    featured: true,
  },
  {
    id: "recommendation-platform",
    title: "Enterprise Recommendation Platform",
    description:
      "Cloud-native recommendation engine serving enterprise-scale workloads with intelligent, context-aware suggestions.",
    longDescription:
      "Architected and owned a cloud-native recommendation platform serving enterprise-scale workloads. Increased user engagement by 30% through intelligent, context-aware suggestions backed by Elasticsearch and Redis for low-latency data retrieval.",
    techStack: ["Java", "Spring Boot", "Elasticsearch", "Redis", "DynamoDB", "AWS EKS"],
    highlights: [
      "30% increase in user engagement",
      "Enterprise-scale workloads",
      "Context-aware suggestions",
      "Low-latency data retrieval with Elasticsearch & Redis",
      "Migrated from ECS to EKS (Kubernetes)",
    ],
    featured: true,
  },
  {
    id: "notification-system",
    title: "Event-Driven Notification System",
    description:
      "High-volume event-driven notification system handling large-scale asynchronous workloads.",
    longDescription:
      "Implemented a high-volume, event-driven notification system using AWS Lambda, SNS, SQS, and DynamoDB, with EventBridge for event routing and orchestration — handling large-scale asynchronous workloads with dead-letter queue support.",
    techStack: ["AWS Lambda", "SNS", "SQS", "DynamoDB", "EventBridge"],
    highlights: [
      "High-volume event processing",
      "EventBridge for routing & orchestration",
      "Dead-letter queue support",
      "Fully serverless architecture",
    ],
    featured: true,
  },
  {
    id: "ai-platform",
    title: "AI-Driven Workflow Platform",
    description:
      "Modular, extensible AI-driven platform enabling dynamic application workflows.",
    longDescription:
      "Designed and developed a modular, extensible AI-driven platform enabling dynamic application workflows using Java, Spring Boot, AWS, and Azure. Applied design patterns (Builder, Singleton, Abstract Factory) and SOLID principles across core modules.",
    techStack: ["Java", "Spring Boot", "AWS", "Azure", "Auth0", "GraphQL"],
    highlights: [
      "Multi-tenant authentication with Auth0",
      "Dynamic application workflows",
      "Azure Marketplace integration",
      "80% reduction in environment setup time",
    ],
    featured: true,
  },
  {
    id: "blockchain-services",
    title: "Blockchain-Integrated Microservices",
    description:
      "Backend microservices supporting secure transaction flows and blockchain-integrated workflows.",
    longDescription:
      "Designed and implemented backend microservices supporting secure transaction flows, GraphQL APIs, and blockchain-integrated workflows. Introduced Redis caching for frequently accessed reference data, significantly reducing database load.",
    techStack: ["Java", "Spring Boot", "GraphQL", "Redis", "Blockchain"],
    highlights: [
      "Secure transaction flows",
      "GraphQL API design",
      "Redis caching layer",
      "Reduced database load significantly",
    ],
    featured: false,
  },
  {
    id: "contact-demo",
    title: "Contact Management API",
    description: "Spring Boot REST API for contact management with full CRUD operations.",
    longDescription:
      "Built a Spring Boot REST API for contact management demonstrating clean architecture, RESTful design principles, and proper error handling.",
    techStack: ["Java", "Spring Boot", "REST API"],
    highlights: ["Clean architecture", "Full CRUD operations", "RESTful design"],
    github: "https://github.com/SamyakJain17/ContactDemoApp",
    featured: false,
  },
];

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Backend & Architecture",
    icon: "server",
    skills: [
      "Java",
      "Spring Boot",
      "Hibernate",
      "Microservices",
      "REST APIs",
      "GraphQL",
      "Multithreading",
      "Concurrency",
    ],
  },
  {
    name: "Messaging & Streaming",
    icon: "radio",
    skills: [
      "Apache Kafka",
      "AWS SQS",
      "AWS SNS",
      "AWS EventBridge",
      "Event-Driven Architecture",
    ],
  },
  {
    name: "Caching & Search",
    icon: "search",
    skills: ["Redis", "Elasticsearch", "Vector Databases"],
  },
  {
    name: "Cloud Platforms",
    icon: "cloud",
    skills: [
      "AWS ECS",
      "AWS EKS",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "S3",
      "IAM",
      "CloudWatch",
      "Cognito",
      "Azure VMs",
      "Azure Blob Storage",
      "Azure Key Vault",
      "Azure Monitor",
      "Azure AI Foundry",
    ],
  },
  {
    name: "Databases",
    icon: "database",
    skills: ["MySQL", "MariaDB", "DynamoDB", "Elasticsearch", "Vector Databases"],
  },
  {
    name: "Design & Principles",
    icon: "puzzle",
    skills: [
      "SOLID Principles",
      "Factory Pattern",
      "Strategy Pattern",
      "Observer Pattern",
      "Builder Pattern",
      "Singleton Pattern",
      "Abstract Factory",
    ],
  },
  {
    name: "Frontend",
    icon: "layout",
    skills: ["React.js", "JavaScript", "HTML", "CSS"],
  },
  {
    name: "DevOps & Quality",
    icon: "terminal",
    skills: [
      "Docker",
      "Kubernetes (EKS)",
      "Bamboo (CI/CD)",
      "SonarCloud",
      "Snyk",
      "Kibana",
      "Git",
      "Maven",
      "Linux",
      "Agile/Scrum",
    ],
  },
  {
    name: "AI & Automation",
    icon: "brain",
    skills: ["LLM Integrations", "Vector-based Similarity Search", "Agentic Workflows"],
  },
];

export const education = {
  degree: "B.Tech in Computer Science",
  university: "Sangam University",
  period: "2018 – 2022",
  cgpa: "7.95",
};

export const achievements = [
  "Recipient of Rising Star Award for exceptional performance and technical excellence.",
  "Recipient of Star of the Quarter Award for consistent delivery of high-impact, production-grade solutions.",
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];
