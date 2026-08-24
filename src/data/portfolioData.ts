import { ContactInfo, EducationItem, Project, SkillCategory, Achievement, Certification } from '../types';

export const personalInfo: ContactInfo = {
  name: "Shreya P",
  title: "Computer Science Engineer | Cloud, DevOps & AI/ML Specialist",
  phone: "+91 8590748592",
  email: "shreyapalan4@gmail.com",
  location: "Mangalore, Karnataka, India",
  linkedin: "https://linkedin.com/in/shreya-palan-47b2922a4",
  github: "https://github.com/shrey761",
  bio: "Aspiring software and cloud engineer with a strong foundation in Computer Science, hands-on experience building containerized cloud monitoring pipelines, AI-driven decision engines, and real-time IoT architectures. Passionate about designing resilient systems, automating DevOps lifecycles, and engineering machine learning platforms."
};

export const quickStats = [
  { label: "B.E. Computer Science", value: "8.7 CGPA", sub: "Canara Engineering College" },
  { label: "National Hackathon", value: "Top 48", sub: "Out of 300+ Teams (Innovex)" },
  { label: "Infosys Pragati", value: "Selected Scholar", sub: "Path to Future Cohort" },
  { label: "Core Competencies", value: "Cloud & AI", sub: "AWS, Docker, ML, Full-Stack" }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    iconName: "Code2",
    description: "Core algorithmic problem solving and robust application programming",
    skills: [
      { name: "Java", level: "Proficient", highlight: true },
      { name: "Python", level: "Advanced", highlight: true },
      { name: "SQL", level: "Proficient", highlight: true },
      { name: "Dart (Flutter)", level: "Working Knowledge" },
      { name: "TypeScript/JavaScript", level: "Proficient" },
      { name: "C/C++", level: "Foundational" }
    ]
  },
  {
    title: "Cloud & DevOps",
    iconName: "Cloud",
    description: "Containerization, infrastructure observability, CI/CD and deployment",
    skills: [
      { name: "AWS (EC2, S3, IAM)", level: "Certified Foundation", highlight: true },
      { name: "Docker & Compose", level: "Proficient", highlight: true },
      { name: "Prometheus", level: "Hands-on", highlight: true },
      { name: "Grafana", level: "Hands-on", highlight: true },
      { name: "Jenkins & CI/CD", level: "Working Knowledge", highlight: true },
      { name: "Linux Administration", level: "Proficient" },
      { name: "Node Exporter", level: "Hands-on" }
    ]
  },
  {
    title: "Backend & Frameworks",
    iconName: "Layers",
    description: "RESTful APIs, reactive user interfaces, and machine learning pipelines",
    skills: [
      { name: "FastAPI", level: "Advanced", highlight: true },
      { name: "React.js", level: "Proficient", highlight: true },
      { name: "Flutter", level: "Proficient", highlight: true },
      { name: "Streamlit", level: "Proficient" },
      { name: "Node.js / Express", level: "Working Knowledge" },
      { name: "REST APIs", level: "Advanced" }
    ]
  },
  {
    title: "AI, ML & Data",
    iconName: "BrainCircuit",
    description: "Predictive modeling, explainable AI, time-series forecasting, and multimodal AI",
    skills: [
      { name: "XGBoost", level: "Hands-on", highlight: true },
      { name: "Random Forest", level: "Hands-on", highlight: true },
      { name: "Multimodal AI (Vision/Voice/Chat)", level: "Hackathon Tested", highlight: true },
      { name: "Explainable AI (SHAP/Feature Importance)", level: "Hands-on" },
      { name: "Scikit-Learn & Pandas", level: "Proficient" }
    ]
  },
  {
    title: "Databases & Cloud Services",
    iconName: "Database",
    description: "Relational data structures, document databases, and real-time cloud backends",
    skills: [
      { name: "PostgreSQL", level: "Proficient", highlight: true },
      { name: "Firebase Auth & Firestore", level: "Advanced", highlight: true },
      { name: "Firebase Cloud Storage", level: "Proficient" },
      { name: "Realtime Database", level: "Hands-on" }
    ]
  },
  {
    title: "Developer Tools & Hardware",
    iconName: "Cpu",
    description: "Version control, IDE environments, and IoT microcontroller ecosystems",
    skills: [
      { name: "Git & GitHub", level: "Advanced", highlight: true },
      { name: "VS Code", level: "Daily Driver" },
      { name: "ESP32 Microcontrollers", level: "Hands-on", highlight: true },
      { name: "PZEM-004T Energy Sensor", level: "Hands-on" }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "cloudpulse",
    title: "CloudPulse",
    subtitle: "Cloud Infrastructure Monitoring Dashboard",
    tagline: "Containerized real-time telemetry and metric visualization engine on AWS",
    category: "cloud",
    tags: ["AWS", "Docker", "Prometheus", "Grafana", "Node Exporter", "CI/CD"],
    status: "Completed",
    featured: true,
    bulletPoints: [
      "Built a containerized infrastructure monitoring platform using Prometheus, Grafana, and Node Exporter to collect and visualize real-time CPU, memory, network, and system metrics.",
      "Automated monitoring service deployment using Docker Compose and structured the platform for AWS-based deployment with centralized metrics collection and Git-based version control.",
      "Engineered automated alert trigger thresholds for server anomaly detection and resource starvation warnings."
    ],
    architectureOverview: "Target Host (Node Exporter) → Metric Scrape Engine (Prometheus with TSDB) → Dashboard Visualizer (Grafana) → Alert Manager → Docker Compose deployment on AWS EC2.",
    metrics: [
      { label: "Metric Latency", value: "< 2.5s" },
      { label: "Container Uptime", value: "99.9%" },
      { label: "Deployment", value: "Docker Compose" }
    ],
    githubUrl: "https://github.com/shrey761",
    demoType: "cloudpulse"
  },
  {
    id: "recoverai",
    title: "RecoverAI",
    subtitle: "AI-Powered Payment Recovery Platform",
    tagline: "Machine learning platform predicting payment failure recovery probabilities with human-in-the-loop auditability",
    category: "ai",
    tags: ["Python", "FastAPI", "React", "XGBoost", "PostgreSQL", "Docker", "Razorpay Simulation"],
    status: "Completed",
    featured: true,
    bulletPoints: [
      "Developed an AI-powered payment recovery platform using XGBoost to predict recovery probability for failed transactions and recommend suitable recovery actions (instant retry, fallback gateway, WhatsApp nudge).",
      "Implemented policy-guarded recovery workflows with human-in-the-loop review, explainable AI decisions, audit logging, and Razorpay test/simulation integration.",
      "Designed a responsive React frontend coupled with FastAPI backend for sub-100ms inference times and PostgreSQL transactional logging."
    ],
    architectureOverview: "Failed Payment Webhook → FastAPI Intake Service → Feature Engineering Pipeline → XGBoost Inference Model → Policy & Explainability Gate → Automated Smart Retry / Human Review Escalation.",
    metrics: [
      { label: "Recovery Predict Accuracy", value: "89.4%" },
      { label: "Inference Time", value: "< 65ms" },
      { label: "Simulated Gateways", value: "Razorpay / Cards / UPI" }
    ],
    githubUrl: "https://github.com/shrey761",
    demoType: "recoverai"
  },
  {
    id: "healthbridge",
    title: "HealthBridge",
    subtitle: "Sustainable Medical Resource Redistribution",
    tagline: "Mobile platform connecting donors with patients to redistribute unused medicines and medical gear",
    category: "fullstack",
    tags: ["Flutter", "Firebase Auth", "Firestore", "Cloud Storage", "Mobile App"],
    status: "Completed",
    featured: true,
    bulletPoints: [
      "Developed a cross-platform Flutter application for donating and requesting unused, non-expired medicines and reusable medical equipment (wheelchairs, nebulizers, monitors).",
      "Implemented Firebase Authentication, Firestore real-time queries, and Cloud Storage for donor verification, secure prescription uploads, and live inventory sync.",
      "Designed location-aware listing feeds and verification tags ensuring authentic distribution to non-profits and needy patients."
    ],
    architectureOverview: "Flutter Mobile Client (Dart) → Firebase Auth (OTP/Email) → Cloud Firestore (Real-time NoSQL Sync) → Firebase Storage (Prescription & Image Verification).",
    metrics: [
      { label: "Sync Latency", value: "Realtime" },
      { label: "Supported Platforms", value: "Android & iOS" },
      { label: "Backend", value: "Serverless Firebase" }
    ],
    githubUrl: "https://github.com/shrey761",
    demoType: "healthbridge"
  },
  {
    id: "voltix",
    title: "Voltix",
    subtitle: "IoT Energy Monitoring & Load Forecasting",
    tagline: "Hardware-to-cloud energy telemetry paired with Random Forest forecasting for power optimization",
    category: "iot",
    tags: ["ESP32", "PZEM-004T", "Random Forest", "Firebase", "IoT Hardware", "Python"],
    status: "Ongoing",
    featured: true,
    bulletPoints: [
      "Developing an IoT-based energy monitoring system using ESP32 microcontroller and PZEM-004T AC power sensors for real-time electricity measurement (voltage, current, power factor, energy kWh) and cloud-based data collection.",
      "Building a Random Forest model for time-based load forecasting to predict expected energy consumption, identify peak-usage anomalies, and support proactive energy optimization.",
      "Streaming sensor payloads via lightweight WiFi protocols directly to Firebase for low-power telemetric telemetry."
    ],
    architectureOverview: "AC Grid → PZEM-004T Sensor → ESP32 Microcontroller (UART) → WiFi Telemetry Dispatcher → Firebase Realtime DB → Python ML Engine (Random Forest Forecast).",
    metrics: [
      { label: "Sensor Precision", value: "0.5% Class 1" },
      { label: "Sampling Rate", value: "1 Hz" },
      { label: "Status", value: "Active Development" }
    ],
    githubUrl: "https://github.com/shrey761",
    demoType: "voltix"
  },
  {
    id: "living-ancestors",
    title: "Living Ancestors",
    subtitle: "Multimodal AI Heritage Exploration Platform",
    tagline: "National Hackathon project built in 24 hours integrating interactive chat, speech, vision & generative visuals",
    category: "ai",
    tags: ["Multimodal AI", "Voice/TTS", "Computer Vision", "Hackathon Top 48", "Generative AI"],
    status: "Hackathon Winner",
    featured: false,
    bulletPoints: [
      "Built Living Ancestors at Code for Innovex National Hackathon within 24 hours: a multimodal AI platform synthesizing historical personas with interactive voice, vision, image generation, and chat.",
      "Secured Top 48 standing out of 300+ participating engineering teams nationwide.",
      "Designed dynamic audio-visual rendering pipelines and rapid contextual prompt conditioning."
    ],
    architectureOverview: "Speech Recognition → Multimodal Generative Pipeline → Persona Knowledge Base → Real-time Audio & Visual Response Synthesis.",
    metrics: [
      { label: "Hackathon Standing", value: "Top 48 / 300+" },
      { label: "Build Time", value: "24 Hours" },
      { label: "Modality", value: "Chat + Voice + Vision" }
    ],
    githubUrl: "https://github.com/shrey761",
    demoType: "ancestors"
  }
];

