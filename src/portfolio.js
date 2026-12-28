export const about = {
  intro:
    "I moved from India to New York City in 2024, and I’ve loved living here ever since.",
  stops: [
    {
      place: "NYC",
      title: "One city, so many stops.",
      detail:
        "One of my favorite things about New York is that there’s always somewhere new to explore. What’s your favorite spot in the city?",
      invitation: "Send me your pick.",
    },
    {
      place: "Away",
      title: "Swimsuit packed? Let’s go.",
      detail:
        "I love swimming and traveling. My idea of a great day is exploring a place I’ve never been and finding time for a swim.",
    },
    {
      place: "AI",
      title: "Wait, can AI do that too?",
      detail:
        "I love how many different things AI can do. Half the fun for me is trying out an idea, changing one little thing, and seeing what happens.",
    },
  ],
};

export const projects = [
  {
    id: "transit",
    period: "01 / SEPT 2025 – MAY 2026",
    title: "NYC Transit Hub",
    summary:
      "I built a dashboard that turns live MTA data into delay updates across more than 400 routes in New York City.",
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "GTFS Realtime",
      "Mapbox GL",
      "React Router",
    ],
    details:
      "The dashboard connects a network-wide service overview to individual subway lines. A rider can start with a delay alert, narrow the map to the trains they care about and check upcoming arrivals.",
    flow: [
      [
        "Read the feeds",
        "The Node.js server reads MTA service data using GTFS Realtime bindings.",
      ],
      [
        "Connect the views",
        "Express supplies transit updates to the React interface. Separate views cover system status, alerts and individual lines.",
      ],
      [
        "Plan a trip",
        "Riders can search the map, filter train lines and check arrival information while planning a journey.",
      ],
    ],
    sections: [
      [
        "A rider’s morning commute",
        "Imagine you’re about to leave for work and see a service disruption. You can open the affected line, check arrivals and use the trip planner to explore another way to get there.",
      ],
      [
        "What I built",
        "I worked across the dashboard and its data layer. The backend handles the transit feed, while the TypeScript frontend presents the same network through a map, a line picker and a list of alerts. That gives riders several ways to find the update that matters to their trip.",
      ],
    ],
  },
  {
    id: "med",
    period: "02 / JAN – MAY 2025",
    title: "MedAI",
    summary:
      "I built training and evaluation pipelines for a diagnostic platform. Tracking experiments in MLflow improved workflow efficiency by 20%.",
    technologies: [
      "MLflow",
      "Predictive modeling",
      "Training pipelines",
      "Model evaluation",
      "Experiment tracking",
    ],
    details:
      "MedAI was an academic project on predictive modeling for diagnosis. With five or more models to evaluate, the challenge was keeping each experiment connected to its results as training runs accumulated.",
    flow: [
      [
        "Train",
        "Run a candidate model through the training pipeline. Each training run represents a separate experiment.",
      ],
      [
        "Evaluate",
        "Use the evaluation pipeline to measure the trained model’s performance and associate the results with that run.",
      ],
      [
        "Compare",
        "Open the tracked runs in MLflow to review results across models and decide which experiments deserve a closer look.",
      ],
    ],
    sections: [
      [
        "Why track individual runs?",
        "A model can go through several rounds of training. If two runs produce different results, the model name alone won’t tell you which one you’re looking at. MLflow keeps each run distinct so you can return to a specific result.",
      ],
      [
        "What improved",
        "I brought training, evaluation and experiment tracking into one workflow. The project recorded a 20% improvement in workflow efficiency. That figure measures the experiment process, not diagnostic accuracy.",
      ],
    ],
  },
  {
    id: "krishi",
    title: "Krishi Junction",
    period: "03 / APR – JUN 2023",
    summary:
      "I built a smart farming app that helped over 200 users choose crops and fertilizers based on local conditions.",
    technologies: [
      "React Native",
      "Firebase",
      "Machine learning",
      "Predictive modeling",
    ],
    details:
      "The same crop may be a good fit in one location and a poor fit in another. I incorporated weather and location data into the recommendation models so their predictions reflected local growing conditions.",
    flow: [
      [
        "Local conditions",
        "Use weather and location data to describe the growing environment.",
      ],
      [
        "Recommendations",
        "Apply machine learning models to recommend crops and fertilizers for those conditions.",
      ],
      [
        "Mobile app",
        "Present recommendations to users through a React Native app backed by Firebase.",
      ],
    ],
    sections: [
      [
        "What I built",
        "I developed the prediction models and the mobile interface, taking the project from agricultural data to recommendations people could access on their phones.",
      ],
      [
        "Results",
        "Adding weather and location data improved prediction accuracy by 25%. Krishi Junction earned first runner-up at the 2023 Solving for India Hackathon.",
      ],
    ],
  },
  {
    id: "payerflow",
    title: "PayerFlowAI",
    period: "04 / WORKING PROTOTYPE",
    summary:
      "I built a prototype that compares insurance information from a simulated payer portal and phone call, then flags discrepancies for review.",
    technologies: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "SQLite",
    ],
    details:
      "Two sources can give different answers about the same coverage question. PayerFlowAI keeps those answers separate until a validation step compares them.",
    flow: [
      [
        "Gather",
        "Use a mock patient scenario to simulate a portal lookup and a phone call.",
      ],
      [
        "Validate",
        "Compare the extracted information and flag disagreements between the two sources.",
      ],
      [
        "Review",
        "Generate a provider summary and send unresolved cases to a review queue.",
      ],
    ],
    sections: [
      [
        "Behind the interface",
        "The React and TypeScript frontend connects to a Python API built with FastAPI. SQLAlchemy and SQLite store the verification history so earlier runs can be reviewed.",
      ],
      [
        "Prototype scope",
        "The project uses simulated scenarios to explore how a verification workflow could handle conflicting information. It does not make live calls to insurers.",
      ],
    ],
  },
  {
    id: "healops",
    title: "HealOps AI",
    period: "05 / DESIGN IN PROGRESS",
    summary:
      "I’m designing a recovery system for failed data pipelines that distinguishes safe retries from changes that need an engineer’s approval.",
    technologies: [
      "Data validation",
      "Failure diagnosis",
      "Risk assessment",
      "Workflow automation",
      "Audit logging",
    ],
    details:
      "A temporary database outage and a missing column can both stop a pipeline. Retrying might resolve the first failure, while the second calls for a closer look at the input data.",
    flow: [
      [
        "Detect",
        "Capture the failed step, input changes and diagnostic context.",
      ],
      [
        "Diagnose",
        "Identify likely causes and assess the risk of each possible recovery action.",
      ],
      [
        "Recover or escalate",
        "Retry approved low-risk actions and send ambiguous failures to an engineer.",
      ],
    ],
    sections: [
      [
        "Scenarios in the design",
        "I’m exploring schema changes, invalid data types, missing values, duplicates, corrupted files and temporary database failures.",
      ],
      [
        "Keeping recovery traceable",
        "The design calls for recording each failure, proposed fix and retry so an engineer can review what happened before deciding on the next step.",
      ],
    ],
  },
];
export const publication = {
  id: "sentiment",
  title: "LLM-Based Sentiment Analysis",
  period: "06 / IEEE ICSCNA · 2023",
  summary: "I evaluated how transformer models classify sentiment in tweets.",
  details:
    "How much can a language model infer from a single tweet? I studied how transformer models classify the attitude expressed in short posts, where a few words can change the meaning of the entire sentence.",
  technologies: [
    "Transformers",
    "Large language models",
    "Natural language processing",
    "Sentiment classification",
    "Model evaluation",
  ],
  flow: [
    [
      "Read the tweet",
      "Start with a short post. The surrounding words provide context for interpreting individual terms.",
    ],
    [
      "Predict sentiment",
      "Use a transformer model to assign a sentiment label to the post as a whole.",
    ],
    [
      "Compare predictions",
      "Evaluate the predictions against the expected labels to compare how the models handle the classification task.",
    ],
  ],
  sections: [
    [
      "Why context matters",
      "Consider two example posts: “Great, the train is here” and “Great, another delay.” Both start with the same positive word, but the second can express frustration. This illustrates why sentiment classification needs to account for the rest of the sentence.",
    ],
    [
      "Publication",
      "An Imperial Analysis of Large Language Models for Automated Tweet Sentiment Prediction. Published at the 2023 International Conference on Sustainable Communication Networks and Application (ICSCNA).",
    ],
    [
      "Authors",
      "Shivam Akhouri, Vidhi Ajbani, Ritika Lakshminarayanan, Trilok Nath Pandey, Meher Shrishti Nigam and Sudhansu Shekhar Patra.",
    ],
  ],
  linkLabel: "Read paper on IEEE",
  url: "https://doi.org/10.1109/ICSCNA58489.2023.10370253",
};
export const jobs = [
  {
    period: "OCT 2026 – PRESENT",
    id: "surya-ai",
    title: "AI Engineer",
    shortTitle: "AI",
    company: "Surya Insurance Company",
    location: "New York, NY",
    description:
      "I’m extending the broker portal I worked on as an intern and building AI tools for claims staff and customers.",
    highlights: [
      "Automating document processing and underwriting checks so brokers’ submissions can move forward or be flagged for review.",
      "Developing AI-assisted scheduling for personal injury protection (PIP) claims, including checks for duplicate claims and prescription information.",
      "Building a chatbot for the company’s main portal to help visitors find insurance information and get answers to common questions.",
    ],
    stackLabel: "AI applications",
    technologies: [
      "Document processing",
      "Workflow automation",
      "Conversational AI",
    ],
  },
  {
    period: "SEPT 2025 – MAY 2026",
    id: "surya-internship",
    title: "Software Engineering Intern",
    shortTitle: "Intern",
    company: "Surya Insurance Company",
    location: "New York, NY",
    description:
      "I built a broker portal that turned incoming emails and attachments into structured insurance submissions.",
    highlights: [
      "Used OpenClaw, ChatGPT and Python to extract submission details, check underwriting guidelines and route exceptions to human reviewers.",
      "Tracked each submission’s progress so interrupted workflows could resume from the last completed step.",
      "Built React and TypeScript dashboards for underwriting, claims, risk, payments and application status. Connected them to Express REST APIs and MongoDB.",
      "Reduced manual reporting effort by 25% by preparing policy and claims data with Python and SQL.",
    ],
    stackLabel: "Tech stack",
    technologies: [
      "Python",
      "OpenClaw",
      "ChatGPT",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "SQL",
    ],
  },
  {
    period: "MAY 2025 – MAY 2026",
    id: "nyu-assistant",
    title: "Graduate Assistant",
    shortTitle: "NYU",
    company: "New York University",
    location: "New York, NY",
    description:
      "I managed event data and automated reporting for 10+ university events with over 1,000 attendees.",
    highlights: [
      "Built structured datasets and maintained a central record of event schedules and resource needs.",
      "Prepared reporting summaries for event organizers so they could coordinate schedules, allocate resources and keep stakeholders informed.",
      "Improved coordination efficiency by 15% through automated reporting and centralized records.",
    ],
    stackLabel: "Data & reporting methods",
    technologies: [
      "Structured datasets",
      "Report automation",
      "Records management",
    ],
  },
  {
    period: "MAY 2023 – JUL 2023",
    id: "jay-chemicals",
    title: "Data Analytics Intern",
    shortTitle: "Data",
    company: "Jay Chemicals",
    location: "Gujarat, India",
    description:
      "I analyzed over a million production records to identify operational trends and anomalies.",
    highlights: [
      "Built 6+ Tableau dashboards to help managers track production performance.",
      "Reduced manual reporting work by 20% by optimizing SQL queries and automating reports with Python.",
    ],
    stackLabel: "Tech stack",
    technologies: ["Python", "SQL", "Tableau"],
  },
  {
    period: "MAY 2022 – JUL 2022",
    id: "web-internship",
    title: "Web Development Intern",
    company: "Sandhya Organics",
    description:
      "At Sandhya Organics, I put my web development coursework at VIT into practice, focusing on how page structure, styling and navigation work together.",
    shortTitle: "Web",
    stackLabel: "Web fundamentals",
    technologies: ["Page structure", "Layout & styling", "Website navigation"],
  },
];
export const skills = [
  {
    title: "Languages",
    icon: "M8 6l-6 6 6 6M16 6l6 6-6 6M14 3l-4 18",
    items: ["Python", "C++", "Java", "SQL", "TypeScript", "JavaScript"],
  },
  {
    title: "AI & machine learning",
    icon: "M12 2Q12 12 2 12Q12 12 12 22Q12 12 22 12Q12 12 12 2ZM20 2v5M17.5 4.5h5",
    items: [
      "LLM applications",
      "NLP",
      "Transformers",
      "PyTorch",
      "TensorFlow",
      "scikit-learn",
      "Pandas",
      "NumPy",
      "MLflow",
    ],
  },
  {
    title: "Software & data",
    icon: "M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",
    items: [
      "React",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Firebase",
    ],
  },
  {
    title: "Tools & methods",
    icon: "M3 7h5m4 0h9M3 17h9m4 0h5M8 4h4v6H8zM12 14h4v6h-4z",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "Kubernetes",
      "Linux",
      "Postman",
      "OpenClaw",
      "MLOps",
      "Model evaluation",
      "OOP",
    ],
  },
];

