// ─── Personal Info ───────────────────────────────────────────────
export const personalInfo = {
  name: "Guljar Hussain",
  title: "Software Engineer & AI Engineer",
  roles: ["Software Engineer", "Backend Developer", "AI Engineer", "AI Agent Evaluator"],
  description: "I build Java and Python backends with Spring Boot and FastAPI. At Handshake AI, I design coding tasks that test how well AI agents debug and complete software projects.",
  university: "Assam University, Silchar",
  location: "Karimganj, Assam, India",
  phone: "+91 93833 10560",
  languages: ["Bengali (native)", "Hindi (bilingual)", "English (professional)"],
  github: "https://github.com/guljarhussain0560",
  linkedin: "https://www.linkedin.com/in/guljar-hussain-7953a9243/",
  email: "guljarhussain7865@gmail.com",
  profileImage: "/assets/profile.png",
  resumes: [
    { label: "Software Resume", url: "/resumes/Guljar_Hussain_Software_Engineer_Resume.pdf" },
    { label: "AI Resume", url: "/resumes/Guljar_Hussain_Resume.pdf" },
  ],
};

// ─── Skills (using react-icons identifiers) ─────────────────────
const topics = (names, icon) => names.map(name => ({ name, icon, color: "var(--accent)" }));

export const SkillsInfo = [
  {
    title: "AI & LLMs",
    skills: [
      ...topics(["LLMs", "AI Agents", "Agent Evaluation", "AI Benchmarking", "Prompt Engineering", "RAG", "Agentic Workflows"], "SiOpenai"),
      ...topics(["LangChain", "LangGraph", "LangSmith"], "SiLangchain"),
    ],
  },
  {
    title: "Frontend",
    skills: [
      ...topics(["Next.js"], "SiNextdotjs"),
      { name: "HTML", icon: "SiHtml5", color: "#E34F26" },
      { name: "CSS", icon: "SiCss", color: "#1572B6" },
      { name: "SASS", icon: "SiSass", color: "#CC6699" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
      { name: "React JS", icon: "SiReact", color: "#61DAFB" },
      { name: "Tailwind CSS", icon: "SiTailwindcss", color: "#06B6D4" },
      { name: "GSAP", icon: "SiGreensock", color: "#88CE02" },
      { name: "Material UI", icon: "SiMui", color: "#007FFF" },
      { name: "Bootstrap", icon: "SiBootstrap", color: "#7952B3" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Spring Boot", icon: "SiSpringboot", color: "#6DB33F" },
      ...topics(["FastAPI"], "SiFastapi"),
      ...topics(["JPA", "WebSockets", "OAuth 2.0", "JWT", "Async Programming"], "SiOpenapiinitiative"),
      ...topics(["Redis"], "SiRedis"),
      { name: "MySQL", icon: "SiMysql", color: "#4479A1" },
      { name: "MongoDB", icon: "SiMongodb", color: "#47A248" },
      { name: "Firebase", icon: "SiFirebase", color: "#FFCA28" },
      { name: "PostgreSQL", icon: "SiPostgresql", color: "#4169E1" },
      { name: "Hibernate", icon: "SiHibernate", color: "#59666C" },
      { name: "REST API", icon: "SiOpenapiinitiative", color: "#6BA539" },
      { name: "Spring Security", icon: "SiSpringsecurity", color: "#6DB33F" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      { name: "Python", icon: "SiPython", color: "#3776AB" },
      ...topics(["XGBoost", "LightGBM", "Whisper", "Librosa"], "SiPython"),
      { name: "Scikit-learn", icon: "SiScikitlearn", color: "#F7931E" },
      { name: "TensorFlow", icon: "SiTensorflow", color: "#FF6F00" },
      { name: "Keras", icon: "SiKeras", color: "#D00000" },
      { name: "PyTorch", icon: "SiPytorch", color: "#EE4C2C" },
      { name: "OpenCV", icon: "SiOpencv", color: "#5C3EE8" },
      { name: "Jupyter", icon: "SiJupyter", color: "#F37626" },
      { name: "Google Colab", icon: "SiGooglecolab", color: "#F9AB00" },
    ],
  },
  {
    title: "Data Science",
    skills: [
      { name: "NumPy", icon: "SiNumpy", color: "#013243" },
      { name: "Pandas", icon: "SiPandas", color: "#150458" },
      { name: "Matplotlib", icon: "SiPlotly", color: "#3F4F75" },
      { name: "Seaborn", icon: "SiPython", color: "#3776AB" },
      { name: "Anaconda", icon: "SiAnaconda", color: "#44A833" },
      { name: "NLTK", icon: "SiPython", color: "#3776AB" },
      { name: "Jupyter", icon: "SiJupyter", color: "#F37626" },
    ],
  },
  {
    title: "Fundamentals",
    skills: topics(["Data Structures", "Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Software Design", "Debugging"], "SiCodeblocks"),
  },
  {
    title: "Programming",
    skills: [
      ...topics(["SQL"], "SiPostgresql"),
      ...topics(["TypeScript"], "SiTypescript"),
      { name: "C", icon: "SiC", color: "#A8B9CC" },
      { name: "C++", icon: "SiCplusplus", color: "#00599C" },
      { name: "Java", icon: "SiOpenjdk", color: "#ED8B00" },
      { name: "Python", icon: "SiPython", color: "#3776AB" },
      { name: "JavaScript", icon: "SiJavascript", color: "#F7DF1E" },
    ],
  },
  {
    title: "Cloud & Tools",
    skills: [
      ...topics(["GitHub Actions", "CI/CD"], "SiGithubactions"),
      ...topics(["Linux", "CLI"], "SiLinux"),
      ...topics(["AWS S3"], "FaAws"),
      ...topics(["Google Cloud"], "SiGooglecloud"),
      { name: "Git", icon: "SiGit", color: "#F05032" },
      { name: "GitHub", icon: "SiGithub", color: "#ffffff" },
      { name: "VS Code", icon: "VscVscode", color: "#007ACC" },
      { name: "Postman", icon: "SiPostman", color: "#FF6C37" },
      { name: "Vercel", icon: "SiVercel", color: "#ffffff" },
      { name: "Netlify", icon: "SiNetlify", color: "#00C7B7" },
      { name: "IntelliJ", icon: "SiIntellijidea", color: "#000000" },
      { name: "Maven", icon: "SiApachemaven", color: "#C71A36" },
      { name: "Docker", icon: "SiDocker", color: "#2496ED" },
      { name: "Figma", icon: "SiFigma", color: "#F24E1E" },
    ],
  },
];

// ─── Experience ──────────────────────────────────────────────────
export const experiences = [
  {
    id: "handshake",
    role: "AI Trainer, Software Engineering",
    company: "Handshake AI Fellowship",
    date: "Aug 2026 – Present",
    location: "Remote · Contract",
    desc: "I design command-line tasks for the Terminus 2 agent to benchmark how different models run code and debug programs. I use hidden tests to identify incomplete solutions and document where reasoning or tool use breaks down.",
    skills: ["AI Agent Evaluation", "Terminus 2", "CLI", "Debugging", "Benchmarking"],
  },
  {
    id: "eskillveda-freelance",
    img: "/assets/company_logo/eskillveda.svg",
    role: "AI Engineer",
    company: "Eskillveda Edtech Private Limited",
    date: "Feb 2026 – May 2026",
    location: "Remote · Freelance",
    desc: "I built a platform for document extraction, audio, translation and text-to-speech. LangGraph coordinated OCR fallbacks across PaddleOCR, Tesseract and vision models. I queued long-running jobs in FastAPI, secured requests with OAuth 2.0 and JWT, and stored conversation history in PostgreSQL.",
    skills: ["Next.js", "FastAPI", "LangGraph", "LangSmith", "PostgreSQL", "Supabase", "Cloudinary", "Docker", "Render"],
  },
  {
    id: "eskillveda-intern",
    img: "/assets/company_logo/eskillveda.svg",
    role: "AI Engineer Intern",
    company: "Eskillveda Edtech Private Limited",
    date: "Jun 2025 – Aug 2025",
    location: "Remote",
    desc: "I connected a React music player to FastAPI endpoints for five-track separation, lyric transcription, tempo and key detection. A four-worker Python thread pool handled analysis and S3 uploads. I designed the PostgreSQL tables for audio metadata and results and deployed the app on Google Cloud.",
    skills: ["React", "FastAPI", "Spleeter", "Whisper", "Groq", "Librosa", "AWS S3", "Docker", "Google Cloud"],
  },
];

// ─── Education ───────────────────────────────────────────────────
export const education = [
  {
    id: 0,
    img: "/assets/education_logo/university.png",
    school: personalInfo.university,
    date: "Aug 2022 – May 2026",
    desc: "I studied algorithms, data structures, operating systems and databases. My academic project combined neural networks and tree models to forecast rainfall across Northeast India.",
    degree: "B.Tech in Computer Science and Engineering",
  },
  {
    id: 1,
    img: "/assets/education_logo/college.png",
    school: "Ajmal College of Arts and Science, Hojai",
    date: "June 2019 - Aug 2021",
    grade: "88%",
    desc: "I completed my Higher Secondary education in the Science stream from Ajmal College of Arts, Commerce and Science. My coursework included English, Bengali (MIL), Physics, Chemistry, Mathematics, and Computer Science, which helped me build a strong analytical foundation and sparked my interest in technology.",
    degree: "AHSEC(XII) - PCM with Computer Science",
  },
  {
    id: 2,
    img: "/assets/education_logo/school.png",
    school: "Bakarshal High School, Karimganj",
    date: "January 2017 - March 2019",
    grade: "80%",
    desc: "I completed my class 10 education from Bakarshal High School, Karimganj, under the SEBA board.",
    degree: "SEBA (X), Science with Advanced Mathematics",
  },
];

// ─── Navigation Links ───────────────────────────────────────────
export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];
