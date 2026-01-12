
import { Education, SkillCategory, OpenSourceContribution, Experience, Project, Achievement } from './types';

export const personalInfo = {
  name: "Elamaran B",
  email: "b.elamaran0109@gmail.com",
  phone: "+91 9361644425",
  linkedin: "https://www.linkedin.com/in/elamaran-b-b3244a331",
  github: "https://github.com/belamaran96-coder",
};

export const education: Education = {
  school: "Panimalar Engineering College",
  degree: "Bachelor of Engineering in Computer Science",
  location: "Chennai, India",
  cgpa: "8.3/10.0",
  expectedGraduation: "2028",
};

export const skills: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
  },
  {
    title: "AI / ML",
    skills: ["Machine Learning", "NLP", "Recommendation Systems", "Generative AI", "Signal Analysis"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git", "GitHub", "Google Colab", "Databricks", "VS Code", "Chrome Extension APIs"],
  },
  {
    title: "Libraries",
    skills: ["Scikit-learn", "Pandas", "NumPy", "NetworkX"],
  },
];

export const openSource: OpenSourceContribution = {
  libraries: ["Scikit-learn", "Pandas", "NumPy", "NetworkX"],
  description: [
    "Authored PRs in 4+ major open-source libraries; contributed bug fixes, feature enhancements, and documentation improvements.",
    "Followed strict collaborative workflows using GitHub issues, pull requests, and code reviews.",
  ],
  projects: ["Auto Responsive", "DeadEnv"],
};

export const experience: Experience[] = [
  {
    role: "AI / ML Intern",
    company: "IBM & Edunet Foundation",
    type: "Internship",
    description: [
      "Gained hands-on exposure to enterprise-level AI and ML concepts.",
      "Worked on practical AI use cases using Python and industry-standard tools to solve real-world problems.",
    ],
  },
  {
    role: "AI / ML Intern",
    company: "Skillified Mentor",
    type: "Internship",
    description: [
      "Implemented machine learning models on structured datasets using Python.",
      "Applied supervised learning techniques and evaluated model performance metrics.",
    ],
  },
  {
    role: "AI / ML and Data Science Intern",
    company: "InternPE",
    type: "Internship",
    description: [
      "Performed data preprocessing, analysis, and visualization on real-world datasets.",
      "Assisted in building ML workflows to derive data-driven insights.",
    ],
  },
  {
    role: "Microsoft Elevate Intern",
    company: "Microsoft",
    type: "Internship",
    description: [
      "Participated in Microsoft-led technical learning and project-based activities.",
      "Strengthened foundations in software engineering and cloud computing concepts.",
    ],
  },
  {
    role: "Advanced Software Engineering Simulation",
    company: "Walmart (Forage)",
    type: "Simulation",
    description: [
      "Practiced Java and Python programming for real-world software engineering scenarios.",
      "Applied data structures, SQL, and database design concepts to optimize processes.",
      "Worked on software architecture and UML modeling.",
    ],
  },
  {
    role: "Job Simulation Program",
    company: "AWS (Forage)",
    type: "Simulation",
    description: [
      "Completed hands-on simulations involving cloud concepts, engineering decision-making, and problem-solving scenarios.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Hybrid Movie Recommendation System",
    tech: "Python, ML",
    description: [
      "Built a hybrid recommendation system combining collaborative and content-based filtering.",
      "Implemented similarity scoring and ranking algorithms using Python.",
      "Improved recommendation relevance through multi-technique integration.",
    ],
  },
  {
    title: "Neuro Cursor – BCI Stimulation",
    tech: "Python, Google Colab",
    description: [
      "Worked on a Brain-Computer Interface (BCI) project processing neural signal data.",
      "Explored ML-based pattern recognition techniques to interpret signal data.",
    ],
  },
  {
    title: "Grammar and Spelling Checker",
    tech: "JavaScript, Chrome Extension API",
    description: [
      "Developed a Google Chrome extension for real-time grammar and spelling correction.",
      "Implemented text parsing logic and designed a user-friendly interface for seamless browser integration.",
    ],
  },
  {
    title: "File Organization and Search Engine",
    tech: "Python",
    description: [
      "Built a system to automatically organize and search files, reducing manual handling through automation.",
      "Implemented efficient file categorization and retrieval mechanisms.",
    ],
  },
  {
    title: "Sentiment Analysis System",
    tech: "Python, NLP",
    description: [
      "Developed an NLP-based model to classify text data into positive, negative, and neutral sentiments.",
      "Applied preprocessing and model evaluation techniques to ensure accuracy.",
    ],
  },
];

export const achievements: Achievement[] = [
  {
    category: "Hackathons",
    items: [
      "Served as Team Lead in multiple hackathons.",
      "Developed 'Globetrotter' (AI travel planner) and 'ITechies' (AI-integrated frontend app).",
    ],
  },
  {
    category: "Certifications & Badges",
    items: [
      "Microsoft Learn: 25+ badges and 3 trophies.",
      "SQL (Basic to Advanced) – HackerRank",
      "Problem Solving (Basic to Intermediate) – HackerRank",
      "Databricks Generative AI Course",
      "Google & Kaggle AI Agent Course",
      "AI Full Stack Development – Udemy",
      "Generative AI LLM Pentesting Course",
    ],
  },
];
