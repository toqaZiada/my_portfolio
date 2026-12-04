/**
 * PROJECTS DATA
 * -------------------------------------------------------------
 * Every fact below was verified against the public GitHub repo
 * (README, code, notebooks, metrics files) or Toqa's CV.
 * Where a number comes only from the CV, `note` says so.
 *
 * To add a project: copy one object, change the fields, done.
 * `visual` picks the generated card artwork (see ProjectVisual.tsx).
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

export type VisualKind =
  | "spark"
  | "xray"
  | "xai"
  | "fraud"
  | "sales"
  | "search"
  | "wordsearch"
  | "desktop";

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
    summary:
      "Ten analytical queries over 2.96M NYC yellow-taxi trips, each implemented three times (RDD API, DataFrame API and Spark SQL), then compared on Catalyst execution plans and performance, with join, caching, partitioning, file-format and scalability experiments.",
    problem:
      "Find the drivers of tipping behaviour and flag implausible trips in millions of records, while measuring how the choice of Spark API and physical optimisations change real performance.",
    contribution:
      "Co-authored with Mazen Basha for the Big Data Analytics course: query implementations across all three Spark APIs, optimisation experiments, anomaly detection and the written report.",
    features: [
      "10 queries covering complex filtering, aggregations, multi-attribute grouping, ranking, joins, window functions and nested sub-queries",
      "Automatic verification that all three APIs return identical results (22 query/variant combinations)",
      "Catalyst plan comparison: DataFrame and Spark SQL share the same physical plan for 9 of 10 queries",
      "Broadcast vs sort-merge joins, caching, partition pruning and Parquet vs CSV experiments",
      "Rule-based and z-score anomaly detection with window aggregates",
      "Scalability runs across 1–8 cores and shuffle-partition settings",
    ],
    dataset: "NYC TLC yellow-taxi trip records, January 2024: 2.96 million trips.",
    metrics: [
      { label: "DataFrame / SQL vs RDD", value: "23–52×", note: "faster" },
      { label: "Broadcast-join shuffle", value: "182 → 0.12 MB", note: "2.3× faster" },
      { label: "Caching speed-up (RDD)", value: "72×" },
      { label: "Partition pruning", value: "9.5×", note: "fewer bytes read" },
      { label: "Parquet vs CSV", value: "~30×", note: "fewer bytes read" },
      { label: "Implausible trips flagged", value: "67,057", note: "2.26% of trips" },
    ],
    insights: [
      "Card riders tip 25.4% of the fare on average.",
      "Short evening-rush trips (<1 mi) tip the most (34.7%); trips over 20 mi tip the least (~17%).",
      "Going from 1 to 8 cores gives 2.9–3.3× for DataFrame/SQL; RDDs plateau after 4 cores.",
    ],
    tech: ["PySpark", "Spark SQL", "RDD & DataFrame APIs", "Catalyst / AQE", "Parquet", "Python"],
    categories: ["Big Data & Analytics"],
    repo: `${GH}/spark-urban-mobility`,
    extraLinks: [
      {
        label: "Full report (PDF)",
        href: `${GH}/spark-urban-mobility/blob/HEAD/Spark_Urban_Mobility_Report.pdf`,
      },
    ],
    date: "Dec 2026",
    team: "2-person team",
    featured: true,
    visual: "spark",
  },
  {
    slug: "chest-xray-pneumonia",
    title: "Chest X-ray Pneumonia Detection",
    tagline: "Transfer-learning CNN that flags pneumonia, served in a live web app.",
    summary:
      "A binary classifier that separates Normal from Pneumonia chest X-rays, deployed as a Streamlit app where you upload an image and get a prediction with a confidence chart.",
    problem:
      "Reading chest radiographs is slow and depends on scarce expertise. An automated first-pass classifier can help prioritise likely pneumonia cases.",
    contribution:
      "Trained and evaluated the models (MobileNetV2 and InceptionV3 with transfer learning, class-imbalance handling and augmentation) and built the Streamlit app in the repo.",
    features: [
      "Upload a JPG/PNG chest X-ray and get an instant Normal / Pneumonia prediction",
      "Preprocessing pipeline: RGB conversion, 180×180 resize and normalisation",
      "Probability bar chart for both classes to make the output interpretable",
      "Model loaded once and cached for fast repeated predictions",
      "Evaluated with precision, recall and F1-score, focusing on recall for pneumonia",
    ],
    dataset: "Chest X-ray images labelled Normal / Pneumonia.",
    metrics: [
      { label: "Test accuracy", value: "88.78%", note: "as reported in CV" },
      { label: "Architectures", value: "MobileNetV2 · InceptionV3" },
    ],
    resultsNote:
      "The repo contains the deployed app and trained model (pneumonia_model.h5); the training notebook isn't published yet.",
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
    summary:
      "Predicts whether a diabetic patient will be readmitted (not readmitted, after 30 days, or within 30 days), compares many ML models, and explains their behaviour with feature importance and SHAP analysis.",
    problem:
      "High-stakes clinical predictions need more than accuracy. Stakeholders must understand why a model flags a patient as likely to return soon.",
    contribution:
      "Team project. I owned the XGBoost pipeline: EDA, feature engineering, RandomizedSearchCV tuning and SHAP explanations.",
    features: [
      "Extensive EDA: discharge-disposition mapping, zero-variance feature removal, 3-class target encoding",
      "Models: Logistic Regression, Decision Tree, KNN, AdaBoost, XGBoost, LightGBM, Extra Trees, Naive Bayes, SVM and stacking",
      "Scikit-learn pipelines with scaling and randomized hyper-parameter search",
      "Global and local explanations with SHAP plus model-specific feature importance",
    ],
    dataset: "Diabetes patient hospital-readmission records with a 3-class target (No / >30 days / <30 days).",
    resultsNote: "Per-model metrics and the comparison are documented in the team's final report.",
    tech: ["Python", "Scikit-learn", "XGBoost", "LightGBM", "SHAP", "Pandas", "Seaborn"],
    categories: ["Machine Learning", "Explainable AI"],
    repo: `${GH}/XAI-last-phase`,
    extraLinks: [
      { label: "Phase 2 repo", href: `${GH}/XAI-project-phase-2` },
      { label: "Final report (PDF)", href: `${GH}/XAI-project-phase-2/blob/HEAD/Final_Report.pdf` },
    ],
    date: "2026",
    team: "Team project",
    featured: true,
    visual: "xai",
  },
  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    tagline: "Catching rare fraud in highly imbalanced transaction data.",
    summary:
      "A two-phase project on heavily imbalanced card transactions: under-sampling with KNN and Logistic Regression first, then SMOTE with a tuned Random Forest evaluated on the full, imbalanced test set.",
    problem:
      "Fraud is a tiny fraction of transactions, so plain accuracy is misleading. The model must catch fraud (recall) without flooding analysts with false alarms (precision).",
    contribution:
      "Built the full pipeline: preprocessing, resampling strategies, model training and tuning, evaluation and visualisation.",
    features: [
      "Phase 1: random under-sampling, KNN (several k) and Logistic Regression, precision-recall curves",
      "Phase 2: SMOTE over-sampling on scaled features, tuned Random Forest, ROC analysis",
      "Evaluation with confusion matrices and per-class classification reports",
      "Fraud patterns visualised with heatmaps, boxplots and scatter plots",
    ],
    dataset: "Card transactions with PCA-anonymised features (V1–V28), Time and Amount. Fraud is a very small minority class.",
    metrics: [
      { label: "ROC-AUC (Random Forest + SMOTE)", value: "0.98" },
      { label: "Fraud precision / recall", value: "0.90 / 0.79", note: "imbalanced test set, 56,746 rows" },
      { label: "KNN (k=1), balanced sample", value: "93%", note: "accuracy" },
    ],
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
    summary:
      "Predicts revenue from product sales records. Six tuned regression pipelines are compared, and a Streamlit app provides an analytics dashboard and a live prediction page where you choose the model.",
    problem:
      "Teams need to estimate revenue from sales activity, and to see which modelling approach is reliable enough to trust.",
    contribution:
      "Built the cleaning, training and tuning of all six models, the saved pipelines, and the Streamlit dashboard and prediction pages.",
    features: [
      "CART, Random Forest, Linear Regression, SVM, KNN and XGBoost pipelines with StandardScaler and tuned hyper-parameters",
      "Train/test R² and MAE stored in metrics.json and shown in the app",
      "Dashboard page with 6 key visualisations (revenue and units-sold distributions, sales-method breakdowns…)",
      "Prediction page: pick a model, enter features, get a revenue estimate",
    ],
    dataset: "Product sales records (revenue, units sold, sales method and more), cleaned into clean_sales_data.csv.",
    metrics: [
      { label: "Best test R²", value: "0.987", note: "RF / XGBoost / CART" },
      { label: "Best test MAE", value: "2.11", note: "SVM" },
      { label: "Linear baseline R²", value: "0.972" },
    ],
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
    summary:
      "A from-scratch search engine over a document collection: text preprocessing, an inverted index, TF-IDF ranking and semantic query expansion using contextual embeddings.",
    problem:
      "Keyword search misses relevant documents that use different wording. Query expansion with embeddings recovers them.",
    contribution: "Designed and implemented the preprocessing, indexing, ranking and query-expansion components.",
    features: [
      "Tokenisation, stop-word removal and stemming",
      "Inverted index for fast lookup",
      "TF-IDF ranking of results",
      "Query expansion with ELMo and BERT embeddings",
    ],
    tech: ["Python", "NLP", "TF-IDF", "BERT", "ELMo", "Information Retrieval"],
    categories: ["NLP"],
    // TODO: add the GitHub link once the repo is public
    featured: true,
    visual: "search",
  },
  {
    slug: "word-search-optimization",
    title: "Word Search Optimization",
    tagline: "Seven search strategies, from exact match to fuzzy.",
    summary:
      "Algorithms for efficient word search across scenarios: single word, multiple words, partial words, wildcards, fuzzy matching, regular expressions and misspelled words.",
    problem: "Different search needs call for different algorithms; one naive scan is slow and brittle.",
    contribution: "Designed and implemented the search algorithms for each scenario.",
    features: [
      "Single, multi-word and partial-word search",
      "Wildcard and regular-expression queries",
      "Fuzzy matching and misspelling tolerance",
    ],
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
    contribution: "Built the UI and the SQL data layer.",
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
    summary: "A Windows application for restaurant management built with C# and WinForms, with a SQL database for storage.",
    problem: "Manage restaurant data in one place instead of on paper.",
    contribution: "Designed and implemented the application and database.",
    features: ["WinForms desktop UI", "SQL database storage", "Restaurant data management"],
    tech: ["C#", ".NET", "WinForms", "SQL"],
    categories: ["Software Engineering"],
    featured: false,
    visual: "desktop",
  },
];