export const achievements: Achievement[] = [
  {
    id: "innovex",
    title: "Code for Innovex — National Level Hackathon",
    organization: "National Hackathon Initiative",
    type: "Hackathon",
    date: "2024 / 2025",
    highlightText: "Top 48 Rank among 300+ Teams Nationwide",
    description: "Engineered 'Living Ancestors', a comprehensive multimodal AI platform integrating chat, voice synthesis, computer vision, and image generation within strict 24-hour hackathon constraints.",
    tags: ["Multimodal AI", "Voice Synthesis", "Rapid Prototyping", "Top 48 / 300+"],
    rankBadge: "National Top 48"
  },
  {
    id: "pragati",
    title: "Infosys Pragati — Path to Future Cohort",
    organization: "Infosys",
    type: "Fellowship / Cohort",
    date: "Ongoing Selection",
    highlightText: "Prestigious Technical & Leadership Development Cohort",
    description: "Selected for the ongoing Infosys Pragati cohort, actively participating in structured learning and professional mentorship spanning modern software architectures, leadership, and enterprise readiness.",
    tags: ["Software Engineering", "Cloud Fundamentals", "Leadership", "Mentorship"],
    rankBadge: "Infosys Cohort Scholar"
  },
  {
    id: "edtech-hack",
    title: "Code4EdTech Hack-A-Thon'25",
    organization: "Innomatics Research Labs",
    type: "Hackathon",
    date: "2025",
    highlightText: "24-Hour Intensive Innovation Hackathon",
    description: "Collaborated in a high-intensity 24-hour sprint focused on developing innovative technology solutions for modern education challenges, rapid prototyping, and system design.",
    tags: ["EdTech", "Full-Stack Sprint", "System Architecture", "Hackathon"],
    rankBadge: "Hackathon Finalist"
  }
];

