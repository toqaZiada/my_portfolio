/**
 * PROJECTS DATA
 * Each project is based on information verifiable in its repository.
 */

export const CATEGORIES = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "Explainable AI",
  "Big Data & Analytics",
  "Software Engineering",
] as const;

export type ProjectCategory = (typeof CATEGORIES)[number];
export type VisualKind = "spark" | "xray" | "xai" | "fraud" | "sales" | "search" | "wordsearch" | "desktop";

export interface Metric {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  dataset?: string;
  metrics?: Metric[];
  insights?: string[];
  resultsNote?: string;
  tech: string[];
  categories: ProjectCategory[];
  repo?: string;
  extraLinks?: { label: string; href: string }[];
  demo?: string;
  date?: string;
  team?: string;
  featured: boolean;
  visual: VisualKind;
}

const GH = "https://github.com/toqaZiada";

export const projects: Project[] = [
  {
    slug: "spark-urban-mobility",
    title: "Spark Urban Mobility — NYC Taxi Analytics",
    tagline: "What drives NYC taxi tipping, and which trips are anomalous?",
    summary: "Ten analytical queries over 2.96M NYC yellow-taxi trips, implemented with Spark RDDs, DataFrames and SQL, then compared for execution plans and performance.",
    problem: "Find the drivers of tipping behaviour and flag implausible trips in millions of records while measuring the effect of Spark APIs and optimisations.",
    contribution: "Co-authored with Mazen Basha: implemented queries across Spark APIs, optimisation experiments, anomaly detection and reporting.",
    features: ["Ten queries across filtering, aggregation, joins, ranking, windows and subqueries", "Validated matching results across API variants", "Compared Catalyst plans, join strategies, caching, partition pruning and Parquet vs CSV", "Rule-based and z-score anomaly detection"],
    dataset: "NYC TLC yellow-taxi trip records, January 2024 (2.96 million trips).",
    metrics: [{ label: "DataFrame / SQL vs RDD", value: "23–52×", note: "faster" }, { label: "Implausible trips flagged", value: "67,057", note: "2.26% of trips" }],
    insights: ["Card riders tipped 25.4% of fares on average.", "DataFrame and SQL shared the same physical plan for 9 of 10 queries."],
    tech: ["PySpark", "Spark SQL", "RDD & DataFrame APIs", "Catalyst / AQE", "Parquet", "Python"],
    categories: ["Big Data & Analytics"],
    repo: `${GH}/spark-urban-mobility`,
    extraLinks: [{ label: "Full report (PDF)", href: `${GH}/spark-urban-mobility/blob/HEAD/Spark_Urban_Mobility_Report.pdf` }],
    date: "Dec 2026",
    team: "2-person team",
    featured: true,
    visual: "spark",
  },
  {
    slug: "loan-pricing-solution",
    title: "Risk-Based Loan Pricing Engine",
    tagline: "Probability-of-default modelling and a transparent relative rate benchmark.",
    summary: "An end-to-end Python and Streamlit prototype that validates relational loan data in SQLite, builds a point-in-time modelling population, compares and calibrates default-risk models, assigns risk tiers, and benchmarks rates against comparable positive-rate loans.",
    problem: "Explore how borrower risk can inform loan-rate comparisons while preventing immature outcomes, repeated borrowers across train/test splits, and post-origination or monitoring-only fields from leaking into model inputs.",
    contribution: "Built a reproducible data-to-dashboard workflow covering relational validation, feature cleaning, grouped model evaluation, probability calibration, risk segmentation, relative pricing, data-quality diagnostics and group monitoring.",
    features: [
      "Loads and validates linked Excel tables in SQLite, enforcing keys and foreign-key checks.",
      "Uses a 90-day maturity window and six permitted borrower/loan features; splits by borrower with StratifiedGroupKFold.",
      "Compares a prior-only baseline, logistic regression and random forest; calibrates predicted probabilities and assigns low, medium and high risk tiers.",
      "Maps PD percentiles to positive-rate percentiles within eligible product/term cohorts; separates zero-rate contracts for review.",
      "Streamlit dashboard includes model diagnostics, missing-data and group-monitoring views, a borrower simulator and scored-loan explorer.",
    ],
    dataset: "Synthetic demonstration loan data. The documented eligible development population covers 37,491 Consumer Goods loans with 1,117 observed defaults; the target is a point-in-time 91+ days-past-due flag.",
    metrics: [
      { label: "Test ROC AUC", value: "0.661", note: "calibrated logistic regression" },
      { label: "Gini", value: "0.322", note: "test set" },
      { label: "Eligible loans", value: "37,491", note: "1,117 observed defaults" },
    ],
    resultsNote: "Documented test results in outputs/model_report.json and docs/MODEL_CARD.md. This development prototype produces a relative benchmark, not a profit-optimal rate or lending decision; results are limited to the supported Consumer Goods population and supplied point-in-time target.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQLite", "Streamlit", "openpyxl", "Joblib"],
    categories: ["Machine Learning", "Big Data & Analytics"],
    repo: "https://github.com/toqaZiada/loan-pricing-solution",
    featured: true,
    visual: "sales",
  },
  {
    slug: "chest-xray-pneumonia",
    title: "Chest X-ray Pneumonia Detection",
    tagline: "Transfer-learning CNN that flags pneumonia, served in a live web app.",
    summary: "A binary classifier for Normal vs Pneumonia chest X-rays, deployed as a Streamlit app with image upload, predictions and confidence visualisation.",
    problem: "An automated first-pass classifier can help prioritise likely pneumonia cases for review.",
    contribution: "Trained and evaluated MobileNetV2 and InceptionV3 transfer-learning models and built the Streamlit app.",
    features: ["JPG/PNG upload and Normal / Pneumonia prediction", "RGB conversion, 180×180 resizing and normalisation", "Probability chart for both classes", "Cached model for repeat predictions"],
    dataset: "Chest X-ray images labelled Normal / Pneumonia.",
    metrics: [{ label: "Test accuracy", value: "88.78%", note: "reported in CV" }],
    resultsNote: "The repository includes the deployed app and trained model; training notebook is not published.",
    tech: ["TensorFlow", "Keras", "CNN", "Transfer Learning", "Streamlit", "Matplotlib"],
    categories: ["Deep Learning", "Computer Vision"],
    repo: `${GH}/deep-learning-chest-x-ray-detection-`,
    demo: "https://kuvv4ansedzgwh8km4gbyi.streamlit.app/",
    date: "May 2025",
    featured: true,
    visual: "xray",
  },
  {
    slug: "explainable-ai-readmission",
    title: "Explainable AI: Hospital Readmission Models",
    tagline: "Ten model families compared, then opened up with SHAP.",
    summary: "Compares machine-learning models for three-class diabetic patient readmission prediction and explains model behaviour with feature importance and SHAP.",
    problem: "Clinical predictions need to be interpretable so stakeholders can understand why a patient is flagged as likely to return.",
    contribution: "Team project; owned the XGBoost pipeline, including EDA, feature engineering, RandomizedSearchCV tuning and SHAP explanations.",
    features: ["Three-class target encoding and EDA", "Ten model families including XGBoost and LightGBM", "Scikit-learn pipelines and randomized hyperparameter search", "Global and local SHAP explanations"],
    dataset: "Diabetes patient readmission records with a three-class target.",
    resultsNote: "Per-model metrics and comparisons are documented in the team's final report.",
    tech: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "SHAP", "Pandas", "Seaborn"],
    categories: ["Machine Learning", "Explainable AI"],
    repo: `${GH}/XAI-last-phase`,
    extraLinks: [{ label: "Phase 2 repo", href: `${GH}/XAI-project-phase-2` }, { label: "Final report (PDF)", href: `${GH}/XAI-project-phase-2/blob/HEAD/Final_Report.pdf` }],
    date: "2026",
    team: "Team project",
    featured: true,
    visual: "xai",
  },
  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    tagline: "Catching rare fraud in highly imbalanced transaction data.",
    summary: "Two-phase analysis of imbalanced card transactions: under-sampling with KNN and logistic regression, followed by SMOTE and a tuned Random Forest evaluated on an imbalanced test set.",
    problem: "Fraud is rare, so useful evaluation must consider fraud recall and false alarms rather than accuracy alone.",
    contribution: "Built preprocessing, resampling, model training and evaluation workflows with visual analysis.",
    features: ["Random under-sampling with KNN and logistic regression", "SMOTE with tuned Random Forest", "Precision-recall and ROC analysis", "Confusion matrices and per-class reports"],
    dataset: "Card transactions with PCA-anonymised features V1–V28, Time and Amount.",
    metrics: [{ label: "ROC-AUC", value: "0.98", note: "Random Forest + SMOTE" }, { label: "Fraud precision / recall", value: "0.90 / 0.79", note: "imbalanced test set" }],
    tech: ["Python", "Scikit-learn", "imbalanced-learn", "Random Forest", "KNN", "Seaborn"],
    categories: ["Machine Learning"],
    repo: `${GH}/ML-fruad-detection`,
    date: "May 2025",
    featured: true,
    visual: "fraud",
  },
  {
    slug: "sales-revenue-prediction",
    title: "Sales Revenue Prediction App",
    tagline: "Six regressors benchmarked and shipped in a multipage Streamlit app.",
    summary: "Predicts revenue from product sales records and compares six regression pipelines in a Streamlit analytics and prediction app.",
    problem: "Estimate revenue from sales activity and compare modelling approaches.",
    contribution: "Built data cleaning, model training and tuning, saved pipelines, dashboard and prediction pages.",
    features: ["CART, Random Forest, Linear Regression, SVM, KNN and XGBoost", "Train/test R² and MAE metrics", "Analytics dashboard and interactive predictions"],
    dataset: "Product sales records, cleaned into clean_sales_data.csv.",
    metrics: [{ label: "Best test R²", value: "0.987" }, { label: "Best test MAE", value: "2.11", note: "SVM" }],
    tech: ["Python", "Scikit-learn", "XGBoost", "Streamlit", "Pandas", "Seaborn"],
    categories: ["Machine Learning"],
    repo: `${GH}/new-sales`,
    date: "Aug 2025",
    featured: true,
    visual: "sales",
  },
  {
    slug: "text-search-engine",
    title: "Search Engine for Text Documents",
    tagline: "TF-IDF retrieval with BERT & ELMo query expansion.",
    summary: "A from-scratch document search engine with text preprocessing, inverted indexing, TF-IDF ranking and contextual-embedding query expansion.",
    problem: "Keyword search can miss relevant documents that use different wording; query expansion broadens retrieval.",
    contribution: "Designed and implemented preprocessing, indexing, ranking and query-expansion components.",
    features: ["Tokenisation, stop-word removal and stemming", "Inverted index", "TF-IDF ranking", "ELMo and BERT query expansion"],
    tech: ["Python", "NLP", "TF-IDF", "BERT", "ELMo", "Information Retrieval"],
    categories: ["NLP"],
    featured: true,
    visual: "search",
  },
  {
    slug: "word-search-optimization",
    title: "Word Search Optimization",
    tagline: "Seven search strategies, from exact match to fuzzy.",
    summary: "Search algorithms for single/multiple words, partial matches, wildcards, regular expressions, fuzzy matching and misspellings.",
    problem: "Different search requirements call for different algorithms; a single naive scan is slow and brittle.",
    contribution: "Designed and implemented search algorithms for each scenario.",
    features: ["Single, multi-word and partial-word search", "Wildcard and regex queries", "Fuzzy matching and misspelling tolerance"],
    tech: ["Algorithms", "Data Structures", "Python"],
    categories: ["NLP", "Software Engineering"],
    featured: false,
    visual: "wordsearch",
  },
  {
    slug: "habit-tracker",
    title: "Habit Tracker",
    tagline: "Windows desktop app backed by a SQL database.",
    summary: "A Windows application for creating and tracking habits, built with C++ and WinForms in Visual Studio.",
    problem: "Track daily habits with persistent history.",
    contribution: "Built the UI and SQL data layer.",
    features: ["WinForms desktop UI", "SQL database for habit data", "Create, update and track habits"],
    tech: ["C++", ".NET", "WinForms", "SQL"],
    categories: ["Software Engineering"],
    featured: false,
    visual: "desktop",
  },
  {
    slug: "restaurant-system",
    title: "Restaurant Management System",
    tagline: "C# desktop app for restaurant operations.",
    summary: "A Windows restaurant-management application built with C# and WinForms, using SQL for storage.",
    problem: "Manage restaurant data in one place.",
    contribution: "Designed and implemented the application and database.",
    features: ["WinForms desktop UI", "SQL database storage", "Restaurant data management"],
    tech: ["C#", ".NET", "WinForms", "SQL"],
    categories: ["Software Engineering"],
    featured: false,
    visual: "desktop",
  },
];
