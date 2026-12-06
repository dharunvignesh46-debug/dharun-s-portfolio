export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  technologies: string[];
  features: string[];
  status: "Completed Learning Project" | "Learning & Experimentation" | "In Progress / Concept";
  category: "AI & ML" | "Web & AI" | "Data Science";
  image: string;
  imageAlt: string;
  githubUrl: string | null;
  liveDemoNote: string;
  architectureHighlights: string[];
}

export interface SkillItem {
  name: string;
  status: "current" | "learning";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "Code2" | "BrainCircuit" | "Sparkles" | "Globe" | "Cpu" | "Wrench";
  skills: SkillItem[];
}

export interface LearningTrack {
  id: string;
  title: string;
  subtitle: string;
  accentColor: string;
  summary: string;
  milestones: {
    topic: string;
    detail: string;
    phase: "Core Foundation" | "Active Practice" | "Exploring Next";
  }[];
}

export interface SpaceAgency {
  name: string;
  fullName: string;
  region: string;
  focus: string;
  url: string;
}

export const PROFILE = {
  fullName: "Dharun Vignesh P S",
  shortName: "Dharun Vignesh",
  greeting: "HELLO, WORLD! I'M",
  title:
    "Dharun Vignesh P S | CSE (AI & ML) Student, Aspiring ML Engineer & Space Tech Enthusiast",
  headlineRole:
    "Computer Science & Engineering (AI & ML) Student | Aspiring Machine Learning Engineer | Software Developer | AI Enthusiast | Space Technology Explorer",
  typingRoles: [
    "Computer Science Engineering Student",
    "Aspiring Machine Learning Engineer",
    "Software Developer",
    "AI & LLM Enthusiast",
    "Space Technology Enthusiast",
  ],
  heroDescription:
    "I'm a Computer Science and Engineering (AI & ML) student passionate about Artificial Intelligence, Machine Learning, Software Engineering, and Space Technology. I enjoy building practical projects, solving problems, exploring emerging technologies, and developing intelligent solutions for real-world challenges. My ambition is to combine AI and engineering to contribute to the future of technology and space exploration.",
  education: {
    college: "Dr. Mahalingam College of Engineering and Technology",
    degree: "B.E. Computer Science and Engineering (AI & ML)",
    fullDegree:
      "Bachelor of Engineering — Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
    currentYear: "Second Year",
    expectedGraduation: "2029",
  },
  identities: [
    "Aspiring Machine Learning Engineer",
    "Aspiring Software Engineer",
    "AI & LLM Enthusiast",
    "Python Developer",
    "Java DSA Learner",
    "AI Project Builder",
    "Space Technology Enthusiast",
    "Future Aerospace / Space Technology Engineer",
  ],
  careerGoals: [
    "Become a professional Machine Learning Engineer.",
    "Become a skilled Software Engineer.",
    "Develop expertise in Artificial Intelligence and LLM Engineering.",
    "Prepare for GATE 2028.",
    "Build real-world AI applications.",
    "Enter the Aerospace and Space Technology industry.",
    "Explore opportunities at major global space organizations.",
  ],
  contacts: {
    email: "dharunvignesh46@gmail.com",
    github: "https://github.com/dharunvignesh46-debug",
    linkedin: "https://www.linkedin.com/in/dharunvignesh-p-s-993b53384/",
    resumePath: "/resume.pdf",
  },
} as const;

export const ABOUT_CONTENT = {
  heading: "An Engineer in Progress. A Mind Full of Possibilities.",
  paragraphs: [
    "I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Dr. Mahalingam College of Engineering and Technology.",
    "I am passionate about programming, Artificial Intelligence, Machine Learning, Data Structures and Algorithms, and Software Development.",
    "I enjoy learning technologies from their fundamentals and applying them through practical projects.",
    "My current technical learning journey includes Python for Machine Learning, Java for Data Structures and Algorithms, and modern AI development technologies.",
    "Beyond computer science, I have a strong interest in Space Technology and Aerospace Engineering.",
    "My long-term ambition is to combine Computer Science, Artificial Intelligence, and Aerospace Engineering to contribute to future technologies and space exploration.",
  ],
  dimensions: [
    {
      index: "01",
      title: "Current Technical Foundation",
      description:
        "Hands-on Python, Machine Learning pipelines, FastAPI & Flask web backends, core CS fundamentals, and practical predictive modeling projects.",
    },
    {
      index: "02",
      title: "AI & Software Engineering Journey",
      description:
        "Structured mastery of Java Data Structures & Algorithms, GATE 2028 core CS subjects, TypeScript/React, and modern LLM & AI Agent architectures.",
    },
    {
      index: "03",
      title: "Aerospace & Space Tech Ambition",
      description:
        "Long-term vision to bridge autonomous AI systems and software engineering with orbital mechanics, space robotics, and space exploration.",
    },
  ],
} as const;

