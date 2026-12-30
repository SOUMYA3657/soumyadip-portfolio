window.PORTFOLIO = {
  "person": {
    "name": "Soumyadip Paria",
    "brand": "Soumyadip",
    "headline": "AI & ML Engineering Student",
    "intro": "I build AI tools that find answers in documents, turn hand gestures into clicks and forecast what kitchens need.",
    "location": "West Bengal, India",
    "email": "pariasoumyadip95@gmail.com",
    "github": "https://github.com/SOUMYA3657",
    "linkedin": "https://www.linkedin.com/in/soumyadip-paria-331072291/",
    "portrait": "assets/soumyadip.webp",
    "about": "I’m from Belda, West Bengal, and I study artificial intelligence and machine learning at Aditya University in Andhra Pradesh. I’m interested in the small decisions that determine whether an AI tool is useful.\nIn AirPoint, for instance, I noticed that a pinch can move the fingertip just as you click. Saving the cursor position before the pinch made more sense than treating every new camera frame as a new target.",
    "looking": "I’m looking for internships and entry-level roles in AI, machine learning and software engineering.",
    "resumeSummary": "B.Tech student in AI and machine learning with two internships in data science and software development. I build Python applications for retrieval, computer vision and backend systems."
  },
  "projects": [
    {
      "name": "SteadyHarbor",
      "category": "Generative AI",
      "summary": "Hybrid search for a reflection journal that links each suggestion to its source.",
      "tools": "FastAPI, BM25, MiniLM, Ollama",
      "problem": "A journal entry can use very different words from the reading that would help. Returning an unrelated result can be worse than returning nothing.",
      "approach": "I paired keyword search with sentence embeddings and kept the source visible. A local language model can suggest a follow-up question. If a generated question fails the checks, the app falls back to the reading.",
      "result": "In a small development set, the right passage surfaced for 10 of 10 relevant questions. The app declined all 3 unrelated prompts. These examples also informed tuning, so they cannot establish general accuracy.",
      "repo": "https://github.com/SOUMYA3657/steadyharbor",
      "evidence": "https://github.com/SOUMYA3657/steadyharbor/blob/main/docs/benchmark.json",
      "demo": "",
      "cover": "harbor"
    },
    {
      "name": "AirPoint",
      "category": "Computer vision",
      "summary": "A webcam mouse that keeps the cursor on target while your fingers pinch.",
      "tools": "Python, OpenCV, MediaPipe",
      "problem": "Closing your thumb and index finger shifts the fingertip. A cursor that follows every frame can miss a button at exactly the moment you click.",
      "approach": "I track hand landmarks, remember the position before a pinch and distinguish a short click from a held drag. You can calibrate the motion range to suit your reach.",
      "result": "Practice mode starts with the camera off and the pointer confined to the app. It lets you test clicks and drags before switching to desktop control on Windows.",
      "repo": "https://github.com/SOUMYA3657/AirPoint",
      "evidence": "https://github.com/SOUMYA3657/AirPoint/blob/main/TESTING.md",
      "demo": "",
      "cover": "hand"
    },
    {
      "name": "ShipScale",
      "category": "Backend",
      "summary": "An online store that keeps stock counts consistent during simultaneous checkouts.",
      "tools": "FastAPI, PostgreSQL, Redis, RabbitMQ, React",
      "problem": "What happens when a hundred checkout requests compete for the last five products? A separate stock check and update can oversell the same item.",
      "approach": "I reserve inventory with an atomic database update. Separate keys protect order and payment retries, and a database outbox records events for the notification worker.",
      "result": "In a local PostgreSQL test with 100 concurrent requests and 5 units, 5 checkouts succeeded and 95 returned an HTTP 409 conflict. No units were oversold.",
      "repo": "https://github.com/SOUMYA3657/ShipScale",
      "evidence": "https://github.com/SOUMYA3657/ShipScale/blob/main/docs/VERIFICATION.md",
      "demo": "",
      "cover": "ship"
    },
    {
      "name": "CropVision-AI",
      "category": "Computer vision",
      "summary": "Classifying plant diseases from leaf photographs.",
      "tools": "PyTorch, CNNs, MobileNetV2, ResNet50",
      "problem": "A single overall score can hide the disease categories a classifier confuses.",
      "approach": "I trained a convolutional baseline and compared it with two pretrained networks on PlantVillage images. I used two-stage fine-tuning, confusion matrices and per-class F1 scores.",
      "result": "The pipeline includes an inference script for individual images. Performance on field photos with cluttered backgrounds still needs separate evaluation.",
      "repo": "https://github.com/SOUMYA3657/cropvision-ai",
      "evidence": "",
      "demo": "",
      "cover": ""
    },
    {
      "name": "Tomato AI Gateway",
      "category": "Generative AI",
      "summary": "One chat API for model routing, budget checks and request logs.",
      "tools": "Python, MiniLM, SQLite, Docker",
      "problem": "A product team needs to know why a model was chosen and what a request cost, especially after a retry.",
      "approach": "I built a gateway with an OpenAI-compatible interface, rupee-denominated spend limits, redaction and a dashboard for inspecting requests.",
      "result": "The project reports 40 passing automated tests with mock inference on Windows and Docker Linux. Live provider accounts and hosted traffic remain unverified.",
      "repo": "https://github.com/SOUMYA3657/tomato-ai-gateway",
      "evidence": "https://github.com/SOUMYA3657/tomato-ai-gateway/blob/main/docs/benchmark-windows.json",
      "demo": "",
      "cover": ""
    },
    {
      "name": "CampaignPilot AI",
      "category": "Generative AI",
      "summary": "An ad budget planner for the HackerRank Orchestrate challenge.",
      "tools": "Python, Ollama, Qwen",
      "problem": "An ad with low acquisition cost may still break the client’s rules. Some campaign reports disagree about which orders were fulfilled.",
      "approach": "I separated metric calculation from model-assisted recommendations and kept money unallocated when the evidence was incomplete. The challenge data covered 30 synthetic client campaigns.",
      "result": "270 sample metric pairs agreed to two decimals. The original routing run matched 32 of 37 sample cases. A tuned replay matched 37 of 37 on those same cases.",
      "repo": "https://github.com/SOUMYA3657/CampaignPilot-AI",
      "evidence": "https://github.com/SOUMYA3657/CampaignPilot-AI/blob/main/docs/architecture.md",
      "demo": "",
      "cover": ""
    },
    {
      "name": "SavorAI",
      "category": "Machine learning",
      "summary": "Restaurant forecasts translated into ingredient quantities by location.",
      "tools": "Python, pandas, FastAPI",
      "problem": "A restaurant manager orders ingredients but usually records demand in menu items.",
      "approach": "I built a time-series forecasting pipeline and a dashboard to compare actual orders with predictions by item and location.",
      "result": "The inventory view converts item forecasts into ingredient quantities so a kitchen can review its next order.",
      "repo": "https://github.com/SOUMYA3657/SavorAI",
      "evidence": "",
      "demo": "",
      "cover": ""
    },
    {
      "name": "Parallax",
      "category": "Interactive web",
      "summary": "A scrollable 3D trip from the Solar System to the cosmic web.",
      "tools": "Three.js, React, TypeScript, Vite",
      "problem": "A single physical scale would make most destinations hard to see or reach in a browser.",
      "approach": "I separated catalog data and physics from the visual scale. Readers can reverse direction, pause at Saturn or switch gravitational lensing on and off.",
      "result": "The atlas includes 28 destinations and a catalog of 465 natural satellites. Scene distances are illustrative.",
      "repo": "https://github.com/SOUMYA3657/PARALLAX",
      "evidence": "https://github.com/SOUMYA3657/PARALLAX/blob/main/VERIFICATION.md",
      "demo": "",
      "cover": ""
    },
    {
      "name": "Orchestra",
      "category": "Generative AI",
      "summary": "A research assistant that checks collected evidence before drafting a report.",
      "tools": "OpenAI Agents SDK, Olostep, Python",
      "problem": "A first search often leaves gaps in a research question.",
      "approach": "I split the process between a coordinating agent, an evidence reviewer and a report writer. The reviewer can request a more specific search.",
      "result": "The interface exposes the agents’ activity and supports PDF export. A human reader still needs to check the sources.",
      "repo": "https://github.com/SOUMYA3657/AI-Driven-Citizen-Grievance-System",
      "evidence": "",
      "demo": "",
      "cover": ""
    },
    {
      "name": "Voice Assistant",
      "category": "Python tools",
      "summary": "A desktop assistant for spoken commands and voice replies.",
      "tools": "Python, SpeechRecognition, pyttsx3",
      "problem": "Opening everyday tools by voice takes more than converting speech to text.",
      "approach": "I routed recognized commands to actions such as opening a website and reading a response aloud.",
      "result": "",
      "repo": "https://github.com/SOUMYA3657/Voice-Assistant",
      "evidence": "",
      "demo": "",
      "cover": ""
    },
    {
      "name": "BMI Calculator",
      "category": "Python tools",
      "summary": "A small calculator for practising numeric input and simple interfaces.",
      "tools": "Python",
      "problem": "",
      "approach": "",
      "result": "",
      "repo": "https://github.com/SOUMYA3657/BMI-Calculator-",
      "evidence": "",
      "demo": "",
      "cover": ""
    },
    {
      "name": "Password Generator",
      "category": "Python tools",
      "summary": "An early Python utility for generating passwords.",
      "tools": "Python",
      "problem": "",
      "approach": "",
      "result": "",
      "repo": "https://github.com/SOUMYA3657/Simple-Password-Generator",
      "evidence": "",
      "demo": "",
      "cover": ""
    },
    {
      "name": "Chess Game",
      "category": "Programming",
      "summary": "A small chess project from my programming practice.",
      "tools": "",
      "problem": "",
      "approach": "",
      "result": "",
      "repo": "https://github.com/SOUMYA3657/ChessGame",
      "evidence": "",
      "demo": "",
      "cover": ""
    }
  ],
  "jobs": [
    {
      "title": "Data Science & ML Intern",
      "organization": "INFOTACT Solutions",
      "period": "Mar 2026 – May 2026",
      "description": "Cleaned datasets, explored distributions and engineered features for model training. Built and evaluated models with scikit-learn and TensorFlow, then turned the findings into interactive Power BI and Tableau dashboards.",
      "tools": "Python, scikit-learn, TensorFlow, Power BI, Tableau"
    },
    {
      "title": "AI & Software Development Intern",
      "organization": "Oasis Infobyte",
      "period": "May 2025 – Jun 2025",
      "description": "Built Flask applications that connected Python logic to HTML, CSS and JavaScript interfaces. Created dashboards in Power BI and Tableau to help users explore trends in the data.",
      "tools": "Python, Flask, JavaScript, HTML, CSS"
    }
  ],
  "skills": [
    {
      "area": "Programming",
      "items": "Python, SQL, Java, JavaScript, TypeScript, C, HTML, CSS"
    },
    {
      "area": "Machine learning",
      "items": "PyTorch, TensorFlow, scikit-learn, NumPy, pandas, Feature engineering, Model evaluation"
    },
    {
      "area": "Generative AI & NLP",
      "items": "RAG, BM25, MiniLM, Ollama, Prompt engineering, OpenAI Agents SDK, Multi-agent workflows, LangChain basics"
    },
    {
      "area": "Computer vision",
      "items": "OpenCV, MediaPipe, Hand tracking, Image classification, CNNs, Transfer learning"
    },
    {
      "area": "Software engineering",
      "items": "FastAPI, Flask, Django, REST APIs, React, Git, Docker, pytest, Locust"
    },
    {
      "area": "Data & infrastructure",
      "items": "PostgreSQL, MySQL, SQLite, Redis, RabbitMQ, Grafana, Power BI, Tableau"
    }
  ],
  "education": [
    {
      "degree": "B.Tech in AI & Machine Learning",
      "school": "Aditya University, Andhra Pradesh",
      "years": "2023 – 2027 (expected)"
    },
    {
      "degree": "Higher Secondary · Science",
      "school": "Belda Gangadhar Academy, West Bengal",
      "years": "2021 – 2023"
    },
    {
      "degree": "Secondary Education",
      "school": "Belda Gangadhar Academy, West Bengal",
      "years": "2020 – 2021"
    }
  ],
  "certifications": [
    {
      "name": "Python Programming",
      "issuer": "",
      "url": ""
    },
    {
      "name": "Database & SQL",
      "issuer": "",
      "url": ""
    },
    {
      "name": "Fundamentals of Artificial Intelligence",
      "issuer": "",
      "url": ""
    },
    {
      "name": "Java Programming",
      "issuer": "",
      "url": ""
    },
    {
      "name": "Front End Web Development",
      "issuer": "",
      "url": ""
    },
    {
      "name": "IT Fundamentals of Operating Systems",
      "issuer": "",
      "url": ""
    },
    {
      "name": "Software Development Internship",
      "issuer": "",
      "url": ""
    }
  ],
  "ideas": [
    {
      "name": "CounterMind AI",
      "event": "Build Setu",
      "summary": "A reasoning coach that looks for flaws in a learner’s explanation, then checks whether the lesson sticks."
    },
    {
      "name": "KalKitna",
      "event": "MeetAndHack",
      "summary": "A payment preview that shows people with irregular income which upcoming bills a purchase could put at risk."
    },
    {
      "name": "ShiftHisaab",
      "event": "CodeOfDuty",
      "summary": "A way for delivery riders to compare a bonus offer with completed trips and draft a question for support."
    },
    {
      "name": "Daava Abhyas",
      "event": "SBI Life IdeationX",
      "summary": "A short phone exercise that helps nominees practise the first steps of an insurance claim."
    }
  ]
};
