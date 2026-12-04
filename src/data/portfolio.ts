/**
 * PORTFOLIO CONTENT
 * -------------------------------------------------------------
 * Edit this file to update the site. No component changes needed.
 *
 * Entries with `placeholder: true` are shown as dashed "add yours"
 * cards so you can see where content is missing. Before sharing
 * with recruiters, either fill them in or set SHOW_PLACEHOLDERS
 * to false to hide every remaining placeholder.
 */

export const SHOW_PLACEHOLDERS = true;

export const site = {
  // TODO: replace with your real domain after deploying on Vercel
  url: "https://toqa-hassan.vercel.app",
  title: "Toqa Hassan Fathy | AI & Data Science Engineer",
  description:
    "Portfolio of Toqa Hassan Fathy, an AI & Data Science student at Zewail City building machine learning, deep learning, explainable AI and big-data projects.",
  keywords: [
    "Toqa Hassan",
    "Toqa Hassan Fathy",
    "AI Engineer",
    "Data Science",
    "Machine Learning",
    "Deep Learning",
    "Explainable AI",
    "PySpark",
    "Zewail City",
    "CSAI",
    "Egypt",
    "AI internship",
  ],
};

export const profile = {
  name: "Toqa Hassan Fathy",
  shortName: "Toqa Hassan",
  initials: "TH",
  role: "AI & Data Science Engineer",
  status: "Open to AI internships & graduate roles",
  location: "Cairo, Egypt",
  email: "toqa906@gmail.com",
  github: "https://github.com/toqaZiada",
  linkedin: "https://www.linkedin.com/in/toqa-hassan-21692717b",
  cv: "/Toqa_Hassan_CV.pdf",
  // Put a square photo in /public (e.g. /public/toqa.jpg) and set image: "/toqa.jpg"
  image: "",
  intro:
    "I build end-to-end machine learning systems, from distributed Spark pipelines over millions of records to deep-learning models served in real-time web apps, with explainability built in.",
  interests: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "Reinforcement Learning",
    "Data Science",
    "Generative AI",
  ],
};

/** Real facts shown under the hero. Keep these verifiable. */
export const highlights = [
  { value: "2.96M", label: "taxi trips analysed with PySpark" },
  { value: "98%", label: "final score, NTI Machine Learning training" },
  { value: "10", label: "model families compared in the XAI project" },
];

export const about = {
  paragraphs: [
    "I'm a Data Science & Artificial Intelligence student at the School of Computational Sciences and Artificial Intelligence (CSAI), Zewail City of Science, Technology and Innovation, graduating in 2027.",
    "I like taking a question all the way to a working answer: cleaning messy data, choosing and tuning models, measuring them honestly, and shipping the result as something people can use. My projects range from benchmarking Spark's RDD, DataFrame and SQL APIs on 2.96M taxi trips, to a transfer-learning pneumonia classifier with a live Streamlit app, to explaining clinical predictions with SHAP.",
    "I'm especially drawn to machine learning, deep learning, NLP, computer vision and generative AI, and I'm looking for internships and graduate roles where I can build AI-powered products with a strong team.",
  ],
  focus: [
    { title: "Modelling", text: "Classical ML, CNNs and transfer learning, tuned and evaluated with the right metrics." },
    { title: "Explainability", text: "SHAP and feature importance to make model decisions understandable." },
    { title: "Data at scale", text: "PySpark, Spark SQL, Catalyst plans, joins, caching and Parquet." },
  ],
};

export const education = [
  {
    school: "Zewail City of Science, Technology and Innovation",
    faculty: "School of Computational Sciences and Artificial Intelligence (CSAI)",
    degree: "B.Sc. in Data Science and Artificial Intelligence",
    period: "Oct 2022 – Jun 2027 (expected)",
    location: "Cairo, Egypt",
    href: "https://www.zewailcity.edu.eg/",
    // TODO: add your GPA if you want it shown, e.g. "3.6 / 4.0"
    gpa: "",
    // Verified from course projects on GitHub. Add the rest of your relevant courses.
    coursework: ["Big Data Analytics", "Explainable AI"],
    courseworkNote: "Add more relevant courses from your transcript.",
  },
];