export const ACADEMIC_TIMELINE = [
  {
    period: "Year 1 • Foundations",
    status: "Completed",
    title: "Engineering & Programming Fundamentals",
    highlights: [
      "Built core foundations in C/Python programming, problem solving, and Engineering Mathematics.",
      "Started exploring Git, GitHub, PowerShell, and structured software development habits.",
    ],
  },
  {
    period: "Year 2 • Current Stage",
    status: "In Progress",
    title: "Core CS, Machine Learning & Java DSA",
    highlights: [
      "Studying core CSE (AI & ML) coursework at Dr. Mahalingam College of Engineering and Technology.",
      "Building practical ML & web projects with Scikit-learn, Pandas, NumPy, Flask, and FastAPI.",
      "Practicing Data Structures and Algorithms in Java while beginning GATE 2028 subject preparation.",
    ],
  },
  {
    period: "Year 3 • Upcoming Focus",
    status: "Planned",
    title: "AI Systems, LLM Engineering & GATE Depth",
    highlights: [
      "Deepening expertise in Deep Learning, NLP, Transformers, RAG, and AI Agent workflows.",
      "Strengthening Operating Systems, DBMS, Computer Networks, Theory of Computation, and Compiler Design.",
    ],
  },
  {
    period: "Year 4 • Graduation 2029",
    status: "Target Milestone",
    title: "GATE 2028 & B.E. Graduation 2029",
    highlights: [
      "Appearing for GATE 2028 (preparation target across all core Computer Science subjects).",
      "Expected B.E. CSE (AI & ML) graduation in 2029, with a focus on ML, software, and space technology roles.",
    ],
  },
] as const;