export const milestones = [
  {
    category: "Leadership",
    entries: [
      {
        name: "Android Club",
        role: "Vice President · 2021–2024",
        description:
          "From 2021 to 2024, I led technical workshops and hackathons for more than 1,000 participants. The two formats gave students different ways to learn. Workshops offered time to explore a tool step by step, while hackathons challenged teams to put those skills to work on a project.",
      },
      {
        name: "Vibrance",
        role: "Committee Head · 2023",
        description:
          "I coordinated 100 volunteers for Vibrance, a cultural festival that drew more than 13,000 attendees. My role was to help the volunteers work as one team, so each person understood where their contribution fit into the larger event.",
      },
      {
        name: "Trekking Club",
        role: "Report Team Head",
        description:
          "I led the team that turned our club?s treks and activities into written reports. Our job was to bring the details of each outing together in one place so members could look back on what the club had done.",
      },
    ],
  },
  {
    category: "Hackathon awards",
    entries: [
      {
        name: "Solving for India Hackathon",
        role: "First runner-up · 2023",
        description:
          "I built Krishi Junction, a smart farming app that helped over 200 users choose crops and fertilizers. I developed the mobile app with React Native and Firebase. Adding local weather and location data to the machine learning models improved prediction accuracy by 25%.",
      },
      {
        name: "Rakuten Hackathon",
        role: "Finalist",
        description:
          "I reached the finals of the Rakuten Hackathon. The challenge of a timed build is deciding what matters most, which parts of an idea to develop first and how to make the result easy to understand.",
      },
    ],
  },
  {
    category: "Community service",
    entries: [
      {
        name: "Vapi Sindhi Association",
        role: "Community volunteer",
        description:
          "I helped organize cultural events that brought the community together to celebrate and promote Sindhi culture.",
      },
      {
        name: "Blood Bank",
        role: "Volunteer",
        description:
          "I volunteered at a blood bank as part of my community service.",
      },
    ],
  },
];
