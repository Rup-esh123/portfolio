import { ACCENT, ACCENT2 } from '../constants/portfolioData';

export interface ProjectDetail {
  slug: string;
  name: string;
  category: string;
  status: 'Live' | 'In Progress';
  statusColor: string;
  shortDescription: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  overview: {
    summary: string;
    purpose: string;
    intendedUsers: string[];
  };
  problemStatement: {
    problem: string;
    impact: string;
  };
  keyFeatures: Array<{
    title: string;
    description: string;
  }>;
  techStack: {
    frontend: string[];
    backend: string[];
    database: string[];
    tools: string[];
    aiMl?: string[];
  };
  architecture: {
    summary: string;
    components: Array<{
      name: string;
      role: string;
      tech: string;
    }>;
    dataFlow: string[];
  };
  challenges: Array<{
    challenge: string;
    solution: string;
  }>;
  futureImprovements: string[];
}

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  dhruva: {
    slug: 'dhruva',
    name: 'DHRUVA',
    category: 'Polar Science & AI Knowledge Portal',
    status: 'Live',
    statusColor: ACCENT,
    shortDescription:
      "India's Polar Science Outreach & Knowledge Portal exploring Arctic & Antarctic research, AI-powered summaries, and interactive learning.",
    liveDemoUrl: 'https://dhruva.gov.in',
    githubUrl: 'https://github.com/rupeshsaha/dhruva-polar-science',
    overview: {
      summary:
        "DHRUVA is India's dedicated Polar Science Outreach & Knowledge Portal. It bridges the gap between scientific expeditions in the Arctic, Antarctic, and Himalayas and the public, delivering peer-reviewed research, interactive learning modules, and an AI-powered conversational assistant ('Ask DHRUVA').",
      purpose:
        'Democratize polar science research, foster climate change literacy, and showcase national expedition milestones through an intuitive, accessible digital platform.',
      intendedUsers: [
        'Polar Scientists & Climate Researchers',
        'Students & Educators',
        'Curious Citizens & Policy Analysts',
      ],
    },
    problemStatement: {
      problem:
        'Decades of critical polar expedition data, glaciological discoveries, and climate research were locked away in static research papers and specialized repositories, making them inaccessible to students, educators, and the broader public.',
      impact:
        'Limits public awareness about the global climatic importance of polar regions (teleconnections, sea level rise, monsoonal impacts) and impedes student engagement with polar research disciplines.',
    },
    keyFeatures: [
      {
        title: 'Explore Research by Theme',
        description:
          'Structured thematic taxonomy categorizing polar expeditions, oceanographic studies, atmospheric science, and glaciology.',
      },
      {
        title: 'Ask DHRUVA (AI Knowledge Companion)',
        description:
          'Conversational AI interface powered by domain-tuned retrieval that converts dense polar research papers into concise, verified summaries.',
      },
      {
        title: 'Interactive Learning & Expedition Media',
        description:
          'Rich multimedia galleries showcasing Arctic and Antarctic stations, interactive learning modules, and high-resolution expedition photo logs.',
      },
      {
        title: 'Bilingual Outreach (English & Hindi)',
        description:
          'Fully localized content ensuring research papers, educational modules, and interface elements are accessible in both English and Hindi.',
      },
      {
        title: 'Researcher Dashboard & Submissions',
        description:
          'Secure researcher portal for scientists to submit findings, update field logs, and contribute peer-reviewed datasets.',
      },
    ],
    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
      backend: ['Node.js', 'Express.js', 'REST APIs'],
      database: ['PostgreSQL', 'Supabase'],
      tools: ['Git', 'Vercel', 'Postman'],
      aiMl: ['RAG Pipeline', 'Vector Embeddings', 'LLM Summarization Engine'],
    },
    architecture: {
      summary:
        'A high-performance modern Jamstack web architecture integrated with an AI knowledge pipeline and bilingual content layer.',
      components: [
        {
          name: 'Interactive Frontend',
          role: 'Responsive client interface, thematic explorers, and bilingual navigation',
          tech: 'React, TypeScript, Tailwind CSS',
        },
        {
          name: 'Knowledge & Expedition API',
          role: 'Manages research papers, expedition archives, and researcher workflows',
          tech: 'Node.js, Supabase, PostgreSQL',
        },
        {
          name: 'Ask DHRUVA Q&A Engine',
          role: 'Domain-specific semantic search and RAG summarization engine',
          tech: 'Python, FastAPI, Vector Embeddings',
        },
      ],
      dataFlow: [
        'User queries the knowledge portal via theme filters or the "Ask DHRUVA" search bar.',
        'The search engine queries vector embeddings to match relevant peer-reviewed polar studies.',
        'Synthesizes plain-language summaries with direct citations to original expedition logs.',
        'Client renders the results with bilingual translation and related interactive media.',
      ],
    },
    challenges: [
      {
        challenge: 'Structuring heterogenous multi-decade polar scientific datasets into a cohesive citizen-friendly taxonomy.',
        solution:
          'Architected an intuitive thematic hierarchy (Atmosphere, Cryosphere, Oceanography, Biology) with cross-referenced expedition tags.',
      },
      {
        challenge: 'Preventing hallucinations in the AI assistant when answering specific polar science inquiries.',
        solution:
          'Enforced strict retrieval-augmented generation (RAG) with ground-truth citations to verified scientific publications.',
      },
    ],
    futureImprovements: [
      'Interactive 3D digital twin map of Indian Antarctic stations (Maitri & Bharati) and Arctic station (Himadri).',
      'Real-time polar satellite weather and sea-ice extent telemetry streaming.',
      'Mobile progressive web app (PWA) with offline support for scientists in remote polar camps.',
    ],
  },
  'finpilot-ai': {
    slug: 'finpilot-ai',
    name: 'FinPilot AI',
    category: 'FinTech & AI Analytics',
    status: 'Live',
    statusColor: ACCENT,
    shortDescription:
      'An intelligent personal finance management platform that analyzes spending patterns, predicts future cash flows, and offers actionable AI-powered financial coaching.',
    liveDemoUrl: 'https://finpilot-ai.demo',
    githubUrl: 'https://github.com/Rup-esh123/finpilot-ai',
    overview: {
      summary:
        'FinPilot AI is a modern financial dashboard engineered to help individuals achieve financial discipline without tedious manual spreadsheet tracking. It aggregates account balances, categorizes monthly expenses in real time, and tracks recurring bills with predictive alerts.',
      purpose:
        'To transform raw transactional data into intuitive financial health metrics, empowering users to make proactive saving and investment decisions.',
      intendedUsers: [
        'Young professionals seeking automated budgeting and monthly expense oversight',
        'Freelancers managing irregular income streams and recurring subscriptions',
        'Students aiming to build healthy financial habits and emergency savings'
      ],
    },
    problemStatement: {
      problem:
        'Most personal finance apps operate as passive ledger books: they require tedious manual input, categorize items inaccurately, and present complex tabular data without actionable context.',
      impact:
        'Users frequently abandon budgeting apps within three weeks due to high friction, resulting in untracked recurring charges, late bill fees, and unfulfilled savings goals.'
    },
    keyFeatures: [
      {
        title: 'Real-time Expense Management',
        description: 'Instant transaction capture with automated categorization into living costs, entertainment, utilities, and discretionary spending.'
      },
      {
        title: 'Intelligent Transaction Categorization',
        description: 'Rule-based and semantic classification algorithms that learn from user corrections to achieve high tagging precision.'
      },
      {
        title: 'Proactive Budget Management',
        description: 'Dynamic budget allocations per category that automatically alert users before they breach monthly threshold limits.'
      },
      {
        title: 'Goal-Oriented Savings Tracking',
        description: 'Dedicated progress vaults for emergency funds, vacations, and investments with automated monthly deficit/surplus roll-forward.'
      },
      {
        title: 'Financial Health Score (0-100)',
        description: 'A holistic credit-and-savings index evaluating debt-to-income ratios, monthly savings margins, and bill punctuality.'
      },
      {
        title: 'AI-Powered Financial Insights',
        description: 'Contextual coaching tips identifying duplicate subscriptions, unusual spikes in dining expenses, and optimized savings paths.'
      }
    ],
    techStack: {
      frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
      backend: ['Node.js', 'Express.js', 'REST API Architecture'],
      database: ['MongoDB', 'Mongoose ODM'],
      tools: ['Vite', 'Postman', 'Git', 'Vercel'],
      aiMl: ['Semantic Classification Service', 'Rule-based Heuristics Engine']
    },
    architecture: {
      summary:
        'FinPilot AI follows a decoupled modular client-server pattern. The React single-page application interacts with a stateless Node.js REST API layer that handles business logic, security authentication, and MongoDB persistence.',
      components: [
        { name: 'Client App', role: 'Interactive SPA dashboard & reactive SVG charts', tech: 'React + TypeScript' },
        { name: 'API Gateway', role: 'Authentication, rate limiting, and route orchestration', tech: 'Express.js' },
        { name: 'Analytics Engine', role: 'Calculates health scores, cash flow curves & category totals', tech: 'Node.js Worker' },
        { name: 'Data Layer', role: 'Document store for user accounts, ledgers & category rules', tech: 'MongoDB' }
      ],
      dataFlow: [
        'User records or syncs transaction data via secure authenticated HTTP endpoint',
        'API layer validates schema and passes payload to categorization worker',
        'Categorization engine assigns tags and recalculates category budgets',
        'Updated ledger updates monthly aggregates and refreshes the Financial Health Score',
        'React frontend receives updated state and re-renders SVG trend graphs without full reload'
      ]
    },
    challenges: [
      {
        challenge: 'Accurate Real-Time Health Score Computation',
        solution:
          'Constructed a multi-factor weighting algorithm evaluating savings rate, debt ratio, and expense consistency. Normalized factors to prevent extreme outliers from skewing the user score.'
      },
      {
        challenge: 'Responsive High-Frequency Chart Rendering',
        solution:
          'Utilized native SVG path calculations with memoized data coordinates, eliminating costly canvas re-renders and maintaining a 60 FPS user interface.'
      }
    ],
    futureImprovements: [
      'Open Banking & Account Aggregator API integrations for automated bank statement syncing',
      'Multi-currency support with real-time foreign exchange conversion rates',
      'Shared family and couple budgeting vaults with fine-grained permission controls'
    ]
  },

  'passport-sathi': {
    slug: 'passport-sathi',
    name: 'Passport Sathi',
    category: 'GovTech & Workflow Automation',
    status: 'Live',
    statusColor: ACCENT,
    shortDescription:
      'A comprehensive digital passport automation portal streamlining multi-stage document verification, citizen appointment booking, and live application tracking.',
    liveDemoUrl: 'https://passportsathi.demo',
    githubUrl: 'https://github.com/Rup-esh123/passport-sathi',
    overview: {
      summary:
        'Passport Sathi is an end-to-end civic automation system built to modernize passport issuance workflows. It bridges the gap between citizens applying for travel documents and administrative verification authorities with a clear, transparent digital pipeline.',
      purpose:
        'To reduce passport processing bottlenecks, eliminate confusing paperwork, and provide applicants with 100% transparency at every stage of their verification journey.',
      intendedUsers: [
        'Citizens applying for fresh passports or renewal re-issuance',
        'Regional passport verification officers and document inspectors',
        'Administrative coordinators managing daily counter appointment quotas'
      ],
    },
    problemStatement: {
      problem:
        'Traditional passport workflows suffer from opaque verification checkpoints, physical paperwork errors discovered late during in-person visits, and poor appointment slot scheduling.',
      impact:
        'Applicants experience anxiety and wasted trips to verification centers, while processing centers endure heavy counter congestion and manual clerical overhead.'
    },
    keyFeatures: [
      {
        title: 'Streamlined Digital Application',
        description: 'Multi-step guided application form with inline validation for identity proofs, address documents, and personal credentials.'
      },
      {
        title: 'Secure Document Management',
        description: 'Encrypted document vault allowing applicants to upload, review, and preview verified government proof PDFs and photos.'
      },
      {
        title: 'Real-time Application Tracking',
        description: 'Interactive visual stepper displaying current stage (Submitted, Uploaded, Verified, Appointment Scheduled, Dispatched).'
      },
      {
        title: 'Slot-Based Appointment Scheduling',
        description: 'Automated calendar reservation system allowing citizens to choose suitable counter dates and time slots with instant confirmation.'
      },
      {
        title: 'Dynamic Status Management',
        description: 'Role-based state machine ensuring applications transition strictly through verified verification states with audit logs.'
      },
      {
        title: 'Administrative Control Panel',
        description: 'Dedicated officer dashboard to inspect applicant documents, accept or flag discrepancies, and issue verification approvals.'
      }
    ],
    techStack: {
      frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Lucide React'],
      backend: ['Node.js', 'Express.js', 'JWT Authentication'],
      database: ['MongoDB', 'Mongoose ODM'],
      tools: ['Vite', 'Git', 'Postman', 'Render / Vercel']
    },
    architecture: {
      summary:
        'Passport Sathi employs a role-based client-server architecture with state machine governance. All applicant data is isolated via JWT claims, and state transitions are validated on the backend to enforce operational compliance.',
      components: [
        { name: 'Citizen Portal', role: 'Application submission, document upload & tracker', tech: 'React SPA' },
        { name: 'Officer Dashboard', role: 'Document review queue, approval toggle & slot manager', tech: 'React SPA' },
        { name: 'Application Service', role: 'Business validation, state machine & PDF handling', tech: 'Express REST API' },
        { name: 'Database', role: 'Citizen profiles, applications, audit logs & slots', tech: 'MongoDB' }
      ],
      dataFlow: [
        'Applicant registers and fills multi-step application form with required documents',
        'Server validates file formats, generates unique Application ID (e.g. PASP2026001234), and sets status to Submitted',
        'Applicant selects preferred appointment slot, locking the counter reservation',
        'Verification officer logs in, inspects uploaded proofs, and marks status as Verified',
        'Citizen checks portal to view live timestamped progress updates'
      ]
    },
    challenges: [
      {
        challenge: 'Appointment Concurrency & Overbooking Prevention',
        solution:
          'Implemented atomic slot reservation queries in MongoDB with transaction locks to prevent double-booking identical appointment windows.'
      },
      {
        challenge: 'Rigid State Machine Integrity',
        solution:
          'Enforced backend validation preventing invalid workflow jumps (e.g., cannot schedule appointment before documents pass verification checks).'
      }
    ],
    futureImprovements: [
      'Automated OCR document parsing for instant Aadhaar and PAN data extraction',
      'SMS and WhatsApp automated status dispatch notifications',
      'Integration with government DigiLocker APIs for direct document verification'
    ]
  },

  'doctalk': {
    slug: 'doctalk',
    name: 'docTalk',
    category: 'Telemedicine & HealthTech',
    status: 'In Progress',
    statusColor: ACCENT2,
    shortDescription:
      'A modern telemedicine platform connecting patients and certified healthcare practitioners through real-time video consultations, slot scheduling, and digital prescriptions.',
    liveDemoUrl: 'https://doctalk.demo',
    githubUrl: 'https://github.com/Rup-esh123/doctalk',
    overview: {
      summary:
        'docTalk is a patient-centric telehealth web platform engineered to make quality medical consultations accessible from any location. It bridges the physical distance between specialist doctors and patients through scheduled appointments, high-definition video calls, and instant prescription generation.',
      purpose:
        'To reduce hospital waiting room congestion and provide accessible, timely consultations for non-emergency medical conditions, follow-ups, and routine checkups.',
      intendedUsers: [
        'Patients seeking convenient virtual doctor consultations and medical follow-ups',
        'Certified medical practitioners looking to expand outpatient virtual consulting',
        'Specialists in dermatology, general medicine, pediatrics, and mental wellness'
      ],
    },
    problemStatement: {
      problem:
        'Accessing specialist healthcare often requires prolonged travel, long clinic waiting queues, and fragmented communication channels for obtaining post-consultation prescriptions.',
      impact:
        'Patients delay necessary consultations due to logistical hassles, and doctors face scheduling inefficiencies and administrative burden managing fragmented messaging apps.'
    },
    keyFeatures: [
      {
        title: 'Role-Based Authentication',
        description: 'Secure authentication flows separating Patient and Doctor portals with verified credential profiles and medical council registrations.'
      },
      {
        title: 'Specialty Doctor Discovery',
        description: 'Search and filter practitioners by specialty, language, consulting fees, experience, and verified patient ratings.'
      },
      {
        title: 'Seamless Appointment Scheduling',
        description: 'Interactive booking calendar showing real-time doctor availability slots with instant confirmation.'
      },
      {
        title: 'Jitsi Video Consultations',
        description: 'Integrated WebRTC / Jitsi Meet video rooms with screen sharing, camera/mic toggles, and encrypted communication channels.'
      },
      {
        title: 'Digital Prescriptions',
        description: 'In-app prescription drafting interface enabling doctors to prescribe medication dosages and advice with downloadable summary PDFs.'
      },
      {
        title: 'Secure Payment Processing',
        description: 'Integrated Razorpay checkout supporting UPI, cards, and net banking with automated payment receipt generation.'
      },
      {
        title: 'Doctor Ratings & Patient Reviews',
        description: 'Post-consultation feedback system allowing patients to rate consultation punctuality, bedside manner, and treatment effectiveness.'
      }
    ],
    techStack: {
      frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Jitsi Meet IFrame API'],
      backend: ['Node.js', 'Express.js', 'JWT', 'Socket.io'],
      database: ['MongoDB', 'Mongoose ODM'],
      tools: ['Vite', 'Razorpay SDK', 'Postman', 'Git']
    },
    architecture: {
      summary:
        'docTalk utilizes a microservice-ready modular architecture. Video conferencing is delegated to high-performance WebRTC rooms via Jitsi Meet, while application state, bookings, doctor profiles, and billing are handled by an Express-MongoDB core.',
      components: [
        { name: 'Patient / Doctor Web App', role: 'UI for doctor search, booking, consultation & prescription viewer', tech: 'React SPA' },
        { name: 'API Server', role: 'User auth, appointment bookings, payment webhooks & chat', tech: 'Node.js / Express' },
        { name: 'Video Engine', role: 'Low-latency peer-to-peer / SFU video streaming rooms', tech: 'Jitsi Meet WebRTC' },
        { name: 'Payment Gateway', role: 'Consultation fee escrow and payment verification', tech: 'Razorpay API' },
        { name: 'Database', role: 'Profiles, doctor slots, medical records & prescriptions', tech: 'MongoDB' }
      ],
      dataFlow: [
        'Patient searches for a specialist and chooses an open consultation slot',
        'System initiates Razorpay payment checkout; upon successful webhook verification, appointment is confirmed',
        'Both participants receive a unique encrypted room link ahead of consultation time',
        'Doctor and patient join the embedded Jitsi Meet video call directly within the browser',
        'Doctor writes digital prescription during or after call, saved directly into the patient health record vault'
      ]
    },
    challenges: [
      {
        challenge: 'Seamless WebRTC Video Embedding on Mobile Browsers',
        solution:
          'Customized Jitsi Meet IFrame lifecycle hooks to gracefully handle device permissions (mic/camera) and responsive viewport adjustments on mobile screens.'
      },
      {
        challenge: 'Real-Time Slot Synchronization',
        solution:
          'Utilized WebSocket events to broadcast booked slots immediately, ensuring other browsing patients see updated doctor availability without stale states.'
      }
    ],
    futureImprovements: [
      'AI-powered symptom checker triage before initiating doctor booking',
      'Direct integration with local diagnostic labs for doorstep sample collection',
      'Electronic Health Record (EHR) export compatible with national health registries'
    ]
  },

  'trustrag': {
    slug: 'trustrag',
    name: 'TrustRAG',
    category: 'AI & Natural Language Processing',
    status: 'In Progress',
    statusColor: ACCENT2,
    shortDescription:
      'A high-precision Retrieval-Augmented Generation (RAG) system engineered for enterprise domain documentation, featuring citation tracing, hallucination detection, and benchmark evaluations.',
    liveDemoUrl: 'https://trustrag.demo',
    githubUrl: 'https://github.com/Rup-esh123/trustrag',
    overview: {
      summary:
        'TrustRAG is an enterprise-focused question-answering platform that grounds Large Language Model responses in verified domain knowledge. By combining dense vector semantic search with citation extraction and hallucination scoring, TrustRAG ensures every generated answer is verifiable.',
      purpose:
        'To eliminate LLM hallucinations in mission-critical domains (legal, medical, technical manuals) by enforcing strict attribution and provenance tracking.',
      intendedUsers: [
        'Developers and engineers querying complex internal technical documentation and API specifications',
        'Research teams analyzing large corpuses of academic papers and whitepapers',
        'Compliance and legal analysts requiring verifiable source citations for every synthesized insight'
      ],
    },
    problemStatement: {
      problem:
        'Generic Large Language Models frequently generate factually incorrect responses (hallucinations) with high confidence, lacking provenance and verifiable links to source documents.',
      impact:
        'Enterprises cannot safely deploy LLMs for internal documentation, compliance audits, or customer support without risking liability, misinformation, and loss of user trust.'
    },
    keyFeatures: [
      {
        title: 'Multi-Format Document Ingestion',
        description: 'Robust document processing pipeline parsing PDFs, Markdown, Word docs, and web pages with structural preservation.'
      },
      {
        title: 'Knowledge-Base Management',
        description: 'Dedicated workspaces allowing teams to upload, partition, version, and manage private knowledge collections.'
      },
      {
        title: 'Semantic Hybrid Retrieval',
        description: 'Combines dense vector embeddings with sparse keyword matching (BM25) to retrieve relevant chunks with high recall and precision.'
      },
      {
        title: 'Context-Aware Answer Generation',
        description: 'Prompt synthesis pipeline feeding retrieved context into an LLM with strict instructions for citation and source attribution.'
      },
      {
        title: 'Direct Citation Tracing',
        description: 'Every sentence in the generated output is linked to its exact page number and source excerpt for instant human verification.'
      },
      {
        title: 'Hallucination & Reliability Evaluation',
        description: 'Automated evaluation framework calculating faithfulness, answer relevancy, and context recall scores against reference queries.'
      }
    ],
    techStack: {
      frontend: ['React 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
      backend: ['Python', 'FastAPI', 'Node.js Gateway'],
      database: ['Vector Database (Chroma / Pinecone)', 'MongoDB for metadata'],
      tools: ['LangChain / LlamaIndex', 'HuggingFace Embeddings', 'Docker', 'Vite'],
      aiMl: ['Transformer Embeddings', 'OpenAI / Claude LLM APIs', 'RAGAS Evaluation Framework']
    },
    architecture: {
      summary:
        'TrustRAG adopts a two-phase architecture: an offline indexing pipeline that chunks, embeds, and stores documents, and an online query pipeline that retrieves relevant context, evaluates similarity, and streams cited answers to the user interface.',
      components: [
        { name: 'Web Dashboard', role: 'Chat interface with citation popovers, doc upload & evaluation inspector', tech: 'React SPA' },
        { name: 'RAG Core API', role: 'Chunking, embedding, hybrid retrieval & prompt engineering', tech: 'Python FastAPI' },
        { name: 'Vector Store', role: 'Stores high-dimensional document chunk embeddings', tech: 'ChromaDB' },
        { name: 'LLM Orchestrator', role: 'Context synthesis, citation injection & answer generation', tech: 'LangChain / LLM' },
        { name: 'Evaluation Engine', role: 'Calculates faithfulness and context precision metrics', tech: 'Ragas Benchmarks' }
      ],
      dataFlow: [
        'User uploads documentation; ingestion worker extracts text, applies recursive character chunking, and generates vector embeddings',
        'User submits a domain question; system queries vector database for top-k semantically relevant chunks',
        'Reranker filters and orders context chunks based on query relevance and cross-encoder score',
        'Synthesizer prompts the LLM with strict context constraints and inline citation tags',
        'Response is streamed to the user with clickable footnotes that highlight the original document snippet'
      ]
    },
    challenges: [
      {
        challenge: 'Optimal Chunking Boundary Selection',
        solution:
          'Replaced naive fixed-size token splitting with hierarchical semantic chunking that respects document headings, tables, and paragraph boundaries.'
      },
      {
        challenge: 'Mitigating Hallucinated Citations',
        solution:
          'Implemented an automated verification post-processor that compares generated claims against retrieved text snippets, stripping unverified claims.'
      }
    ],
    futureImprovements: [
      'Self-hosted local open-weight model support (e.g. Llama-3, Mistral) for air-gapped security',
      'Graph-RAG integration combining knowledge graphs with vector embeddings for multi-hop reasoning',
      'Automated recurring web crawler to keep documentation knowledge bases continuously synchronized'
    ]
  },
  plantguard: {
    slug: 'plantguard',
    name: 'PlantGuard',
    category: 'Computer Vision & AgriTech AI',
    status: 'Live',
    statusColor: ACCENT,
    shortDescription:
      'A CNN-based plant disease detection system that identifies and classifies plant diseases from leaf images.',
    overview: {
      summary:
        'PlantGuard is an AI-powered agricultural diagnostic platform utilizing Convolutional Neural Networks (CNNs) to detect and classify plant leaf diseases accurately in real time, helping farmers and agronomists intervene early and protect crop yields.',
      purpose:
        'Provide accessible, high-accuracy plant pathology diagnostics from simple smartphone or camera leaf photos to promote sustainable agriculture.',
      intendedUsers: [
        'Farmers & Crop Growers',
        'Agronomists & Agricultural Researchers',
        'Home Gardeners & Nurseries',
      ],
    },
    problemStatement: {
      problem:
        'Crop diseases cause severe yield losses globally, yet rural farmers often lack timely access to plant pathologists to identify infections before they spread.',
      impact:
        'Delayed or incorrect treatment leads to wasted pesticides, soil degradation, and avoidable crop failure.',
    },
    keyFeatures: [
      {
        title: 'CNN Leaf Disease Classification',
        description:
          'Deep learning image classifier trained on multi-species leaf datasets to distinguish healthy foliage from diseased patterns.',
      },
      {
        title: 'OpenCV Image Preprocessing',
        description:
          'Automated leaf segmentation, noise reduction, and contrast normalization for reliable predictions across varied lighting.',
      },
      {
        title: 'Actionable Treatment Guidance',
        description:
          'Provides clear disease confidence scores along with recommended organic and chemical remediation steps.',
      },
    ],
    techStack: {
      frontend: ['React', 'Tailwind CSS'],
      backend: ['Python', 'FastAPI / Flask'],
      database: ['SQLite / Dataset Store'],
      tools: ['OpenCV', 'NumPy', 'Matplotlib'],
      aiMl: ['TensorFlow', 'Keras', 'CNN'],
    },
    architecture: {
      summary:
        'An end-to-end computer vision inference pipeline combining OpenCV preprocessing with a trained TensorFlow CNN model.',
      components: [
        {
          name: 'Web Upload Interface',
          role: 'Captures leaf images and displays disease predictions & remedies',
          tech: 'React, Tailwind CSS',
        },
        {
          name: 'Vision Preprocessing Engine',
          role: 'Resizes, normalizes, and enhances leaf texture regions',
          tech: 'Python, OpenCV',
        },
        {
          name: 'CNN Inference Model',
          role: 'Extracts spatial features and outputs multi-class disease probabilities',
          tech: 'TensorFlow, Keras',
        },
      ],
      dataFlow: [
        'User uploads a photograph of a plant leaf through the PlantGuard web app.',
        'OpenCV preprocesses and normalizes the image dimensions and color channels.',
        'The TensorFlow CNN model classifies the leaf condition and computes confidence scores.',
        'Results and treatment recommendations are returned to the user interface.',
      ],
    },
    challenges: [
      {
        challenge: 'Handling varying field lighting conditions and cluttered backgrounds in real-world leaf photos.',
        solution:
          'Applied data augmentation (rotation, brightness jitter, zoom) during training and OpenCV background normalization.',
      },
    ],
    futureImprovements: [
      'On-device TensorFlow Lite mobile app for offline field scanning without internet connectivity.',
      'Multilingual voice-assisted disease advisories for regional farmers.',
    ],
  },
  'smart-plant-monitoring': {
    slug: 'smart-plant-monitoring',
    name: 'Smart Plant Monitoring & Irrigation',
    category: 'IoT & Embedded Systems',
    status: 'Live',
    statusColor: ACCENT,
    shortDescription:
      'An IoT-based system that monitors soil moisture, temperature, and light, and automates plant irrigation.',
    overview: {
      summary:
        'Smart Plant Monitoring & Irrigation is an automated embedded IoT solution built around the ESP32 microcontroller that continuously tracks soil moisture, ambient temperature, humidity, and light levels, triggering a relay-controlled water pump only when plants need hydration.',
      purpose:
        'Eliminate manual watering guesswork, conserve water through sensor-driven automation, and provide live plant health visibility on an LCD display.',
      intendedUsers: [
        'Smart Greenhouse Operators',
        'Urban & Indoor Gardeners',
        'Precision Agriculture Enthusiasts',
      ],
    },
    problemStatement: {
      problem:
        'Manual irrigation frequently leads to over-watering or under-watering, wasting freshwater resources and stressing plant root systems.',
      impact:
        'Without continuous soil and environmental telemetry, maintaining optimal growing conditions becomes labor-intensive and inconsistent.',
    },
    keyFeatures: [
      {
        title: 'Real-Time Soil & Climate Sensing',
        description:
          'Continuously reads analog soil moisture probes and digital DHT11 temperature/humidity sensors.',
      },
      {
        title: 'Automated Relay Pump Control',
        description:
          'Automatically activates the submersible water pump via a relay module whenever soil moisture drops below threshold.',
      },
      {
        title: 'Live I2C LCD Status Readout',
        description:
          'Displays live moisture percentage, temperature, and pump state directly on an onboard 16x2 LCD screen.',
      },
    ],
    techStack: {
      frontend: ['16x2 I2C LCD Display'],
      backend: ['Embedded C++ / Arduino'],
      database: ['Telemetry Logs'],
      tools: ['ESP32', 'DHT11 Sensor', 'Soil Moisture Sensor', 'Relay Module', 'Breadboard'],
    },
    architecture: {
      summary:
        'Closed-loop embedded IoT hardware architecture connecting environmental sensors, ESP32 control logic, relay actuation, and LCD telemetry.',
      components: [
        {
          name: 'Sensor Array',
          role: 'Measures soil moisture, temperature, humidity, and ambient light',
          tech: 'Soil Probe, DHT11, LDR',
        },
        {
          name: 'ESP32 Controller',
          role: 'Processes sensor thresholds and drives relay + LCD outputs',
          tech: 'ESP32, Embedded C++',
        },
        {
          name: 'Actuation & Display',
          role: 'Switches water pump safely and renders live metrics',
          tech: '5V Relay, Water Pump, 16x2 LCD',
        },
      ],
      dataFlow: [
        'Soil moisture and DHT11 sensors stream analog and digital readings to the ESP32.',
        'Firmware compares soil moisture against calibrated dry/wet thresholds.',
        'If soil is dry, ESP32 triggers the relay module to power the water pump until target moisture is restored.',
        'Live readings and pump status update continuously on the 16x2 LCD.',
      ],
    },
    challenges: [
      {
        challenge: 'Preventing rapid relay chattering when soil moisture hovers near the trigger threshold.',
        solution:
          'Implemented hysteresis bands and timed sampling intervals in ESP32 firmware.',
      },
    ],
    futureImprovements: [
      'Wi-Fi MQTT cloud dashboard for remote mobile alerts and historical moisture charts.',
      'Solar battery charging module for off-grid garden deployment.',
    ],
  }
};