export const GATE_2028_SUBJECTS = [
  "Engineering Mathematics",
  "Discrete Mathematics",
  "Digital Logic",
  "Computer Organization and Architecture",
  "Programming and Data Structures",
  "Algorithms",
  "Theory of Computation",
  "Compiler Design",
  "Operating Systems",
  "DBMS",
  "Computer Networks",
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages for software engineering, DSA, and ML",
    iconName: "Code2",
    skills: [
      { name: "Python", status: "current" },
      { name: "Java", status: "current" },
      { name: "JavaScript", status: "current" },
      { name: "TypeScript", status: "learning" },
    ],
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    subtitle: "Data analysis, supervised modeling, and evaluation workflows",
    iconName: "BrainCircuit",
    skills: [
      { name: "NumPy", status: "current" },
      { name: "Pandas", status: "current" },
      { name: "Scikit-learn", status: "current" },
      { name: "Data Preprocessing", status: "current" },
      { name: "Random Forest", status: "current" },
      { name: "Regression", status: "current" },
      { name: "Classification", status: "current" },
      { name: "Model Evaluation", status: "current" },
    ],
  },
  {
    id: "ai-llm",
    title: "AI & LLM",
    subtitle: "Intelligent systems, language models, and automation concepts",
    iconName: "Sparkles",
    skills: [
      { name: "Artificial Intelligence", status: "current" },
      { name: "Machine Learning", status: "current" },
      { name: "NLP", status: "learning" },
      { name: "Generative AI", status: "learning" },
      { name: "LLMs", status: "learning" },
      { name: "AI Agents", status: "learning" },
      { name: "Prompt Engineering", status: "current" },
      { name: "AI Automation", status: "learning" },
    ],
  },
  {
    id: "web-dev",
    title: "Web Development",
    subtitle: "APIs, server backends, and modern frontend interfaces",
    iconName: "Globe",
    skills: [
      { name: "HTML", status: "current" },
      { name: "CSS", status: "current" },
      { name: "JavaScript", status: "current" },
      { name: "Flask", status: "current" },
      { name: "FastAPI", status: "current" },
      { name: "REST APIs", status: "current" },
      { name: "React", status: "learning" },
    ],
  },
  {
    id: "computer-science",
    title: "Computer Science",
    subtitle: "Foundational engineering principles and GATE core subjects",
    iconName: "Cpu",
    skills: [
      { name: "DSA", status: "current" },
      { name: "OOP", status: "current" },
      { name: "DBMS", status: "current" },
      { name: "Operating Systems", status: "learning" },
      { name: "Computer Networks", status: "learning" },
      { name: "Software Engineering", status: "current" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Daily development, experimentation, and hardware prototyping tools",
    iconName: "Wrench",
    skills: [
      { name: "Git", status: "current" },
      { name: "GitHub", status: "current" },
      { name: "VS Code", status: "current" },
      { name: "Jupyter Notebook", status: "current" },
      { name: "PowerShell", status: "current" },
      { name: "Postman", status: "current" },
      { name: "Arduino IDE", status: "current" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "astra-shield-ai",
    title: "ASTRA-SHIELD AI",
    tagline: "Space situational awareness and satellite intelligence platform",
    overview:
      "An in-progress project exploring a real satellite-tracking foundation using public orbital data, SGP4 propagation, and Skyfield. The first milestone focuses on tracking the International Space Station before expanding toward broader space-situational-awareness features.",
    technologies: ["Python", "CelesTrak", "SGP4", "Skyfield", "Orbital Mechanics"],
    features: [
      "Retrieve public ISS orbital elements from CelesTrak",
      "Propagate satellite position from Two-Line Element data using SGP4",
      "Build a reusable Python tracking workflow as the foundation for later visualization",
    ],
    status: "In Progress / Concept",
    category: "AI & ML",
    image: "",
    imageAlt: "ASTRA-SHIELD AI satellite tracking project preview",
    githubUrl: null,
    liveDemoNote:
      "Phase 1 is under development. A public repository and live demo will be added after the tracker is implemented and tested.",
    architectureHighlights: [
      "CelesTrak as the public source for orbital element data",
      "SGP4 propagation for satellite position calculations",
      "Skyfield for time-aware astronomy and satellite calculations",
      "Future milestones may add anomaly screening and 3D visualization",
    ],
  },
  {
    id: "ai-skill-gap-predictor",
    title: "AI Skill Gap Predictor",
    tagline: "Intelligent career-readiness & skill-matching backend",
    overview:
      "A Python and FastAPI machine learning application designed to compare a learner's existing technical profile against target role requirements and highlight actionable skill gaps.",
    technologies: ["Python", "FastAPI", "Machine Learning", "REST APIs"],
    features: [
      "Structured skill comparison against target technical role profiles",
      "FastAPI backend endpoints for fast prediction and JSON responses",
      "Machine learning classification & scoring pipeline for gap prioritization",
    ],
    status: "Completed Learning Project",
    category: "Web & AI",
    image: "/images/projects/ai-skill-gap.jpg",
    imageAlt: "AI Skill Gap Predictor neural skill graph and radar visualization",
    githubUrl: null,
    liveDemoNote:
      "Built as a local Python/FastAPI project. No public live deployment URL is hosted yet.",
    architectureHighlights: [
      "FastAPI request validation & modular prediction endpoints",
      "Feature encoding for technical skill vectors",
      "Actionable gap breakdown returned as structured API output",
    ],
  },
  {
    id: "weather-prediction-app",
    title: "Weather Prediction Application",
    tagline: "Flask-powered meteorological forecasting web app",
    overview:
      "An end-to-end Machine Learning web application built with Python and Flask that forecasts weather conditions from historical and meteorological input parameters.",
    technologies: ["Python", "Flask", "Machine Learning", "HTML/CSS"],
    features: [
      "Interactive Flask web form for entering atmospheric parameters",
      "Trained ML regression/classification pipeline for condition prediction",
      "Clean server-rendered result workflow for rapid local testing",
    ],
    status: "Completed Learning Project",
    category: "Web & AI",
    image: "/images/projects/weather-prediction.jpg",
    imageAlt: "Weather Prediction Application atmospheric telemetry globe visualization",
    githubUrl: null,
    liveDemoNote:
      "Runs locally via Flask development server. Public live demo link is not deployed yet.",
    architectureHighlights: [
      "Flask routing connecting frontend inputs to saved ML model artifacts",
      "Data preprocessing and feature scaling prior to inference",
      "Readable prediction summary rendered directly in the web interface",
    ],
  },
  {
    id: "nifty-50-prediction",
    title: "Nifty 50 Prediction",
    tagline: "Random Forest market trend exploration & modeling",
    overview:
      "A financial time-series machine learning exploration project analyzing historical Nifty 50 market data with Pandas and NumPy, using Random Forest models to study directional patterns.",
    technologies: ["Python", "Pandas", "NumPy", "Random Forest"],
    features: [
      "Historical index data cleaning and feature engineering with Pandas & NumPy",
      "Random Forest ensemble training and baseline evaluation",
      "Exploratory analysis of market indicators and model behavior",
    ],
    status: "Learning & Experimentation",
    category: "Data Science",
    image: "/images/projects/nifty50-prediction.jpg",
    imageAlt: "Nifty 50 Prediction quantitative candlestick and Random Forest tree visualization",
    githubUrl: null,
    liveDemoNote:
      "Notebook-based ML experimentation project. No live web deployment URL.",
    architectureHighlights: [
      "Rolling window & lag feature preparation in Pandas/NumPy",
      "Random Forest training with train/test validation split",
      "Evaluation focused on learning time-series modeling pitfalls",
    ],
  },
  {
    id: "plant-growth-prediction",
    title: "Plant Growth Prediction",
    tagline: "Environmental parameter modeling for agricultural insights",
    overview:
      "A Python Machine Learning project exploring how environmental conditions such as moisture, temperature, and nutrient factors relate to plant growth outcomes.",
    technologies: ["Python", "Machine Learning", "Data Preprocessing", "Model Evaluation"],
    features: [
      "Environmental dataset cleaning, normalization, and feature preparation",
      "Supervised ML model training and metric evaluation",
      "Practical exploration of ML applied to biological/environmental data",
    ],
    status: "Completed Learning Project",
    category: "AI & ML",
    image: "/images/projects/plant-growth.jpg",
    imageAlt: "Plant Growth Prediction bio-tech holographic seedling telemetry visualization",
    githubUrl: null,
    liveDemoNote:
      "Local Python ML learning project. No hosted web demo URL yet.",
    architectureHighlights: [
      "Preprocessing pipeline for multi-factor environmental inputs",
      "Comparative regression/classification model evaluation",
      "Reproducible workflow structured for iterative learning",
    ],
  },
  {
    id: "titanic-survival-prediction",
    title: "Titanic Survival Prediction",
    tagline: "Classic tabular classification & feature engineering benchmark",
    overview:
      "A foundational tabular Machine Learning project using Python, Pandas, and Scikit-learn to clean passenger records, engineer meaningful features, and evaluate survival classification models.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Classification"],
    features: [
      "Missing-value imputation and categorical encoding with Pandas",
      "Scikit-learn classification pipeline and cross-validation practice",
      "Clear comparison of classification metrics and feature importance",
    ],
    status: "Completed Learning Project",
    category: "Data Science",
    image: "/images/projects/titanic-survival.jpg",
    imageAlt: "Titanic Survival Prediction wireframe ship and decision boundary visualization",
    githubUrl: null,
    liveDemoNote:
      "Jupyter Notebook & Python ML practice project. No hosted web demo URL.",
    architectureHighlights: [
      "Structured exploratory data analysis (EDA) on passenger features",
      "Scikit-learn preprocessing & classification model pipeline",
      "Confusion matrix and accuracy/precision/recall evaluation",
    ],
  },
  {
    id: "findit-ai",
    title: "FindIt AI",
    tagline: "Multimodal visual & semantic search concept platform",
    overview:
      "An active concept and in-progress full-stack AI search project combining a React + TypeScript frontend with a FastAPI backend, image embeddings, and Sentence Transformers for semantic discovery.",
    technologies: [
      "React",
      "TypeScript",
      "FastAPI",
      "AI",
      "Image Embeddings",
      "Sentence Transformers",
    ],
    features: [
      "Semantic text-to-image and similarity matching using embeddings",
      "Type-safe React + TypeScript search experience connected to FastAPI",
      "Vector similarity exploration powered by Sentence Transformers",
    ],
    status: "In Progress / Concept",
    category: "Web & AI",
    image: "/images/projects/findit-ai.jpg",
    imageAlt: "FindIt AI multimodal vector embedding cluster visualization",
    githubUrl: null,
    liveDemoNote:
      "Currently in active concept & architecture development. Live demo will be linked once deployed.",
    architectureHighlights: [
      "React + TypeScript interactive search interface",
      "FastAPI inference & embedding retrieval API layer",
      "Image embeddings & Sentence Transformers for multimodal semantic search",
    ],
  },
];

export const SPACE_INTERESTS = [
  "Rocket Technology",
  "Satellite Systems",
  "Spacecraft Systems",
  "Space Exploration",
  "Orbital Mechanics",
  "Space Robotics",
  "Autonomous Navigation",
  "Planetary Science",
  "AI in Space Applications",
] as const;

export const ASPIRATIONAL_SPACE_AGENCIES: SpaceAgency[] = [
  {
    name: "ISRO",
    fullName: "Indian Space Research Organisation",
    region: "India",
    focus: "Launch vehicles, planetary missions, Earth observation & satellite navigation",
    url: "https://www.isro.gov.in/",
  },
  {
    name: "NASA",
    fullName: "National Aeronautics and Space Administration",
    region: "United States",
    focus: "Deep space exploration, autonomous spacecraft & planetary science",
    url: "https://www.nasa.gov/",
  },
  {
    name: "ESA",
    fullName: "European Space Agency",
    region: "Europe",
    focus: "Robotic exploration, Earth monitoring & collaborative spaceflight",
    url: "https://www.esa.int/",
  },
  {
    name: "SpaceX",
    fullName: "Space Exploration Technologies",
    region: "United States",
    focus: "Reusable orbital rockets, Starlink constellations & interplanetary transport",
    url: "https://www.spacex.com/",
  },
  {
    name: "Blue Origin",
    fullName: "Blue Origin Aerospace",
    region: "United States",
    focus: "Reusable launch systems, lunar landers & orbital habitats",
    url: "https://www.blueorigin.com/",
  },
  {
    name: "JAXA",
    fullName: "Japan Aerospace Exploration Agency",
    region: "Japan",
    focus: "Asteroid sample return, precision lunar landing & robotics",
    url: "https://global.jaxa.jp/",
  },
];

export const SPACE_VISION =
  "To combine my Computer Science and Artificial Intelligence background with Aerospace and Space Engineering, and contribute to technologies that help humanity explore space.";

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: "python-ml",
    title: "Python & Machine Learning",
    subtitle: "From core Python syntax to end-to-end predictive pipelines",
    accentColor: "#6366F1",
    summary:
      "Building practical fluency in data manipulation, classical machine learning algorithms, and deploying models with Flask and FastAPI.",
    milestones: [
      {
        topic: "Python",
        detail: "Clean scripting, data structures, OOP, and virtual environments for AI/ML.",
        phase: "Core Foundation",
      },
      {
        topic: "NumPy",
        detail: "Vectorized numerical arrays, broadcasting, and linear algebra operations.",
        phase: "Core Foundation",
      },
      {
        topic: "Pandas",
        detail: "DataFrame cleaning, missing-value handling, feature engineering, and EDA.",
        phase: "Core Foundation",
      },
      {
        topic: "Scikit-learn",
        detail: "Pipelines, train-test splits, preprocessing, and reproducible evaluation.",
        phase: "Active Practice",
      },
      {
        topic: "ML algorithms",
        detail: "Regression, classification, decision trees, and Random Forest ensembles.",
        phase: "Active Practice",
      },
      {
        topic: "Practical ML projects",
        detail: "Applied learning through Titanic, Weather, Plant Growth, Nifty 50 & Skill Gap models.",
        phase: "Active Practice",
      },
    ],
  },
  {
    id: "java-dsa",
    title: "Java & DSA",
    subtitle: "Algorithmic thinking and problem-solving rigor",
    accentColor: "#06B6D4",
    summary:
      "Strengthening problem-solving fundamentals in Java to master time/space complexity and prepare for software engineering interviews and GATE.",
    milestones: [
      {
        topic: "Java fundamentals",
        detail: "OOP principles, collections framework, generics, and memory model basics.",
        phase: "Core Foundation",
      },
      {
        topic: "Arrays",
        detail: "Two-pointer techniques, sliding windows, prefix sums, and matrix traversal.",
        phase: "Core Foundation",
      },
      {
        topic: "Strings",
        detail: "Pattern matching, frequency maps, immutability, and string manipulation.",
        phase: "Active Practice",
      },
      {
        topic: "Linked Lists",
        detail: "Singly/doubly linked structures, cycle detection, and pointer reversal.",
        phase: "Active Practice",
      },
      {
        topic: "Stacks and Queues",
        detail: "Monotonic stacks, expression evaluation, circular queues, and deques.",
        phase: "Active Practice",
      },
      {
        topic: "Trees",
        detail: "Binary trees, BSTs, DFS/BFS traversals, recursion, and height-balanced concepts.",
        phase: "Active Practice",
      },
      {
        topic: "Graphs",
        detail: "Adjacency representations, BFS/DFS, shortest paths, and topological sorting.",
        phase: "Exploring Next",
      },
      {
        topic: "Algorithms",
        detail: "Sorting, binary search, recursion, greedy strategies, and dynamic programming.",
        phase: "Exploring Next",
      },
      {
        topic: "LeetCode",
        detail: "Consistent problem-solving practice translating patterns into clean Java code.",
        phase: "Active Practice",
      },
    ],
  },
  {
    id: "ai-llm",
    title: "AI & LLM Engineering",
    subtitle: "Modern neural architectures, retrieval, and agentic systems",
    accentColor: "#8B5CF6",
    summary:
      "Transitioning from classical Machine Learning toward Deep Learning, Transformer representations, RAG pipelines, and autonomous AI agents.",
    milestones: [
      {
        topic: "Deep Learning",
        detail: "Neural networks, backpropagation, activation functions, and optimization.",
        phase: "Exploring Next",
      },
      {
        topic: "NLP",
        detail: "Tokenization, text embeddings, semantic similarity, and language representations.",
        phase: "Active Practice",
      },
      {
        topic: "Transformers",
        detail: "Self-attention mechanisms, encoder/decoder models, and Sentence Transformers.",
        phase: "Exploring Next",
      },
      {
        topic: "LLMs",
        detail: "Prompt engineering, context management, structured outputs, and model capabilities.",
        phase: "Active Practice",
      },
      {
        topic: "AI Agents",
        detail: "Tool calling, multi-step reasoning loops, and AI workflow automation.",
        phase: "Exploring Next",
      },
      {
        topic: "RAG",
        detail: "Vector embeddings, semantic retrieval, and grounded generation architectures.",
        phase: "Exploring Next",
      },
      {
        topic: "LangChain",
        detail: "Composable chains, document loaders, and model-agnostic orchestration.",
        phase: "Exploring Next",
      },
      {
        topic: "LangGraph",
        detail: "Stateful cyclic agent graphs for reliable multi-step AI applications.",
        phase: "Exploring Next",
      },
    ],
  },
  {
    id: "space-tech",
    title: "Space Technology",
    subtitle: "Exploring aerospace fundamentals alongside software & AI",
    accentColor: "#38BDF8",
    summary:
      "Building conceptual intuition in rocketry, orbital dynamics, and spacecraft autonomy to bridge computer science with future aerospace innovation.",
    milestones: [
      {
        topic: "Rocket fundamentals",
        detail: "Propulsion principles, staging, delta-v concepts, and launch vehicle architectures.",
        phase: "Exploring Next",
      },
      {
        topic: "Satellite systems",
        detail: "Subsystems, telemetry, Earth observation payloads, and onboard computing.",
        phase: "Exploring Next",
      },
      {
        topic: "Orbital mechanics",
        detail: "Keplerian orbits, transfer trajectories, inclination, and station-keeping basics.",
        phase: "Exploring Next",
      },
      {
        topic: "Spacecraft systems",
        detail: "Guidance, navigation & control (GNC), autonomous fault detection, and robotics.",
        phase: "Exploring Next",
      },
    ],
  },
];
