export const portfolioInfo = {
  name: "Sharanabasava",
  role: "AI/ML & Software Engineer",
  tagline: "I'm a Computer Science student with a keen interest in software development and artificial intelligence. I enjoy exploring new technologies, solving problems, and continuously learning along the way. I'm always open to new challenges, experiences, and opportunities to grow as a developer.",
  location: "Tumkur, India",
  cgpa: "8.27",
  email: "sharanabasava.1si23ci048@gmail.com",
  phone: "+91 9972374753",
  github: "https://github.com/s23-048",
  githubUsername: "s23-048",
  linkedin: "https://linkedin.com/in/sharan-angadi",
  linkedinUsername: "sharan-angadi",
  resumeAvailable: true,
};

export const portfolioTechStack = [
  { purpose: "Frontend", technology: "React", description: "Component-driven reactive user interface", icon: "Code2", badgeColor: "text-cyan-400 bg-cyan-950/40 border-cyan-800/50" },
  { purpose: "Build tool", technology: "Vite", description: "Ultra-fast HMR and optimized bundler", icon: "Zap", badgeColor: "text-amber-400 bg-amber-950/40 border-amber-800/50" },
  { purpose: "Styling", technology: "Tailwind CSS", description: "Utility-first design system with custom dark theme", icon: "Palette", badgeColor: "text-sky-400 bg-sky-950/40 border-sky-800/50" },
  { purpose: "Icons", technology: "Lucide", description: "Clean, consistent icon set with lucide-react", icon: "Shapes", badgeColor: "text-pink-400 bg-pink-950/40 border-pink-800/50" },
  { purpose: "Animations", technology: "Framer Motion", description: "Fluid spring animations and scroll transitions", icon: "Sparkles", badgeColor: "text-purple-400 bg-purple-950/40 border-purple-800/50" },
  { purpose: "Hosting", technology: "Vercel", description: "Edge-network global deployment and CI/CD", icon: "Globe", badgeColor: "text-emerald-400 bg-emerald-950/40 border-emerald-800/50" },
  { purpose: "Source control", technology: "GitHub", description: "Git version control and automated workflow repositories", icon: "GitBranch", badgeColor: "text-zinc-300 bg-zinc-800/60 border-zinc-700" }
];

export const education = {
  institution: "Siddaganga Institute of Technology",
  location: "Tumkur, India",
  degree: "B.E. in Computer Science and Engineering (AI & ML)",
  duration: "2023 – 2027",
  cgpa: "8.27",
  highlights: [
    "Specializing in Artificial Intelligence and Machine Learning architectures",
    "Active participant and winner in competitive programming and collegiate code meets"
  ]
};

export const coreFundamentals = [
  { title: "Data Structures & Algorithms", description: "Optimized time & space complexities, graphs, dynamic programming, and trees", icon: "Binary" },
  { title: "Object-Oriented Programming", description: "Modular design patterns, encapsulation, polymorphism, and clean code", icon: "Layers" },
  { title: "Database Management Systems", description: "Relational modeling, indexing, ACID compliance, and NoSQL document stores", icon: "Database" },
  { title: "Operating Systems", description: "Concurrency, process scheduling, memory virtualization, and IPC", icon: "Cpu" },
  { title: "Machine Learning", description: "Supervised models, Random Forests, feature engineering, and evaluation metrics", icon: "BrainCircuit" },
  { title: "Generative AI", description: "RAG architectures, embeddings, vector databases, and LLM orchestration", icon: "Bot" }
];

export const technicalSkills = {
  languages: [
    { name: "C++", level: "Advanced", desc: "Low latency, competitive programming & runtime engines" },
    { name: "Python", level: "Advanced", desc: "AI/ML, RAG pipelines & scripting" },
    { name: "JavaScript", level: "Proficient", desc: "Modern ES6+, async architectures" },
    { name: "C", level: "Proficient", desc: "Systems programming & memory fundamentals" }
  ],
  backend: [
    { name: "Node.js", desc: "Asynchronous I/O execution" },
    { name: "Express.js", desc: "RESTful microservices & middlewares" },
    { name: "REST APIs", desc: "Schema design & API contracts" },
    { name: "Socket.IO", desc: "Bi-directional real-time events" }
  ],
  aiMl: [
    { name: "RAG Systems", desc: "Context-aware retrieval augmented generation" },
    { name: "ChromaDB", desc: "Vector indexing & nearest neighbor embeddings" },
    { name: "Vector Databases", desc: "Hybrid semantic & dense vector search" },
    { name: "Tree-sitter", desc: "Syntax-aware AST parsing & chunking" },
    { name: "Scikit-Learn", desc: "Random Forest & statistical predictors" },
    { name: "RAGAS Metrics", desc: "Retrieval & answer faithfulness evaluation" }
  ],
  databases: [
    { name: "MongoDB", desc: "NoSQL document storage & aggregation" },
    { name: "Redis", desc: "In-memory caching & producer-consumer queues" },
    { name: "PostgreSQL", desc: "Relational queries & transactional workflows" }
  ],
  tools: [
    { name: "Git", desc: "Branching, rebasing & version management" },
    { name: "GitHub", desc: "Collaborative CI/CD & pull requests" },
    { name: "Docker", desc: "Sandboxed containerized evaluation environments" },
    { name: "AWS EC2 & Nginx", desc: "Reverse proxying & cloud host deployment" }
  ]
};