export interface SkillGroup {
  title: string;
  icon: "code" | "brain" | "message" | "eye" | "chart" | "database" | "wrench";
  skills: string[];
}

/** Only skills evidenced by GitHub repos or the CV. Add more as you learn them. */
export const skillGroups: SkillGroup[] = [
  { title: "Programming Languages", icon: "code", skills: ["Python", "C++", "C#", "Java", "R", "SQL"] },
  {
    title: "Machine Learning & Deep Learning",
    icon: "brain",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "XGBoost",
      "LightGBM",
      "CNNs",
      "Transfer Learning",
      "SHAP / XAI",
      "Hyper-parameter Tuning",
      "Imbalanced Learning (SMOTE)",
    ],
  },
  {
    title: "Natural Language Processing",
    icon: "message",
    skills: ["TF-IDF", "Inverted Index", "Tokenisation & Stemming", "BERT Embeddings", "ELMo Embeddings", "Query Expansion"],
  },
  {
    title: "Computer Vision",
    icon: "eye",
    skills: ["Image Classification", "MobileNetV2", "InceptionV3", "Data Augmentation", "Medical Imaging"],
  },
  {
    title: "Data Science & Analytics",
    icon: "chart",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "EDA", "Feature Engineering", "Anomaly Detection", "Model Evaluation"],
  },
  {
    title: "Databases & Big Data",
    icon: "database",
    skills: ["Apache Spark", "PySpark", "Spark SQL", "RDD & DataFrame APIs", "Catalyst / AQE", "Parquet", "SQL Databases"],
  },
  {
    title: "Development Tools & Frameworks",
    icon: "wrench",
    skills: ["Git & GitHub", "Jupyter", "Streamlit", ".NET / WinForms", "HTML", "CSS"],
  },
];

export const softSkills = ["Presentation", "Teaching", "Problem Solving", "Project Management", "Communication"];
export const languages = ["Arabic (native)", "English (intermediate)"];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  type: string;
  points: string[];
  href?: string;
  placeholder?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    role: "Machine Learning Trainee",
    org: "NTI (National Telecommunication Institute) & ITIDA",
    period: "Aug 2025 – Sep 2025",
    type: "Training",
    points: [
      "120-hour summer program: 90 technical hours in Machine Learning and 30 hours of freelancing skills.",
      "Completed with a final score of 98%.",
    ],
  },
  {
    role: "Instructor",
    org: "Udacity · Digital Egypt Cubs Initiative (DECI)",
    period: "Aug 2024",
    type: "Teaching",
    points: [
      "Taught the Design Thinking process to young learners.",
      "Ran interactive, hands-on sessions that built critical thinking and problem-solving skills.",
    ],
  },
  {
    role: "Brand Usher",
    org: "Parkville",
    period: "Jun 2024",
    type: "Part-time",
    points: [
      "Engaged event attendees, explained product benefits and promoted brand awareness.",
      "Helped manage event flow for a positive customer experience.",
    ],
  },
  {
    role: "Your next AI / Data Science internship",
    org: "Company name",
    period: "Dates",
    type: "Internship",
    points: ["Describe what you built, the tools you used and the measurable impact."],
    placeholder: true,
  },
];

export interface CertItem {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  href?: string;
  kind: "certificate" | "course" | "competition" | "achievement";
  placeholder?: boolean;
}

export const certifications: CertItem[] = [
  {
    title: "Machine Learning Summer Training",
    issuer: "NTI & ITIDA",
    date: "Sep 2025",
    detail: "120 hours · final score 98%",
    kind: "certificate",
    // TODO: add a link to your certificate if it's online
  },
  {
    title: "Add a course or certificate",
    issuer: "Issuer (e.g. Coursera, DeepLearning.AI, Kaggle)",
    date: "Date",
    detail: "Credential link or short description",
    kind: "course",
    placeholder: true,
  },
  {
    title: "Add a competition or hackathon",
    issuer: "Organiser",
    date: "Date",
    detail: "Rank / result",
    kind: "competition",
    placeholder: true,
  },
  {
    title: "Add an award or achievement",
    issuer: "Organisation",
    date: "Date",
    detail: "What you achieved",
    kind: "achievement",
    placeholder: true,
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
