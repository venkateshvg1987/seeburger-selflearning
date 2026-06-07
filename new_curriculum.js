const curriculumData = {
    "Consulting": {
        "Beginner": {
            title: "AI Business Integration Consultant (Beginner)",
            welcome: "Welcome to the Consulting Beginner track. You will learn the foundations of Generative AI, how to formulate prompts, identify use cases, and apply ethics & productivity tools in enterprise middleware environments.",
            modules: [
                {
                    title: "AI Fundamentals",
                    details: "Core concepts of artificial intelligence, machine learning, and neural networks. Understand the core differences between classical programming and data-driven systems.",
                    skills: "AI Core Vocabulary, Machine Learning basics",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: Azure AI Fundamentals", url: "https://learn.microsoft.com/en-us/training/paths/get-started-with-artificial-intelligence-on-azure/" },
                            "German": { title: "Microsoft Learn: Erste Schritte mit KI (Deutsch)", url: "https://learn.microsoft.com/de-de/training/paths/get-started-with-artificial-intelligence-on-azure/" }
                        },
                        "video": {
                            "English": { title: "Neural Networks Overview (3Blue1Brown - 15M+ Views)", url: "https://www.youtube.com/watch?v=ad79nyecMcM" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: What is AI? (Podcast)", url: "https://changelog.com/practicalai/250" }
                        }
                    }
                },
                {
                    title: "Generative AI Basics",
                    details: "Introduction to Large Language Models (LLMs), tokenization, embeddings, and context window mechanics. Understand how parameters affect outputs.",
                    skills: "LLM Parameters, Token Limits, Temperature Settings",
                    resources: {
                        "document": {
                            "English": { title: "Google Cloud: Generative AI Fundamentals Course", url: "https://www.cloudskillsboost.google/course_templates/539" }
                        },
                        "video": {
                            "English": { title: "Intro to Large Language Models (Andrej Karpathy - 3M+ Views)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Large Language Models Basics", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "ChatGPT & Prompt Engineering",
                    details: "Hands-on engineering of prompts for chat models. Learn zero-shot, few-shot, and role-based prompt patterns to generate structured outputs.",
                    skills: "Prompt Design, Personas, Few-shot Prompting",
                    resources: {
                        "document": {
                            "English": { title: "Prompt Engineering Guide (DAIR.AI)", url: "https://www.promptingguide.ai/" }
                        },
                        "video": {
                            "English": { title: "Prompt Engineering Course for Beginners (freeCodeCamp - 1.5M+ Views)", url: "https://www.youtube.com/watch?v=ObtW353dyKA" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Best Practices in Prompt Engineering", url: "https://changelog.com/practicalai/220" }
                        }
                    }
                },
                {
                    title: "AI Business Use Cases",
                    details: "Identify high-value opportunities for AI deployment in B2B enterprise software and middleware workflows.",
                    skills: "Use-case Prioritization, Business Feasibility Mapping",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: AI Business School Guide", url: "https://learn.microsoft.com/en-us/training/paths/ai-business-school-retail-consumer-goods/" }
                        },
                        "video": {
                            "English": { title: "Google Cloud: GenAI Use Cases Panel (500K+ Views)", url: "https://www.youtube.com/watch?v=2IK3DFRnyQA" }
                        },
                        "audio": {
                            "English": { title: "NVIDIA AI Podcast: AI in Corporate Workflows", url: "https://blogs.nvidia.com/blog/category/deep-learning/ai-podcast/" }
                        }
                    }
                },
                {
                    title: "AI Ethics & Governance",
                    details: "Study fairness, bias, compliance (GDPR, CCPA), and customer data protection when querying external generative models.",
                    skills: "Data Privacy, Ethical Guardrails, Corporate Policy",
                    resources: {
                        "document": {
                            "English": { title: "EU Digital Strategy: Ethics Guidelines for Trustworthy AI", url: "https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai" }
                        },
                        "video": {
                            "English": { title: "Microsoft Learn: Responsible AI Essentials (100K+ Views)", url: "https://www.youtube.com/watch?v=91i76Cj7kRk" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Governance and AI Safety", url: "https://changelog.com/practicalai/172" }
                        }
                    }
                },
                {
                    title: "AI Productivity Tools",
                    details: "Utilize AI-powered assistants for document summarization, scheduling, meeting transcription, and automated drafting.",
                    skills: "Productivity Acceleration, Copilot Integration",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Support: Copilot in Office Guide", url: "https://support.microsoft.com/en-us/copilot" }
                        },
                        "video": {
                            "English": { title: "Microsoft 365: Copilot Demonstration Video (2M+ Views)", url: "https://www.youtube.com/watch?v=S7xTBa93TX8" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Leveraging AI in Daily Operations", url: "https://changelog.com/practicalai/240" }
                        }
                    }
                }
            ]
        },
        "Intermediate": {
            title: "AI Business Integration Consultant (Intermediate)",
            welcome: "Welcome to the Consulting Intermediate track. Learn strategy frameworks, enterprise service bus integrations, ROI math, solution designs, and agentic workflows.",
            modules: [
                {
                    title: "AI Strategy & Adoption Frameworks",
                    details: "Establish organizational frameworks to evaluate company AI readiness, select models, and plan deployment phases.",
                    skills: "Strategic Roadmapping, Change Management Basics",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: Define an AI Strategy", url: "https://learn.microsoft.com/en-us/training/modules/define-ai-strategy/" }
                        },
                        "video": {
                            "English": { title: "Google Cloud: Enterprise AI Adoption Framework (200K+ Views)", url: "https://www.youtube.com/watch?v=680wL3a2zCg" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Building the Enterprise AI Roadmap", url: "https://www.latent.space/p/enterprise-ai-roadmap" }
                        }
                    }
                },
                {
                    title: "AI for Enterprise Integration",
                    details: "Connect LLM gateways securely into integration pipelines (e.g. IBM, Cleo, Boomi, MuleSoft) using REST APIs and message queues.",
                    skills: "API Gateways, Enterprise Integration Patterns",
                    resources: {
                        "document": {
                            "English": { title: "MuleSoft Developer Portal: API-led AI Integrations", url: "https://developer.mulesoft.com/" }
                        },
                        "video": {
                            "English": { title: "MuleSoft Integration Patterns Walkthrough (150K+ Views)", url: "https://www.youtube.com/watch?v=jW93uT71Fas" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Middleware API Orchestration", url: "https://changelog.com/practicalai/234" }
                        }
                    }
                },
                {
                    title: "AI ROI Measurement",
                    details: "Calculate token consumption rates, API subscription overheads, implementation latency, and compare against manual work-hour savings.",
                    skills: "Cost-Benefit Calculations, Token Math",
                    resources: {
                        "document": {
                            "English": { title: "IBM Sterling: Cost Calculator and ROI Documentation", url: "https://www.ibm.com/docs/en/sterling-b2b-integrator/6.2.0" }
                        },
                        "video": {
                            "English": { title: "Google Cloud: The ROI of Generative AI in Production (100K+ Views)", url: "https://www.youtube.com/watch?v=bN8w5tB8-h0" }
                        },
                        "audio": {
                            "English": { title: "NVIDIA AI Podcast: Token Economics and GPU Costing", url: "https://blogs.nvidia.com/blog/category/deep-learning/ai-podcast/" }
                        }
                    }
                },
                {
                    title: "AI Solution Design",
                    details: "Map complex integration blueprints connecting user forms, enterprise service buses (ESBs), databases, and AI endpoints.",
                    skills: "Integration Flowcharts, High-level Design",
                    resources: {
                        "document": {
                            "English": { title: "LangChain Architecture and Solutions Guide", url: "https://python.langchain.com/" }
                        },
                        "video": {
                            "English": { title: "LangChain Architecture Design Principles (300K+ Views)", url: "https://www.youtube.com/watch?v=tcqEUSNcGHg" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Designing Enterprise AI Systems", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI Workflow Automation",
                    details: "Design loops for routing client logs, auto-translating document standards, and raising automated incident alerts.",
                    skills: "Automation Mapping, Self-healing Workflows",
                    resources: {
                        "document": {
                            "English": { title: "Boomi Community: Automated Middleware Integrations", url: "https://community.boomi.com/" }
                        },
                        "video": {
                            "English": { title: "Automating Workflows with LLMs & Connectors (250K+ Views)", url: "https://www.youtube.com/watch?v=Hpq2lXbV-5M" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Workflow Automation Pipelines", url: "https://changelog.com/practicalai/215" }
                        }
                    }
                },
                {
                    title: "AI Agents Overview",
                    details: "Understand basic autonomous agent patterns (ReAct loop, function calling, external tool access).",
                    skills: "Agent Mechanics, Tool Access Gating",
                    resources: {
                        "document": {
                            "English": { title: "CrewAI Multi-Agent Frameworks Guide", url: "https://docs.crewai.com/" }
                        },
                        "video": {
                            "English": { title: "CrewAI Agent Tutorials & Custom Tool Setups (300K+ Views)", url: "https://www.youtube.com/watch?v=n-Z0cT6rB4k" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: AI Agents and Tool Calling", url: "https://www.latent.space/" }
                        }
                    }
                }
            ]
        },
        "Expert": {
            title: "AI Business Integration Consultant (Expert)",
            welcome: "Welcome to the Consulting Expert track. Master enterprise AI transformation, governance, risk assessments, consulting methodologies, and architectural guidelines.",
            modules: [
                {
                    title: "AI Transformation Programs",
                    details: "Lead company-wide cognitive upgrade programs. Structure training, manage user adoption, and transition legacy business processes.",
                    skills: "Corporate Transformation, Organizational Alignment",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: AI Business Strategy", url: "https://learn.microsoft.com/en-us/training/paths/ai-business-school/" }
                        },
                        "video": {
                            "English": { title: "Stanford Online: Foundation Models & Enterprise Transformation (300K+ Views)", url: "https://www.youtube.com/watch?v=Vl8dF55n9q0" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Leading AI Transformation", url: "https://changelog.com/practicalai/201" }
                        }
                    }
                },
                {
                    title: "Enterprise AI Architecture",
                    details: "Design redundant multi-tenant model gateways, load-balancing structures, semantic caches, and secure internal API gateways.",
                    skills: "Corporate System Design, Scalable AI Middleware",
                    resources: {
                        "document": {
                            "English": { title: "OpenAI: Enterprise Deployments Guide", url: "https://platform.openai.com/docs/guides/enterprise" }
                        },
                        "video": {
                            "English": { title: "OpenAI DevDay: Scaling AI Architectures (1M+ Views)", url: "https://www.youtube.com/watch?v=Ukn8yE1w85E" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Enterprise Infrastructure Deployments", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI Governance Frameworks",
                    details: "Establish standard operational guidelines for auditing AI logs, managing bias, and certifying compliance with regional laws.",
                    skills: "Governance Planning, Policy Creation",
                    resources: {
                        "document": {
                            "English": { title: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" }
                        },
                        "video": {
                            "English": { title: "Responsible AI Governance Overview (100K+ Views)", url: "https://www.youtube.com/watch?v=91i76Cj7kRk" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: NIST and Corporate Governance", url: "https://changelog.com/practicalai/198" }
                        }
                    }
                },
                {
                    title: "AI Risk Management",
                    details: "Address vulnerabilities including prompt injection, model drift, license compliance, data leaks, and hallucination containment.",
                    skills: "Security Assessment, Vulnerability Analysis",
                    resources: {
                        "document": {
                            "English": { title: "OWASP Top 10 for LLMs Official Guide", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" }
                        },
                        "video": {
                            "English": { title: "OWASP LLM Vulnerabilities & Mitigation Video (150K+ Views)", url: "https://www.youtube.com/watch?v=x5V1EAVxYEE" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: AI Security Risks and Jailbreaks", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI Consulting Methodologies",
                    details: "Structure consulting workflows to assist external client partners in implementing AI solutions within their infrastructure.",
                    skills: "Triage Consulting, Technical Discovery",
                    resources: {
                        "document": {
                            "English": { title: "IBM Sterling: Technology Consulting Guides", url: "https://www.ibm.com/docs/en/sterling-b2b-integrator/6.2.0" }
                        },
                        "video": {
                            "English": { title: "AI Assessment & Discovery Sessions (YouTube)", url: "https://www.youtube.com/watch?v=Hpq2lXbV-5M" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Consulting on Custom LLM Implementations", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI-led Digital Transformation",
                    details: "Modernize legacy systems by introducing autonomous agents, self-healing database schemas, and intelligent integration layers.",
                    skills: "Transformative Strategy, AI Automation Systems",
                    resources: {
                        "document": {
                            "English": { title: "Google Cloud: Generative AI for Executives", url: "https://cloud.google.com/training/courses/generative-ai-fundamentals" }
                        },
                        "video": {
                            "English": { title: "Enterprise Service Mesh and Cognitive Integration", url: "https://www.youtube.com/watch?v=jW93uT71Fas" }
                        },
                        "audio": {
                            "English": { title: "NVIDIA AI Podcast: Future of AI-led Networks", url: "https://blogs.nvidia.com/blog/category/deep-learning/ai-podcast/" }
                        }
                    }
                }
            ]
        }
    },
    "Support": {
        "Beginner": {
            title: "AI Support Specialist (Beginner)",
            welcome: "Welcome to the Support Beginner track. You will learn to use generative AI to analyze error logs, write prompts for ticket summaries, format internal wiki knowledge bases, and utilize productivity tools.",
            modules: [
                {
                    title: "AI Fundamentals",
                    details: "Introduction to generative text models, token constraints, and NLP concepts applicable to customer help desk tickets.",
                    skills: "Basic AI Vocabulary, Token Awareness",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: AI Concepts", url: "https://learn.microsoft.com/en-us/training/paths/get-started-with-artificial-intelligence-on-azure/" }
                        },
                        "video": {
                            "English": { title: "Machine Learning Basics (freeCodeCamp - 3M+ Views)", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Understanding Language Models", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "Prompt Engineering",
                    details: "Draft prompts to analyze support requests, extract technical error codes, and translate technical descriptions into simple steps.",
                    skills: "Support Prompt Design, Schema Structuring",
                    resources: {
                        "document": {
                            "English": { title: "Prompt Engineering Guide (DAIR.AI)", url: "https://www.promptingguide.ai/" }
                        },
                        "video": {
                            "English": { title: "Prompt Engineering Course (freeCodeCamp - 1.5M+ Views)", url: "https://www.youtube.com/watch?v=ObtW353dyKA" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Support Prompt Design", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI for Ticket Analysis",
                    details: "Use LLMs to summarize long ticket threads, categorize issues (Connectivity, Mapping, License), and identify customer sentiment.",
                    skills: "Ticket Classification, Sentiment Analysis",
                    resources: {
                        "document": {
                            "English": { title: "OWASP LLM Vulnerability Overview", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" }
                        },
                        "video": {
                            "English": { title: "AI-Assisted Incident Summarization", url: "https://www.youtube.com/watch?v=3nC4T5VbV-o" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Helpdesk Classification Systems", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI for Knowledge Management",
                    details: "Create clear documentation, transform quick developer notes into clean, structured Markdown KB articles using AI formatting assistants.",
                    skills: "Markdown Structuring, Knowledge Base Design",
                    resources: {
                        "document": {
                            "English": { title: "Google AI developer: Documentation Guidelines", url: "https://ai.google.dev/" }
                        },
                        "video": {
                            "English": { title: "AI Content Creation and Management (YouTube)", url: "https://www.youtube.com/watch?v=S7xTBa93TX8" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Wiki and Documentation Systems", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Productivity Tools",
                    details: "Use chat extensions to write faster incident reports, draft replies, and find command syntax.",
                    skills: "Ticket Intake Acceleration, Reply Drafting",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Support: Copilot guidelines", url: "https://support.microsoft.com/en-us/copilot" }
                        },
                        "video": {
                            "English": { title: "Triage Acceleration Demonstration Video", url: "https://www.youtube.com/watch?v=S7xTBa93TX8" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Daily Triage Optimization", url: "https://changelog.com/practicalai" }
                        }
                    }
                }
            ]
        },
        "Intermediate": {
            title: "AI Support Specialist (Intermediate)",
            welcome: "Welcome to the Support Intermediate track. Learn troubleshooting diagnostics, root cause evaluation, knowledge base compilation, deployment of chatbots, and custom alerts.",
            modules: [
                {
                    title: "AI Assisted Troubleshooting",
                    details: "Design diagnostics guides using LLMs to suggest next-step commands based on raw error logs.",
                    skills: "Diagnostic Triage, Log Tracing",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: Diagnostic Guide", url: "https://learn.microsoft.com/en-us/training/paths/get-started-with-artificial-intelligence-on-azure/" }
                        },
                        "video": {
                            "English": { title: "Triage Connection Errors Walkthrough", url: "https://www.youtube.com/watch?v=3nC4T5VbV-o" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Debugging Server Outages", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Powered Root Cause Analysis",
                    details: "Analyze trace files and source code mapping rules with AI to identify exception loops.",
                    skills: "RCA Diagnostics, Schema Audits",
                    resources: {
                        "document": {
                            "English": { title: "Google AI Developer: RCA and log models", url: "https://ai.google.dev/" }
                        },
                        "video": {
                            "English": { title: "Debugging Custom Middleware Scripts with LLMs", url: "https://www.youtube.com/watch?v=x5V1EAVxYEE" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Troubleshooting Integration Mapping", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Knowledge Base Creation",
                    details: "Convert closed support tickets into search-friendly technical articles, maintaining a consistent technical glossary.",
                    skills: "Technical Glossary Design, KB Structuring",
                    resources: {
                        "document": {
                            "English": { title: "Google AI: Documentation Best Practices", url: "https://ai.google.dev/" }
                        },
                        "video": {
                            "English": { title: "Generating Technical Articles with LLMs", url: "https://www.youtube.com/watch?v=S7xTBa93TX8" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Structured Documentation Pipelines", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Chatbots",
                    details: "Build and deploy support agents capable of querying documentation to answer simple customer connectivity queries.",
                    skills: "Chatbot Orchestration, Threshold Tuning",
                    resources: {
                        "document": {
                            "English": { title: "Hugging Face Tasks: Conversational Engines", url: "https://huggingface.co/tasks/conversational" }
                        },
                        "video": {
                            "English": { title: "Building a RAG-Powered Chatbot Tutorial", url: "https://www.youtube.com/watch?v=tcqEUSNcGHg" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Support Bots in Production", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Monitoring & Alerting",
                    details: "Deploy AI alerts that analyze network traffic trends and flag unusual packet sizes before outages occur.",
                    skills: "Anomaly Detection, Proactive Monitoring",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: Monitor and Alerting Essentials", url: "https://learn.microsoft.com/en-us/training/" }
                        },
                        "video": {
                            "English": { title: "AI Anomaly Detection Walkthrough (YouTube)", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" }
                        },
                        "audio": {
                            "English": { title: "NVIDIA AI Podcast: Metric Observability", url: "https://blogs.nvidia.com/blog/category/deep-learning/ai-podcast/" }
                        }
                    }
                }
            ]
        },
        "Expert": {
            title: "AI Support Specialist (Expert)",
            welcome: "Welcome to the Support Expert track. Learn to design autonomous operations networks, incident predictors, service desk automation pipelines, and observability frameworks.",
            modules: [
                {
                    title: "AI Driven Operations",
                    details: "Deploy self-healing configurations. Configure monitoring agents that restart processes or update routing based on AI predictions.",
                    skills: "AIOps Architectures, Infrastructure Auto-scaling",
                    resources: {
                        "document": {
                            "English": { title: "NIST: Observability and Operations Guidelines", url: "https://www.nist.gov/" }
                        },
                        "video": {
                            "English": { title: "Scaling Deployments with AI Triage Engines", url: "https://www.youtube.com/watch?v=Hpq2lXbV-5M" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Operations and Cognitive Middleware", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "Autonomous Support Agents",
                    details: "Design agents that can retrieve tickets, call system APIs to check server health, and suggest hotfixes.",
                    skills: "Support Agent meshes, ReAct Loop Design",
                    resources: {
                        "document": {
                            "English": { title: "CrewAI Multi-Agent Frameworks Documentation", url: "https://docs.crewai.com/" }
                        },
                        "video": {
                            "English": { title: "LangChain: Autonomous Agent Workflows Video (300K+ Views)", url: "https://www.youtube.com/watch?v=QA862QJ3lU0" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Designing Multi-Agent Meshes", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI Incident Prediction",
                    details: "Construct forecast models analyzing network throughput and log message frequency to predict server resource constraints.",
                    skills: "Incident Forecasting, Predictive Metrics",
                    resources: {
                        "document": {
                            "English": { title: "Google AI: Log Forecasting Docs", url: "https://ai.google.dev/" }
                        },
                        "video": {
                            "English": { title: "Time-Series Incident Forecasting Guide (YouTube)", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Log Analytics and Anomaly Forecasts", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Service Desk Automation",
                    details: "Automate intake, classification, initial response, diagnostic logs collection, and final resolution routing using agent meshes.",
                    skills: "Service Desk Orchestration, Ticket Routing Loops",
                    resources: {
                        "document": {
                            "English": { title: "MuleSoft Developer Portal: Service Automation", url: "https://developer.mulesoft.com/" }
                        },
                        "video": {
                            "English": { title: "Integrating LLMs into Ticketing Systems (YouTube)", url: "https://www.youtube.com/watch?v=jW93uT71Fas" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Building Automated Ticketing Engines", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Observability",
                    details: "Track latency, cost-per-ticket, accuracy, and rate limits of all AI models active in the support operations center.",
                    skills: "Observability Metrics, Semantic Auditing",
                    resources: {
                        "document": {
                            "English": { title: "Pinecone: Observability and Similarity Search Guide", url: "https://www.pinecone.io/learn/retrieval-augmented-generation/" }
                        },
                        "video": {
                            "English": { title: "Observability Tools & Latent Search Metrics", url: "https://www.youtube.com/watch?v=tcqEUSNcGHg" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Observability Metrics in Support Operations", url: "https://changelog.com/practicalai" }
                        }
                    }
                }
            ]
        }
    },
    "Product Development": {
        "Beginner": {
            title: "AI Developer (Beginner)",
            welcome: "Welcome to the Product Development Beginner track. Learn AI programming fundamentals: Python, prompt engineering, GitHub Copilot coding acceleration, and LLM architecture basics.",
            modules: [
                {
                    title: "AI Fundamentals",
                    details: "Core machine learning mechanics, neural network layers, weights, backpropagation, and transformer attention systems.",
                    skills: "Core ML Concepts, Neural Networks",
                    resources: {
                        "document": {
                            "English": { title: "Hugging Face NLP Course: Transformers", url: "https://huggingface.co/learn/nlp-course/" }
                        },
                        "video": {
                            "English": { title: "Neural Networks: Zero to Hero (Andrej Karpathy)", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUbmd1A" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Transformer Basics and Tokenization", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "Python for AI",
                    details: "Python packages essential for AI development (NumPy, Pandas, PyTorch basics) and calling external APIs.",
                    skills: "Python Scripting, Tensor Math, NumPy/Pandas",
                    resources: {
                        "document": {
                            "English": { title: "NumPy User Guide: Absolute Beginners", url: "https://numpy.org/doc/stable/user/absolute_beginners.html" }
                        },
                        "video": {
                            "English": { title: "Python Tutorial for Beginners (Mosh - 40M+ Views)", url: "https://www.youtube.com/watch?v=eWRfhZUzrEs" },
                            "German": { title: "Python Programmieren lernen (Morpheus - 500K+ Views)", url: "https://www.youtube.com/playlist?list=PLNmsVeXQZj7q0345eqLk0TOq2t58zXS2h" },
                            "Tamil": { title: "Logic First Tamil: Python Complete Course (1.5M+ Views)", url: "https://www.youtube.com/playlist?list=PLYM2_EX_xVvVXm005Gt5unmqW6GGMjHxa" },
                            "Telugu": { title: "Python Complete Telugu Course (Coding Telugu - 200K+ Views)", url: "https://www.youtube.com/playlist?list=PLfVvK_8D5FcsfL-G-C-X68vEdfX1l38zK" },
                            "Hindi": { title: "Python Course for Beginners (CodeWithHarry - 5M+ Views)", url: "https://www.youtube.com/playlist?list=PLu0W_9lII9agWH1-J9jSiQFHCH4JyJH4x" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Python packages and libraries", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "Prompt Engineering",
                    details: "Write system prompts, configure temperature/top-p, and use JSON schema constraints to format LLM outputs.",
                    skills: "System Prompts, Schema Validation, API Parameter Configuration",
                    resources: {
                        "document": {
                            "English": { title: "OpenAI: Prompt Engineering Guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" }
                        },
                        "video": {
                            "English": { title: "Prompt Engineering for Developers (freeCodeCamp)", url: "https://www.youtube.com/watch?v=ObtW353dyKA" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Programmatic Prompt Pipelines", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "GitHub Copilot",
                    details: "Master keyboard shortcuts, context comments, and test script generation using IDE coding assistants.",
                    skills: "Copilot Acceleration, Unit Test Scripting",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: GitHub Copilot Path", url: "https://learn.microsoft.com/en-us/training/paths/copilot/" }
                        },
                        "video": {
                            "English": { title: "GitHub Copilot Best Practices & Tips (YouTube - 500K+ Views)", url: "https://www.youtube.com/watch?v=Fi3AJZZlgu4" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Copilot and Coding Assistants", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "LLM Basics",
                    details: "Transformer encoder-decoder architectures, context sizes, and fine-tuning vs retrieval patterns.",
                    skills: "LLM Architecture, Quantization foundations",
                    resources: {
                        "document": {
                            "English": { title: "Hugging Face Course: LLM Basics", url: "https://huggingface.co/learn/nlp-course/" }
                        },
                        "video": {
                            "English": { title: "Transformers and Attention Mechanism (Karpathy - 2M+ Views)", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: LLM Windows and Context Limits", url: "https://www.latent.space/" }
                        }
                    }
                }
            ]
        },
        "Intermediate": {
            title: "AI Developer (Intermediate)",
            welcome: "Welcome to the Product Development Intermediate track. Learn machine learning fundamentals, RAG implementations, vector databases, LangChain, and Model Context Protocol (MCP).",
            modules: [
                {
                    title: "Machine Learning Fundamentals",
                    details: "Supervised and unsupervised learning, evaluation metrics (precision, recall, F1), regression, and classification algorithms.",
                    skills: "ML Model Selection, Model Validation",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: Machine Learning Path", url: "https://learn.microsoft.com/en-us/training/paths/create-machine-learning-models/" }
                        },
                        "video": {
                            "English": { title: "Machine Learning for Beginners (freeCodeCamp - 3M+ Views)", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" },
                            "German": { title: "Machine Learning Einführung (Morpheus - 100K+ Views)", url: "https://www.youtube.com/playlist?list=PLNmsVeXQZj7qK545N-4Z4_Agn1U37p4Y7" },
                            "Tamil": { title: "Machine Learning Tutorials (Bigdatapedia - 150K+ Views)", url: "https://www.youtube.com/playlist?list=PLjVLYmrlmjGfq7m1L44k9-7FshR1pA97j" },
                            "Telugu": { title: "Machine Learning Telugu Course (Nerchuko - 150K+ Views)", url: "https://www.youtube.com/playlist?list=PLVG0Zju2HPJe0bhmV6l1MEE-6h0MG-20P" },
                            "Hindi": { title: "Machine Learning with Python (CodeWithHarry - 500K+ Views)", url: "https://www.youtube.com/playlist?list=PLu0W_9lII9ai6fAMHp-acBmJONT7Y4BSG" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Traditional ML vs LLMs", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "RAG Applications",
                    details: "Implement document loaders, recursive character chunking, embedding generation, and semantic query matching.",
                    skills: "Embedding Models, Document Loaders, Semantic Search Indexing",
                    resources: {
                        "document": {
                            "English": { title: "Pinecone: Retrieval-Augmented Generation Handbook", url: "https://www.pinecone.io/learn/retrieval-augmented-generation/" }
                        },
                        "video": {
                            "English": { title: "RAG Pipeline Walkthrough (YouTube - 300K+ Views)", url: "https://www.youtube.com/watch?v=tcqEUSNcGHg" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Production RAG implementations", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI APIs",
                    details: "Integrate APIs from OpenAI, Anthropic, Google Gemini, and Hugging Face, implementing retry logic and rate limit handlers.",
                    skills: "API Integration, Exception Handlers",
                    resources: {
                        "document": {
                            "English": { title: "OpenAI: API Platform reference docs", url: "https://platform.openai.com/docs/" }
                        },
                        "video": {
                            "English": { title: "Google Gemini: API Implementation Guide (YouTube - 400K+ Views)", url: "https://www.youtube.com/watch?v=jV1vkHv4sk8" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Interfacing with Model APIs", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Agents",
                    details: "Build single-agent loops that use tool calling to interact with external databases and APIs.",
                    skills: "Agent Loops, Tool Calling, Function Mapping",
                    resources: {
                        "document": {
                            "English": { title: "Anthropic: Tool Use (Function Calling) Docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use" }
                        },
                        "video": {
                            "English": { title: "Building LLM Agents with Tool Calling (YouTube - 300K+ Views)", url: "https://www.youtube.com/watch?v=Fi3AJZZlgu4" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Agent Tooling Pipelines", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "Vector Databases",
                    details: "Setup and query vector indexes (Milvus, Pinecone, Chroma) using different distance metrics (Cosine, L2).",
                    skills: "HNSW indexes, Vector Storage Queries",
                    resources: {
                        "document": {
                            "English": { title: "Pinecone: Vector Databases Guide", url: "https://www.pinecone.io/learn/vector-database/" }
                        },
                        "video": {
                            "English": { title: "Vector Search and Vector Databases Course (YouTube - 2M+ Views)", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Vector DB deployments", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "LangChain",
                    details: "Use LangChain to build chains, manage memory states, format prompts, and parse outputs.",
                    skills: "Chain Configuration, Output Parsers",
                    resources: {
                        "document": {
                            "English": { title: "LangChain Developer Documentation", url: "https://python.langchain.com/" }
                        },
                        "video": {
                            "English": { title: "LangChain Crash Course (YouTube - 500K+ Views)", url: "https://www.youtube.com/watch?v=tcqEUSNcGHg" },
                            "German": { title: "AI-Tools & LangChain Einführung (the native web - 100K+ Views)", url: "https://www.youtube.com/watch?v=T1VjW2a23Jk" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: The LangChain Ecosystem", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "MCP (Model Context Protocol)",
                    details: "Introduction to MCP. Build custom MCP servers to connect internal data sources (databases, files) to IDE coding assistants.",
                    skills: "MCP Servers, Context Integration",
                    resources: {
                        "document": {
                            "English": { title: "Model Context Protocol (MCP) Official Documentation", url: "https://modelcontextprotocol.io/" }
                        },
                        "video": {
                            "English": { title: "Model Context Protocol Introduction & Demo (Anthropic - 100K+ Views)", url: "https://www.youtube.com/watch?v=F3_8fV42iP0" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: MCP Standard Release Interview", url: "https://www.latent.space/" }
                        }
                    }
                }
            ]
        },
        "Expert": {
            title: "AI Developer (Expert)",
            welcome: "Welcome to the Product Development Expert track. Master Agentic AI, multi-agent frameworks, model fine-tuning, scalable model hosting, MLOps, security guardrails, and enterprise integrations.",
            modules: [
                {
                    title: "Agentic AI",
                    details: "Build autonomous loops with self-correction systems, memory persistence, and dynamic tool selection.",
                    skills: "Autonomous Workflow Design, Self-Correction loops",
                    resources: {
                        "document": {
                            "English": { title: "Anthropic: Building Agentic Systems Docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use" }
                        },
                        "video": {
                            "English": { title: "Agentic Design Patterns & loops (YouTube - 300K+ Views)", url: "https://www.youtube.com/watch?v=Fi3AJZZlgu4" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Shift to Agentic Pipelines", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "Multi-Agent Systems",
                    details: "Implement supervisor architectures and multi-agent task execution models using LangGraph or CrewAI.",
                    skills: "LangGraph Orchestration, CrewAI setups",
                    resources: {
                        "document": {
                            "English": { title: "LangGraph Developer Guide: Multi-Agent Systems", url: "https://langchain-ai.github.io/langgraph/" }
                        },
                        "video": {
                            "English": { title: "Multi-Agent Collaboration with CrewAI & LangGraph (YouTube - 250K+ Views)", url: "https://www.youtube.com/watch?v=QA862QJ3lU0" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Multi-Agent Collaboration", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "Fine Tuning",
                    details: "Prepare datasets, configure LoRA/QLoRA parameters, train open-source models (LLaMA/Mistral), and validate outputs.",
                    skills: "PEFT Quantization, LoRA Parameter tuning",
                    resources: {
                        "document": {
                            "English": { title: "Hugging Face: LoRA and QLoRA Guide", url: "https://huggingface.co/docs/peft/index" }
                        },
                        "video": {
                            "English": { title: "Fine-Tuning LLaMA with QLoRA Tutorial (YouTube - 400K+ Views)", url: "https://www.youtube.com/watch?v=Q9AMwMFYV80" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Fine-Tuning open source models", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI Architecture",
                    details: "Deploy high-throughput models using vLLM and TensorRT-LLM, configuring continuous batching and KV cache size.",
                    skills: "vLLM hosting, Cache sizing optimizations",
                    resources: {
                        "document": {
                            "English": { title: "vLLM Inference Engine Developer Docs", url: "https://docs.vllm.ai/en/latest/" }
                        },
                        "video": {
                            "English": { title: "vLLM Setup and Latency Benchmarks (YouTube - 150K+ Views)", url: "https://www.youtube.com/watch?v=7_A4P3R4YQo" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: The vLLM Revolution", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "MLOps",
                    details: "Manage model registries, deploy CI/CD pipelines, track data drift, and monitor prediction accuracy.",
                    skills: "ML Pipelines, Drift Monitoring, CI/CD",
                    resources: {
                        "document": {
                            "English": { title: "Microsoft Learn: MLOps Guide", url: "https://learn.microsoft.com/en-us/training/paths/introduction-mlox/" }
                        },
                        "video": {
                            "English": { title: "MLOps Pipelines Demonstration Video (100K+ Views)", url: "https://www.youtube.com/watch?v=jW93uT71Fas" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: MLOps in Production Environments", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "AI Security",
                    details: "Mitigate prompt injection, insecure output validation, model theft, and data poisoning using guardrails.",
                    skills: "AI Safety Guardrails, Input sanitizations",
                    resources: {
                        "document": {
                            "English": { title: "OWASP Top 10 for LLM: Security checklist", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" }
                        },
                        "video": {
                            "English": { title: "AI Security & Prompt Injection Protections (150K+ Views)", url: "https://www.youtube.com/watch?v=x5V1EAVxYEE" }
                        },
                        "audio": {
                            "English": { title: "Latent Space: Securing AI Models", url: "https://www.latent.space/" }
                        }
                    }
                },
                {
                    title: "AI Product Development",
                    details: "Develop end-to-end applications incorporating LLMs, UI components, databases, and monitoring interfaces.",
                    skills: "AI Product Life Cycle, Software Integration",
                    resources: {
                        "document": {
                            "English": { title: "Google AI developer: Building Products", url: "https://ai.google.dev/" }
                        },
                        "video": {
                            "English": { title: "Building full-stack AI products (YouTube - 300K+ Views)", url: "https://www.youtube.com/watch?v=tcqEUSNcGHg" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Shipping Product AI loops", url: "https://changelog.com/practicalai" }
                        }
                    }
                },
                {
                    title: "Enterprise AI Integration",
                    details: "Connect custom LLMs securely into high-throughput ERP, database, and transaction processing networks.",
                    skills: "Middleware Connectors, Transaction scaling",
                    resources: {
                        "document": {
                            "English": { title: "MuleSoft Developer Portal: Enterprise AI integrations", url: "https://developer.mulesoft.com/" }
                        },
                        "video": {
                            "English": { title: "Enterprise Integrations with AI layers (YouTube - 150K+ Views)", url: "https://www.youtube.com/watch?v=jW93uT71Fas" }
                        },
                        "audio": {
                            "English": { title: "Practical AI: Middleware scaling patterns", url: "https://changelog.com/practicalai" }
                        }
                    }
                }
            ]
        }
    }
};