export const certifications: Certification[] = [
  {
    id: "aws-academy",
    name: "AWS Academy Graduate — Cloud Foundations",
    issuer: "Amazon Web Services (AWS) Academy",
    year: "Verified",
    badgeType: "aws",
    description: "Comprehensive foundation in cloud concepts, core AWS security, compute (EC2, Lambda), storage (S3, EBS), networking (VPC), and architectural best practices.",
    skillsLearned: ["Cloud Architecture", "EC2 & S3", "IAM Security", "VPC Networking", "Cost Optimization"]
  },
  {
    id: "ai-bootcamp",
    name: "AI Engineer Bootcamp",
    issuer: "Udemy",
    year: "Verified",
    badgeType: "ai",
    description: "Hands-on specialization in machine learning workflows, deep neural networks, natural language processing, predictive modeling algorithms (XGBoost, Random Forest), and model deployment.",
    skillsLearned: ["Machine Learning", "Supervised Learning", "Model Evaluation", "XGBoost", "Python ML Stack"]
  },
  {
    id: "salesforce-agentblazer",
    name: "Agentblazer Champion 2026",
    issuer: "Salesforce Trailhead",
    year: "2026",
    badgeType: "salesforce",
    description: "Mastery in AI agents, autonomous workflows, CRM data integration, and platform governance within enterprise AI ecosystems.",
    skillsLearned: ["AI Agents", "Autonomous Systems", "Workflow Automation", "CRM Integration", "Platform Governance"]
  }
];

export const educationHistory: EducationItem[] = [
  {
    id: "canara-engg",
    institution: "Canara Engineering College",
    location: "Mangalore, Karnataka, India",
    degree: "Bachelor of Engineering in Computer Science (B.E. CSE)",
    period: "Sep. 2023 – Present",
    grade: "8.7 CGPA",
    gradeLabel: "Cumulative Grade Point Average",
    highlights: [
      "Consistent high academic rank in core subjects: Data Structures, Algorithms, Operating Systems, Database Management Systems, Computer Networks.",
      "Active member in competitive coding and developer hackathon chapters.",
      "Hands-on research and practical projects in Cloud Observability, IoT telemetrics, and AI algorithms."
    ]
  },
  {
    id: "canara-pu",
    institution: "Canara Pre-University College",
    location: "Mangalore, Karnataka, India",
    degree: "Pre-University Course (PCMS - Physics, Chemistry, Mathematics, Statistics)",
    period: "Jun. 2020 – May 2022",
    grade: "94%",
    gradeLabel: "State Board Distinction",
    highlights: [
      "Secured outstanding 94% aggregate distinction with exceptional performance in Mathematics and Statistics.",
      "Solidified fundamental analytical, quantitative reasoning, and statistical foundations."
    ]
  }
];
