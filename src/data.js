export const sections = [
  { id: "all", label: "All" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Day-to-day" },
  { id: "projects", label: "Projects" },
  { id: "freelance", label: "Freelance" },
  { id: "selection", label: "Selection" },
  { id: "roadmap", label: "Roadmap" },
];

export const roles = [
  {
    id: "analyst",
    name: "Data Analyst",
    shortName: "Analyst",
    accent: "mint",
    tagline: "Explain what happened, why it happened, and what the team should watch next.",
    summary:
      "Best first job target for most beginners. You work with SQL, Excel, dashboards, business metrics, and clear explanations.",
    quickPath: [
      "SQL joins, grouping, CTEs, and window functions",
      "Excel or Google Sheets reporting, pivot tables, and Power Query",
      "Power BI or Tableau dashboards with clean KPI definitions",
      "Basic Python, pandas, statistics, and business storytelling",
    ],
    dayToDay: [
      "Write SQL queries to answer business questions from production or warehouse tables.",
      "Clean CSV, spreadsheet, and database exports so reports do not mislead people.",
      "Build recurring dashboards for revenue, conversion, churn, retention, inventory, or operations.",
      "Investigate metric changes and explain drivers to managers or product teams.",
      "Present recommendations in plain language, with caveats and assumptions visible.",
    ],
    examples: [
      {
        title: "Sales Performance Dashboard",
        detail:
          "Build a Power BI dashboard showing revenue, profit, top products, regional performance, month-over-month growth, and salesperson contribution.",
      },
      {
        title: "Marketing Campaign Review",
        detail:
          "Compare spend, clicks, conversion rate, CAC, ROAS, and revenue by campaign, then recommend which campaign to pause or scale.",
      },
      {
        title: "Customer Churn Report",
        detail:
          "Identify which customer groups are leaving, what usage patterns appear before churn, and which interventions should be tested.",
      },
    ],
    interviewFocus: [
      "SQL joins, aggregation, date logic, and window functions",
      "Dashboard design and KPI interpretation",
      "Excel or Power BI practical tasks",
      "Explaining an insight clearly to a non-technical stakeholder",
    ],
  },
  {
    id: "scientist",
    name: "Data Scientist",
    shortName: "Scientist",
    accent: "lavender",
    tagline: "Predict outcomes, run experiments, and turn uncertainty into better decisions.",
    summary:
      "A stronger fit after you already know analysis basics. You add statistics, experimentation, machine learning, and deeper Python.",
    quickPath: [
      "Strong SQL, Python, pandas, NumPy, visualization, and statistics",
      "Machine learning with scikit-learn, XGBoost or LightGBM, and model evaluation",
      "A/B testing, experiment design, confidence intervals, and business metrics",
      "Clear project writeups that include limitations and business impact",
    ],
    dayToDay: [
      "Translate business problems into prediction, experimentation, or optimization tasks.",
      "Explore data, diagnose quality issues, and create features for modeling.",
      "Train and evaluate models with correct metrics and careful validation.",
      "Run A/B tests or causal analyses to separate real lift from noise.",
      "Share results with product, marketing, finance, or operations teams.",
    ],
    examples: [
      {
        title: "Churn Prediction Model",
        detail:
          "Predict which users are likely to cancel, rank risk factors, and recommend a retention campaign for the highest-risk segments.",
      },
      {
        title: "Demand Forecasting",
        detail:
          "Forecast product demand for the next 30 days so the business can reduce stockouts, overstock, and emergency purchasing.",
      },
      {
        title: "A/B Test Analysis",
        detail:
          "Analyze whether a new checkout flow improved conversion, estimate confidence intervals, and recommend ship, iterate, or stop.",
      },
    ],
    interviewFocus: [
      "SQL and Python data manipulation",
      "Statistics, A/B testing, and experimental design",
      "Model selection, leakage, validation, and evaluation metrics",
      "Explaining tradeoffs between accuracy, interpretability, and business value",
    ],
  },
  {
    id: "engineer",
    name: "Machine Learning Engineer",
    shortName: "ML Engineer",
    accent: "sky",
    tagline: "Turn models into reliable software systems that run, scale, and keep working.",
    summary:
      "The most engineering-heavy path. You need ML knowledge plus production software, APIs, Docker, cloud, monitoring, and reliability habits.",
    quickPath: [
      "Strong Python, software engineering, Git, testing, and APIs",
      "ML fundamentals plus PyTorch or TensorFlow for deep learning work",
      "Docker, FastAPI, CI/CD, cloud basics, and model serving",
      "Monitoring for latency, errors, data drift, and model performance decay",
    ],
    dayToDay: [
      "Build model training, evaluation, and inference pipelines.",
      "Serve models through APIs, batch jobs, or streaming systems.",
      "Package code with Docker and deploy through cloud or platform tooling.",
      "Monitor production models for latency, failures, drift, and stale features.",
      "Collaborate with data scientists, data engineers, backend engineers, and product teams.",
    ],
    examples: [
      {
        title: "Fraud Detection API",
        detail:
          "Deploy a model that scores transactions in real time, logs decisions, and meets strict latency and reliability requirements.",
      },
      {
        title: "Recommendation Pipeline",
        detail:
          "Build a system that generates and refreshes personalized product, video, or article recommendations for each user.",
      },
      {
        title: "Document Classifier",
        detail:
          "Train and deploy an NLP model that classifies invoices, resumes, tickets, or support messages into useful workflow categories.",
      },
    ],
    interviewFocus: [
      "Python coding, testing, and API design",
      "ML fundamentals and deep learning framework knowledge",
      "System design for training, serving, monitoring, and rollback",
      "Cloud, Docker, CI/CD, logging, and production debugging",
    ],
  },
];

export const skillGroups = [
  {
    id: "sql",
    title: "SQL",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Non-negotiable",
    summary:
      "The fastest way to become useful with real business data. You should be able to answer questions directly from raw tables.",
    topics: [
      "SELECT, WHERE, ORDER BY, LIMIT",
      "GROUP BY, HAVING, COUNT, SUM, AVG, MIN, MAX",
      "CASE WHEN for categories and conditional metrics",
      "INNER, LEFT, RIGHT, FULL, and self joins",
      "Subqueries, correlated subqueries, and CTEs with WITH",
      "Window functions: ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD, SUM OVER, AVG OVER",
      "Date logic for daily, weekly, monthly, cohort, and rolling-period analysis",
      "NULL handling with COALESCE and NULLIF",
      "UNION, UNION ALL, INTERSECT, and EXCEPT",
      "Primary keys, foreign keys, normalization, fact tables, dimension tables, and star schemas",
      "Query performance basics: indexes, explain plans, filtering early, and avoiding unnecessary joins",
    ],
    practice:
      "Solve business questions from raw tables: revenue by month, repeat purchase rate, churn by cohort, top products, funnel conversion, and rolling averages.",
  },
  {
    id: "excel",
    title: "Excel and Google Sheets",
    section: "skills",
    roles: ["analyst", "scientist"],
    level: "Job-ready analyst core",
    summary:
      "Still everywhere in real companies. Many urgent business questions arrive as messy spreadsheets.",
    topics: [
      "Pivot tables, pivot charts, slicers, and conditional formatting",
      "XLOOKUP, INDEX-MATCH, SUMIFS, COUNTIFS, AVERAGEIFS",
      "Text, date, lookup, and logical functions",
      "Power Query for cleaning and repeatable transformations",
      "Power Pivot and basic data models",
      "Data validation, duplicate handling, blanks, and inconsistent categories",
      "Spreadsheet dashboard layout and clean executive summaries",
    ],
    practice:
      "Turn a messy CSV into a clean workbook with summary tables, charts, filters, and a short recommendation.",
  },
  {
    id: "python",
    title: "Python",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Core technical language",
    summary:
      "Python is the common language for automation, analysis, machine learning, and production ML systems.",
    topics: [
      "Variables, strings, lists, dictionaries, tuples, and sets",
      "Loops, conditionals, functions, comprehensions, and modules",
      "CSV, JSON, Excel, and API data with requests",
      "Virtual environments with venv or conda",
      "Jupyter notebooks and reusable .py scripts",
      "Error handling, logging basics, and regular expressions",
      "Datetime handling, file paths, and simple command-line scripts",
      "Object-oriented programming basics for production code readability",
    ],
    practice:
      "Automate a repeated weekly report: fetch data, clean it, calculate metrics, export a file, and log what happened.",
  },
  {
    id: "numpy",
    title: "NumPy",
    section: "skills",
    roles: ["scientist", "engineer"],
    level: "Numerical foundation",
    summary:
      "NumPy teaches the array thinking behind pandas, scikit-learn, PyTorch, and TensorFlow.",
    topics: [
      "Arrays, shapes, dtypes, indexing, slicing, and boolean masks",
      "Vectorized operations and broadcasting",
      "Aggregations: mean, median, standard deviation, sum, min, max",
      "Random number generation and reproducible seeds",
      "Linear algebra basics: dot product, matrix multiplication, norms",
      "Performance differences between Python loops and vectorized code",
    ],
    practice:
      "Recreate basic statistics and simple model calculations with arrays so tensor and ML code feels less mysterious.",
  },
  {
    id: "pandas",
    title: "pandas",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Daily data workhorse",
    summary:
      "The practical bridge between raw files, SQL outputs, exploration, modeling, and dashboard-ready tables.",
    topics: [
      "Series, DataFrame, indexes, dtypes, and memory awareness",
      "Read and write CSV, Excel, JSON, SQL, and Parquet",
      "loc, iloc, filtering, sorting, assigning, and renaming",
      "Missing values with isna, fillna, dropna, and imputation choices",
      "String operations with .str and datetime operations with .dt",
      "groupby, agg, transform, filter, and method chaining",
      "merge, join, concat, pivot_table, melt, stack, and unstack",
      "Time series: resampling, rolling windows, shifts, and lag features",
      "Avoiding slow apply when vectorized operations are available",
    ],
    practice:
      "Clean raw transaction data, create customer-level features, summarize by cohort, visualize trends, and export a model-ready table.",
  },
  {
    id: "visualization",
    title: "Visualization and BI",
    section: "skills",
    roles: ["analyst", "scientist"],
    level: "Decision communication",
    summary:
      "Good visuals make the decision obvious without making the data dishonest.",
    topics: [
      "Matplotlib, Seaborn, Plotly, Power BI, Tableau, or Looker",
      "Choosing line, bar, scatter, histogram, heatmap, map, or KPI card charts",
      "Dashboard layout, hierarchy, filters, drill-throughs, and readable labels",
      "Power Query, relationships, DAX measures, CALCULATE, and filter context",
      "Avoiding misleading axes, unclear denominators, and decorative chart clutter",
      "Color accessibility, annotations, and short insight writing",
    ],
    practice:
      "Build a dashboard that a manager can use in under one minute to find the problem, understand the driver, and pick a next action.",
  },
  {
    id: "statistics",
    title: "Statistics",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Truth filter",
    summary:
      "Statistics protects you from confident but wrong conclusions.",
    topics: [
      "Mean, median, mode, variance, standard deviation, percentiles, and outliers",
      "Probability basics and common distributions: normal, binomial, Poisson",
      "Sampling, bias, confounding, seasonality, and correlation versus causation",
      "Confidence intervals, hypothesis testing, p-values, power, Type I and Type II errors",
      "Linear regression, logistic regression, and model assumptions",
      "A/B testing, experiment design, guardrail metrics, and practical significance",
      "Bayesian thinking basics for uncertainty and decision-making",
    ],
    practice:
      "Analyze an experiment and decide whether the business should ship the change, run longer, segment the result, or reject it.",
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    section: "skills",
    roles: ["scientist", "engineer"],
    level: "Prediction engine",
    summary:
      "The goal is not to train a fancy model. The goal is to improve a decision with reliable predictions.",
    topics: [
      "Supervised, unsupervised, and semi-supervised learning",
      "Train, validation, and test splits; cross-validation; data leakage",
      "Regression, classification, clustering, anomaly detection, time series, and recommendation basics",
      "Feature engineering, scaling, normalization, encoding, and missing-value imputation",
      "Linear models, trees, random forests, gradient boosting, XGBoost, LightGBM, CatBoost, SVM, KNN",
      "Metrics: accuracy, precision, recall, F1, ROC-AUC, PR-AUC, RMSE, MAE, MAPE, R2, log loss",
      "Overfitting, underfitting, regularization, hyperparameter tuning, and error analysis",
      "Interpretability with permutation importance, SHAP, and partial dependence",
    ],
    practice:
      "Build a model, compare baselines, explain failure cases, and translate model performance into money, time, risk, or customer impact.",
  },
  {
    id: "scikit-learn",
    title: "scikit-learn",
    section: "skills",
    roles: ["scientist", "engineer"],
    level: "Classical ML toolkit",
    summary:
      "The safest place to learn end-to-end machine learning pipelines before deep learning.",
    topics: [
      "train_test_split, cross_val_score, GridSearchCV, and RandomizedSearchCV",
      "Pipeline and ColumnTransformer for repeatable preprocessing",
      "StandardScaler, OneHotEncoder, imputers, encoders, and feature unions",
      "LinearRegression, LogisticRegression, tree models, forests, boosting, clustering, and PCA",
      "Metrics, confusion matrices, calibration, ROC curves, and precision-recall curves",
      "Saving models with joblib and writing reproducible notebooks",
    ],
    practice:
      "Create one pipeline that accepts raw mixed-type data, preprocesses it, trains a model, evaluates it, and saves the final artifact.",
  },
  {
    id: "pytorch",
    title: "PyTorch",
    section: "skills",
    roles: ["engineer", "scientist"],
    level: "Deep learning builder",
    summary:
      "Useful for deep learning, NLP, computer vision, fine-tuning, and ML engineering roles.",
    topics: [
      "Tensors, shapes, devices, GPU usage, and autograd",
      "nn.Module, layers, losses, optimizers, schedulers, and training loops",
      "Dataset, DataLoader, batching, shuffling, and transforms",
      "Checkpoints, inference mode, saving, loading, and reproducible training",
      "CNN basics, sequence models, Transformers, and transfer learning",
      "Mixed precision, gradient clipping, and performance-aware inference",
    ],
    practice:
      "Fine-tune a model, track validation metrics, save the best checkpoint, and write a clean inference script.",
  },
  {
    id: "tensorflow",
    title: "TensorFlow and Keras",
    section: "skills",
    roles: ["engineer", "scientist"],
    level: "Deep learning alternative",
    summary:
      "Still common in companies that standardize around TensorFlow serving and Keras workflows.",
    topics: [
      "Keras Sequential API, Functional API, layers, losses, optimizers, and metrics",
      "compile, fit, evaluate, predict, callbacks, checkpoints, and TensorBoard",
      "tf.data pipelines, batching, prefetching, and basic performance habits",
      "Transfer learning, saved models, export formats, and serving basics",
      "Distributed training awareness and production constraints",
    ],
    practice:
      "Build, train, save, and reload a model that can be served for prediction outside the notebook.",
  },
  {
    id: "data-engineering",
    title: "Data Engineering Basics",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Real-world data survival",
    summary:
      "Great analysts and scientists understand how data is created, moved, stored, refreshed, and broken.",
    topics: [
      "ETL versus ELT, APIs, JSON, CSV, Parquet, and warehouse tables",
      "PostgreSQL, BigQuery, Snowflake, Redshift, and basic warehouse design",
      "dbt models, tests, documentation, and analytics engineering habits",
      "Airflow-style scheduling, batch jobs, retries, and failure alerts",
      "Spark basics, partitioning, and large-file thinking",
      "Data validation, lineage, freshness, schema changes, and quality checks",
      "Batch versus streaming, Kafka awareness, and when not to over-engineer",
    ],
    practice:
      "Create a repeatable pipeline that pulls data, validates it, transforms it, and writes a clean analytics table.",
  },
  {
    id: "mlops",
    title: "MLOps and Production ML",
    section: "skills",
    roles: ["engineer", "scientist"],
    level: "Production reliability",
    summary:
      "The difference between a notebook model and a system a company can trust.",
    topics: [
      "Git, GitHub, clean Python packages, pytest, Docker, and FastAPI",
      "REST APIs, batch inference, model registries, and model versioning",
      "MLflow or Weights and Biases for experiment tracking",
      "Cloud basics on AWS, GCP, or Azure",
      "CI/CD, environment variables, secrets, logging, and observability",
      "Feature stores, data drift, concept drift, latency, rollback, and monitoring",
      "Shadow deployments, canary launches, and A/B testing model changes",
    ],
    practice:
      "Deploy a trained model behind an API, log predictions, monitor latency and errors, and document rollback steps.",
  },
  {
    id: "llm",
    title: "LLMs and Generative AI",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Modern leverage",
    summary:
      "Useful when paired with strong fundamentals. The best use cases are grounded in data, documents, evaluation, and workflow value.",
    topics: [
      "Prompt design, structured outputs, tool use, and cost awareness",
      "Embeddings, semantic search, vector databases, and retrieval",
      "RAG: chunking, indexing, retrieval quality, citations, and answer evaluation",
      "Fine-tuning basics, when not to fine-tune, and privacy boundaries",
      "Hallucination risk, test sets, human review, and safe deployment habits",
      "Document QA, ticket routing, summarization, extraction, and internal copilots",
    ],
    practice:
      "Build a small document Q&A app, evaluate answer quality on known questions, and document failure cases clearly.",
  },
  {
    id: "communication",
    title: "Communication and Business Thinking",
    section: "skills",
    roles: ["analyst", "scientist", "engineer"],
    level: "Career multiplier",
    summary:
      "The person who connects data to decisions becomes useful faster than the person who only knows tools.",
    topics: [
      "Asking sharp business questions and defining success metrics",
      "Explaining uncertainty, assumptions, caveats, and missing data",
      "Writing executive summaries and decision-oriented recommendations",
      "Connecting analysis to revenue, risk, cost, time, quality, or customer experience",
      "Presenting simply to non-technical people without hiding the important details",
      "Saying when the data does not support the conclusion",
    ],
    practice:
      "For every project, write a one-page memo with the decision, evidence, recommendation, risks, and next step.",
  },
];

export const projectIdeas = [
  {
    title: "E-commerce Sales Command Center",
    roles: ["analyst"],
    section: "projects",
    summary:
      "SQL plus Power BI dashboard covering revenue, profit, repeat purchases, cohorts, top products, and regional performance.",
  },
  {
    title: "Marketing Experiment Review",
    roles: ["analyst", "scientist"],
    section: "projects",
    summary:
      "Analyze campaign performance, calculate conversion lift, test significance, and recommend where to spend next.",
  },
  {
    title: "Customer Churn Prediction",
    roles: ["scientist"],
    section: "projects",
    summary:
      "Create features from customer behavior, train a classifier, evaluate precision and recall, and propose retention actions.",
  },
  {
    title: "Demand Forecasting Notebook",
    roles: ["scientist"],
    section: "projects",
    summary:
      "Forecast demand with seasonality, holidays, promotions, and error analysis using MAE, RMSE, and business impact.",
  },
  {
    title: "Model Serving API",
    roles: ["engineer"],
    section: "projects",
    summary:
      "Train a model, serve it with FastAPI, package it with Docker, and add prediction logging plus health checks.",
  },
  {
    title: "RAG Document Assistant",
    roles: ["scientist", "engineer"],
    section: "projects",
    summary:
      "Index PDFs or notes, retrieve relevant chunks, answer questions with citations, and evaluate answer quality.",
  },
];

export const freelanceIdeas = [
  {
    title: "Power BI Sales Dashboard",
    roles: ["analyst"],
    section: "freelance",
    summary:
      "Clean client CSV or Excel files and deliver a dashboard with sales, profit, product, region, and monthly trends.",
  },
  {
    title: "SQL Report Automation",
    roles: ["analyst", "scientist"],
    section: "freelance",
    summary:
      "Replace manual weekly reporting with SQL queries, Python cleaning scripts, and exportable summaries.",
  },
  {
    title: "Business Data Cleanup",
    roles: ["analyst"],
    section: "freelance",
    summary:
      "Fix inconsistent categories, duplicates, missing values, and broken formulas so a client can trust their data.",
  },
  {
    title: "Prediction Prototype",
    roles: ["scientist"],
    section: "freelance",
    summary:
      "Build a proof of concept for churn, demand, lead scoring, fraud risk, or classification with clear limitations.",
  },
  {
    title: "ML API Deployment",
    roles: ["engineer"],
    section: "freelance",
    summary:
      "Package an existing model behind an API, add Docker support, and document how the client can run it.",
  },
  {
    title: "Company Document Chatbot",
    roles: ["scientist", "engineer"],
    section: "freelance",
    summary:
      "Create a small RAG assistant over internal documents, with privacy boundaries and quality checks.",
  },
];

export const selectionProcess = [
  {
    title: "Resume, LinkedIn, and Portfolio Screen",
    section: "selection",
    summary:
      "Recruiters look for role-matched tools, projects, internships, domain experience, GitHub work, dashboards, and readable case studies.",
  },
  {
    title: "Recruiter Call",
    section: "selection",
    summary:
      "Expect questions about background, salary range, availability, communication, and why this role fits your path.",
  },
  {
    title: "Technical Screen",
    section: "selection",
    summary:
      "Analysts see SQL and dashboard questions. Scientists see SQL, Python, statistics, and ML. ML engineers see Python, ML, APIs, and systems.",
  },
  {
    title: "Take-home or Case Study",
    section: "selection",
    summary:
      "You may receive messy data and need to clean it, analyze it, model it, visualize it, and explain a recommendation.",
  },
  {
    title: "Presentation and Business Round",
    section: "selection",
    summary:
      "You explain tradeoffs, metrics, assumptions, uncertainty, and business impact to technical and non-technical interviewers.",
  },
  {
    title: "Behavioral and Team Round",
    section: "selection",
    summary:
      "Interviewers check ambiguity handling, ownership, teamwork, learning habits, stakeholder communication, and deadline judgment.",
  },
];

export const roadmap = [
  "Excel or Google Sheets",
  "SQL",
  "Power BI or Tableau",
  "Python basics",
  "pandas and NumPy",
  "Statistics and visualization",
  "scikit-learn machine learning",
  "Portfolio projects and GitHub",
  "Cloud and data engineering basics",
  "PyTorch or TensorFlow",
  "MLOps and deployment",
  "LLMs, embeddings, and RAG",
];

export const resources = [
  { label: "pandas documentation", url: "https://pandas.pydata.org/docs/user_guide/" },
  { label: "NumPy documentation", url: "https://numpy.org/doc/stable/" },
  { label: "scikit-learn user guide", url: "https://scikit-learn.org/stable/user_guide.html" },
  { label: "PyTorch tutorials", url: "https://docs.pytorch.org/tutorials/" },
  { label: "TensorFlow tutorials", url: "https://www.tensorflow.org/tutorials" },
  { label: "PostgreSQL documentation", url: "https://www.postgresql.org/docs/current/" },
  { label: "Microsoft Power BI learning", url: "https://learn.microsoft.com/power-bi/" },
  { label: "O*NET Data Scientists", url: "https://www.onetonline.org/link/details/15-2051.00" },
  { label: "O*NET Business Intelligence Analysts", url: "https://www.onetonline.org/link/details/15-2051.01" },
  { label: "BLS Data Scientists", url: "https://www.bls.gov/ooh/math/data-scientists.htm" },
];