export const PROJECT_SLUGS = ['dhruva', 'finpilot-ai', 'passport-sathi', 'doctalk', 'trustrag', 'plantguard', 'smart-plant-monitoring'] as const;
export type ProjectSlug = typeof PROJECT_SLUGS[number];

export function getProjectSlug(name: string): string {
  const norm = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (norm.includes('dhruva')) return 'dhruva';
  if (norm.includes('finpilot')) return 'finpilot-ai';
  if (norm.includes('passport')) return 'passport-sathi';
  if (norm.includes('doctalk')) return 'doctalk';
  if (norm.includes('trustrag') || norm.includes('rag')) return 'trustrag';
  if (norm.includes('plantguard')) return 'plantguard';
  if (norm.includes('smartplant') || norm.includes('irrigation')) return 'smart-plant-monitoring';
  return name.toLowerCase().replace(/\s+/g, '-');
}

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  const norm = slug.toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (norm === 'dhruva') return PROJECT_DETAILS['dhruva'];
  if (norm === 'doctalk') return PROJECT_DETAILS['doctalk'];
  if (norm === 'passport-sathi' || norm === 'passportsathi') return PROJECT_DETAILS['passport-sathi'];
  if (norm === 'trustrag') return PROJECT_DETAILS['trustrag'];
  if (norm === 'finpilot-ai' || norm === 'finpilot') return PROJECT_DETAILS['finpilot-ai'];
  if (norm === 'plantguard') return PROJECT_DETAILS['plantguard'];
  if (norm === 'smart-plant-monitoring' || norm === 'smartplantmonitoringirrigation') return PROJECT_DETAILS['smart-plant-monitoring'];
  return PROJECT_DETAILS[norm];
}

export function getAdjacentProjects(currentSlug: string): {
  prev: ProjectDetail;
  next: ProjectDetail;
} {
  const keys = ['dhruva', 'finpilot-ai', 'passport-sathi', 'doctalk', 'trustrag', 'plantguard', 'smart-plant-monitoring'];
  const idx = keys.indexOf(currentSlug);
  const prevIdx = (idx - 1 + keys.length) % keys.length;
  const nextIdx = (idx + 1) % keys.length;
  return {
    prev: PROJECT_DETAILS[keys[prevIdx]],
    next: PROJECT_DETAILS[keys[nextIdx]],
  };
}