export const experience = [
  {
    role: "Odoo Developer Intern",
    company: "Honna Education",
    period: "June 2026 – Aug 2026",
    location: "Tumkur / Remote",
    type: "Internship",
    description: "Built and enhanced enterprise workflow modules with Python, PostgreSQL, and Odoo framework.",
    points: [
      "Developed and customized Odoo modules using Python and Odoo ORM for streamlined educational data flow.",
      "Implemented models, XML views, menus, actions, and robust access controls (security ACL rules).",
      "Integrated business workflows with PostgreSQL and Odoo's backend framework to ensure high data integrity."
    ],
    tech: ["Python", "Odoo ORM", "PostgreSQL", "XML", "Access Controls"]
  }
];

export const projects = [
  {
    id: "codequery",
    title: "CodeQuery",
    subtitle: "Repository-Scale Code RAG System",
    category: "AI & Vector Search",
    tech: ["Gemini API", "ChromaDB", "Tree-sitter", "Python", "BM25", "RRF", "RAGAS"],
    featured: true,
    stats: "Sub-second hybrid code retrieval across full repositories",
    description: "A repository-scale Retrieval-Augmented Generation (RAG) system engineered for high-precision semantic code search across large codebases.",
    details: [
      "Built a repository-scale RAG system for semantic code search using Tree-sitter for syntax-aware function and class chunking rather than naive line splitting.",
      "Developed a hybrid retrieval pipeline combining BM25 keyword matching and dense semantic vector search via Reciprocal Rank Fusion (RRF).",
      "Indexed functions, classes, and import graphs for context-aware code retrieval with precise source citations.",
      "Systematically evaluated retrieval quality and answer relevance using industry-standard RAGAS metrics."
    ],
    github: "https://github.com/s23-048",
    badge: "GenAI & RAG"
  },
  {
    id: "codespace",
    title: "CodeSpace",
    subtitle: "Remote Code Execution Engine",
    category: "Distributed Systems & Cloud",
    tech: ["MERN", "C++", "Docker", "Redis", "Socket.IO", "AWS EC2", "Nginx"],
    featured: true,
    stats: "10,000+ Concurrent Requests & Sub-2s Execution",
    description: "An isolated, high-concurrency remote code execution platform with sandboxed Docker micro-containers and real-time execution feedback.",
    details: [
      "Engineered isolated C++ evaluation pipelines achieving reliable sub-2s execution using Docker containers with strict resource caps.",
      "Scaled submission processing to support 10,000+ concurrent requests using a Redis-based Producer–Consumer queue architecture.",
      "Implemented real-time execution streaming and status updates using Socket.IO.",
      "Deployed resilient backend infrastructure on AWS EC2 fronted with Nginx reverse proxy."
    ],
    github: "https://github.com/s23-048",
    badge: "System Architecture"
  },
  {
    id: "skyshield",
    title: "SkyShield",
    subtitle: "Intelligent Aviation Safety Platform",
    category: "Machine Learning & Analytics",
    tech: ["Python", "Scikit-Learn", "Pandas", "TF-IDF", "Random Forest"],
    featured: true,
    stats: "93.3% Accuracy on Aircraft Damage Severity Prediction",
    description: "An AI-powered aviation safety platform providing predictive risk analysis and historic accident matching for wildlife-strike events.",
    details: [
      "Developed an AI-powered aviation safety dashboard for wildlife-strike risk analysis and prevention insights.",
      "Built and tuned a Random Forest model achieving 93.3% accuracy for aircraft damage severity prediction.",
      "Ranked and matched historical NTSB accident reports using TF-IDF vectorization and Cosine Similarity for intelligent retrieval."
    ],
    github: "https://github.com/s23-048",
    badge: "Machine Learning"
  }
];

export const achievements = [
  {
    title: "1st Place Winner — CODE Meet",
    organization: "ISTE SIT (Indian Society for Technical Education)",
    description: "Secured the top position in the competitive programming and algorithmic problem-solving hackathon organized by ISTE SIT.",
    tag: "Champion"
  },
  {
    title: "Finalist — Winter Coding Contest 3.0",
    organization: "BMSIT (BMS Institute of Technology)",
    description: "Selected as a top finalist among hundreds of collegiate engineering participants for rapid algorithmic challenge solving.",
    tag: "Finalist"
  }
];
