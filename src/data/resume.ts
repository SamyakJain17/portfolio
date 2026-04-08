export const personalInfo = {
  name: "Samyak Jain",
  title: "Principal Software Engineer",
  location: "Jaipur, Rajasthan, India",
  email: "jainsamyak550@gmail.com",
  phone: "+91 9460762137",
  linkedin: "https://www.linkedin.com/in/samyak--jain/",
  github: "https://github.com/SamyakJain17",
  resumeUrl: "/resume.pdf",
  heroTag:
    "I build cloud-native systems that stay fast, reliable, and extensible as products scale.",
  heroHeadline: "Engineering distributed platforms with product-level impact.",
  heroSummary:
    "Principal Software Engineer with 5+ years of experience across Java, Spring Boot, AWS, Azure, Kafka, and Redis. I turn architecture-heavy backend problems into resilient platforms, cleaner developer workflows, and measurable business outcomes.",
  shortBio:
    "My work sits at the intersection of architecture, performance, and product impact. I care about systems that scale cleanly, teams that ship confidently, and software that remains easy to evolve long after launch.",
  availability:
    "Open to senior backend, platform, and cloud-native engineering opportunities.",
};

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Expertise", href: "#skills" },
  { name: "Work", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export const proofPoints = [
  { label: "Years building production systems", value: "5+" },
  { label: "Engagement lifted on recommendation engine", value: "30%" },
  { label: "Faster cloud environment setup", value: "80%" },
  { label: "Higher learner engagement on AI platform", value: "40%" },
];

export const profileHighlights = [
  "Own platform-level architecture for cloud-native, event-driven products built on Java and Spring Boot.",
  "Design for concurrency, fault tolerance, and operational clarity across microservices, queues, caches, and search layers.",
  "Balance engineering depth with product outcomes, translating backend complexity into smoother user experiences and stronger team velocity.",
];

export const achievements = [
  "Rising Star Award for exceptional performance and technical excellence.",
  "Star of the Quarter Award for consistent delivery of high-impact production systems.",
];

export const education = {
  degree: "B.Tech in Computer Science",
  university: "Sangam University",
  period: "2018 – 2022",
  cgpa: "7.95",
};

export interface SkillCluster {
  title: string;
  summary: string;
  tools: string[];
}

export const skillClusters: SkillCluster[] = [
  {
    title: "Distributed Backend Engineering",
    summary:
      "Production-grade services designed for performance, maintainability, and clean extensibility.",
    tools: ["Java", "Spring Boot", "Hibernate", "Microservices", "REST APIs", "GraphQL", "Concurrency"],
  },
  {
    title: "Event-Driven Systems",
    summary:
      "Asynchronous architectures that decouple workloads, improve resilience, and support high-throughput flows.",
    tools: ["Apache Kafka", "AWS SQS", "AWS SNS", "EventBridge", "AWS Lambda", "Dead-letter Queues"],
  },
  {
    title: "Cloud & Platform Delivery",
    summary:
      "Infrastructure and deployment systems that keep products scalable, observable, and easier to operate.",
    tools: ["AWS", "Azure", "EKS", "Docker", "DynamoDB", "CloudWatch", "CI/CD"],
  },
  {
    title: "AI-Enabled Product Systems",
    summary:
      "Backend foundations for intelligent features, content extraction, personalization, and vector workflows.",
    tools: ["Azure AI", "Redis", "Elasticsearch", "OCR", "LLM Integrations", "Vector Search"],
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string;
  metrics: string[];
  stack: string[];
  featured?: boolean;
  github?: string;
}

export const projects: Project[] = [
  {
    id: "recommendation-platform",
    title: "Enterprise Recommendation Platform",
    category: "Cloud-native personalization engine",
    summary:
      "A recommendation system built for enterprise-scale workloads where latency, relevance, and maintainability all mattered.",
    problem:
      "The product needed to serve more contextual suggestions without slowing response times or making the architecture harder to evolve.",
    solution:
      "I architected the platform around Spring Boot services with Elasticsearch and Redis for fast retrieval, then led data modeling and service design using SOLID-driven modules that stayed testable as complexity grew.",
    impact:
      "The platform increased user engagement while giving the engineering team a clearer, more extensible foundation for future recommendation logic.",
    metrics: ["30% lift in engagement", "Low-latency retrieval with Redis + Elasticsearch", "Architecture owned end-to-end"],
    stack: ["Java", "Spring Boot", "Elasticsearch", "Redis", "DynamoDB", "AWS"],
    featured: true,
  },
  {
    id: "edupearl",
    title: "Edupearl",
    category: "AI-powered learning platform",
    summary:
      "An AI-enabled learning experience for students, interviews, and assessments with richer content inputs and better personalization.",
    problem:
      "The platform needed to keep learners engaged across different study formats while supporting image, PDF, audio, and multilingual workflows.",
    solution:
      "I built backend capabilities for image and PDF-based test generation, OCR-powered extraction, multilingual audio support, and personalization, supported by Azure AI services, Redis caching, and Kafka-driven async flows.",
    impact:
      "Learners got a more responsive and intelligent experience, and the product team gained room to expand AI features without sacrificing privacy or performance.",
    metrics: ["40% higher user engagement", "OCR + multilingual support", "Kafka-backed async event handling"],
    stack: ["Spring Boot", "Azure AI", "Redis", "Apache Kafka", "OCR"],
    featured: true,
  },
  {
    id: "notification-system",
    title: "Event-Driven Notification System",
    category: "Large-scale async orchestration",
    summary:
      "A high-volume notification pipeline designed to process asynchronous workloads reliably across multiple event sources.",
    problem:
      "Notification delivery had to stay dependable under heavy load while preserving traceability, retries, and operational safety.",
    solution:
      "I implemented a serverless event pipeline using Lambda, SNS, SQS, DynamoDB, and EventBridge, including dead-letter handling and orchestration patterns for safer failure recovery.",
    impact:
      "The system handled large-scale event traffic with stronger reliability and a cleaner operating model for asynchronous communication.",
    metrics: ["High-volume processing", "Dead-letter queue support", "EventBridge-driven routing"],
    stack: ["AWS Lambda", "SNS", "SQS", "DynamoDB", "EventBridge"],
    featured: true,
  },
  {
    id: "workflow-platform",
    title: "AI-Driven Workflow Platform",
    category: "Multi-tenant enterprise platform",
    summary:
      "A modular platform for dynamic enterprise workflows, secure tenant isolation, and faster cloud environment delivery.",
    problem:
      "The platform needed stronger security boundaries, a more extensible architecture, and a faster provisioning process for new tenant environments.",
    solution:
      "I designed modular backend services with Spring Boot, introduced Auth0-based multi-tenant access control, and automated infrastructure provisioning using Azure Marketplace offers and ARM templates.",
    impact:
      "The result was a more scalable platform architecture with tighter tenant isolation and dramatically faster setup for new deployments.",
    metrics: ["80% faster environment setup", "Improved tenant isolation", "Modular SOLID-based architecture"],
    stack: ["Java", "Spring Boot", "AWS", "Azure", "Auth0", "GraphQL"],
    featured: true,
  },
  {
    id: "contact-demo",
    title: "Contact Management API",
    category: "Clean backend API sample",
    summary:
      "A compact Spring Boot REST API showing clean architecture, CRUD design, and structured error handling.",
    problem:
      "I wanted a smaller public code sample that reflects my backend fundamentals without enterprise context getting in the way.",
    solution:
      "Built a focused REST API with clean service boundaries, practical CRUD flows, and consistent backend structure.",
    impact:
      "Useful as a public-facing code sample that complements my enterprise work.",
    metrics: ["Clean architecture", "RESTful CRUD", "Public GitHub sample"],
    stack: ["Java", "Spring Boot", "REST API"],
    github: "https://github.com/SamyakJain17/ContactDemoApp",
  },
];

export interface ExperienceEntry {
  id: string;
  company: string;
  location: string;
  timeframe: string;
  roles: string[];
  summary: string;
  highlights: string[];
}

export const experiences: ExperienceEntry[] = [
  {
    id: "infoobjects",
    company: "InfoObjects Inc.",
    location: "Jaipur, Rajasthan",
    timeframe: "May 2024 – Present",
    roles: ["Principal Software Engineer – Java Full Stack", "Senior Software Engineer"],
    summary:
      "Leading architecture-heavy backend initiatives for enterprise workloads, with ownership across recommendations, notifications, cloud migration, and engineering quality.",
    highlights: [
      "Owned a recommendation platform that lifted user engagement by 30% using Spring Boot, Elasticsearch, Redis, and DynamoDB.",
      "Migrated workloads from ECS to EKS, reducing deployment time by 40% and improving release resilience.",
      "Built multithreaded backend services and event-driven notification flows that stayed stable under high concurrency.",
      "Acted as a technical owner across services, driving architectural reviews and mentoring engineers.",
    ],
  },
  {
    id: "thoughtpearls",
    company: "Thoughtpearls Infotech Private Limited",
    location: "Jaipur, Rajasthan",
    timeframe: "Sep 2020 – May 2024",
    roles: ["Senior Software Developer", "Software Developer – Java"],
    summary:
      "Grew from developer to senior engineer while shaping secure backend architecture, AI-enabled workflows, and cloud automation across AWS and Azure.",
    highlights: [
      "Designed a modular AI-driven workflow platform with SOLID-aligned backend architecture.",
      "Introduced secure multi-tenant authentication and authorization with Auth0.",
      "Automated infrastructure provisioning through Azure Marketplace offers and ARM templates, cutting setup time by 80%.",
      "Improved throughput on data-heavy services with CompletableFuture, ExecutorService, and stronger testing practices.",
    ],
  },
];
