/**
 * Career Accelerator Platform - app.js
 * Core application controller with redesigned data structure, state management, and split-pane DOM rendering.
 */

// ==========================================================================
// 1. CURRICULUM DATABASE (English Focus, High-Quality Curated Resources)
// ==========================================================================
const curriculumData = {
    "Consulting": {
        "Beginner": {
            title: "AI Business Integration Consultant (Beginner)",
            welcome: "Learn the foundations of Generative AI, prompt engineering, business use cases, and AI ethics & productivity tools in enterprise environments.",
            modules: [
                {
                    title: "AI Fundamentals",
                    details: "Core concepts of artificial intelligence, machine learning, and neural networks. Understand the core differences between classical programming and data-driven systems.",
                    skills: "AI Core Vocabulary, Machine Learning basics",
                    resources: {
                        reading: [
                            { title: "Microsoft AI for Beginners Course", url: "https://github.com/microsoft/ai-for-beginners" },
                            { title: "Google AI Overview", url: "https://ai.google/" },
                            { title: "Hugging Face LLM Course", url: "https://huggingface.co/learn/nlp-course/" },
                            { title: "OpenAI Academy Resources", url: "https://platform.openai.com/docs/" }
                        ],
                        videos: [
                            { title: "Generative AI for Beginners (Full Course)", url: "https://www.youtube.com/watch?v=O3F0AVd0nSc" },
                            { title: "Intro to Large Language Models (Andrej Karpathy)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
                            { title: "3Blue1Brown: But what is a neural network?", url: "https://www.youtube.com/watch?v=aircAruvnKk" }
                        ],
                        podcasts: [
                            { title: "Practical AI Podcast", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI Podcast", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "Generative AI Basics",
                    details: "Introduction to Large Language Models (LLMs), tokenization, embeddings, and context window mechanics. Understand how parameters affect model behavior.",
                    skills: "LLM Parameters, Context Windows, Token Limits",
                    resources: {
                        reading: [
                            { title: "IBM Guide to Generative AI", url: "https://www.ibm.com/topics/generative-ai" },
                            { title: "Cohere LLM University", url: "https://cohere.com/llmu" },
                            { title: "Google AI Overview", url: "https://ai.google/" },
                            { title: "Hugging Face Transformers Intro", url: "https://huggingface.co/docs/transformers/index" }
                        ],
                        videos: [
                            { title: "Intro to Large Language Models (Andrej Karpathy)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" }
                        ],
                        podcasts: [
                            { title: "Latent Space: GenAI Revolution", url: "https://www.latent.space/" },
                            { title: "Software Engineering Daily: GenAI Basics", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "ChatGPT & Prompt Engineering",
                    details: "Hands-on engineering of prompts for chat models. Learn zero-shot, few-shot, and role-based prompt patterns to generate structured enterprise outputs.",
                    skills: "Prompt Design, Personas, Few-shot Prompting",
                    resources: {
                        reading: [
                            { title: "DAIR.AI Prompt Engineering Guide", url: "https://www.promptingguide.ai/" },
                            { title: "OpenAI Prompt Engineering Guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
                            { title: "Anthropic Prompt Engineering Docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering" },
                            { title: "Learn Prompting Reference", url: "https://learnprompting.org/" }
                        ],
                        videos: [
                            { title: "Prompt Engineering Course for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=_ZvnD73m40o" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Writing Better Prompts", url: "https://changelog.com/practicalai" },
                            { title: "Practical AI: Writing Better Prompts", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Business Use Cases",
                    details: "Analyze business verticals (Sales, Marketing, HR, Ops) to identify automation hotspots, efficiency improvements, and cost reduction models.",
                    skills: "Use Case Discovery, ROI Assessment, Business Case Design",
                    resources: {
                        reading: [
                            { title: "McKinsey: The Economic Potential of GenAI", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier" },
                            { title: "McKinsey: The Economic Potential of GenAI", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/the-economic-potential-of-generative-ai-the-next-productivity-frontier" },
                            { title: "Microsoft AI Business School", url: "https://learn.microsoft.com/en-us/training/paths/ai-business-school/" },
                            { title: "McKinsey: Delivering Value with GenAI", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/delivering-value-with-generative-ai" }
                        ],
                        videos: [
                            { title: "Top Generative AI Use Cases | Gen AI Talk In 10", url: "https://www.youtube.com/watch?v=9WvmGwnHTjo" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: Business AI Applications", url: "https://twimlai.com/" },
                            { title: "Practical AI: Enterprise Use Cases", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Ethics & Governance",
                    details: "Study the social impact of AI, data privacy rules, model bias mitigation, governance frameworks, and international regulations.",
                    skills: "Ethical AI, Regulatory Compliance, Bias Audits",
                    resources: {
                        reading: [
                            { title: "EU AI Act Explorer", url: "https://artificialintelligenceact.eu/" },
                            { title: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
                            { title: "Microsoft Responsible AI Principles", url: "https://www.microsoft.com/en-us/ai/responsible-ai" },
                            { title: "UNESCO Recommendation on Ethics of AI", url: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics" }
                        ],
                        videos: [
                            { title: "IBM Technology: AI Ethics Explained", url: "https://www.youtube.com/watch?v=aGwYtUzMQUk" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: AI Ethics Podcast", url: "https://twimlai.com/" },
                            { title: "Practical AI: Ethics in Enterprise AI", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Productivity Tools",
                    details: "Master day-to-day tools like Microsoft Copilot, Notion AI, and Google Workspace integrations to accelerate content and workflow creation.",
                    skills: "Workspace Copilots, Automation Tools, Content Synthesis",
                    resources: {
                        reading: [
                            { title: "Microsoft 365 Copilot Overview", url: "https://support.microsoft.com/en-us/copilot" },
                            { title: "Google Workspace AI Guide", url: "https://workspace.google.com/solutions/ai/" },
                            { title: "Notion AI User Guide", url: "https://www.notion.so/help/guides/notion-ai-guide" },
                            { title: "Zapier AI Productivity Tools List", url: "https://zapier.com/blog/best-ai-productivity-tools/" }
                        ],
                        videos: [
                            { title: "Microsoft Developer: Microsoft Copilot Complete Tutorial", url: "https://www.youtube.com/watch?v=2vJVuOj0ul0" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Productivity Hacks", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Productivity & Copilots", url: "https://twimlai.com/" }
                        ]
                    }
                }
            ]
        },
        "Intermediate": {
            title: "AI Business Integration Consultant (Intermediate)",
            welcome: "Develop strategies for enterprise AI adoption, middleware solution design, workflow automations, and ROI analysis.",
            modules: [
                {
                    title: "AI Strategy & Adoption Frameworks",
                    details: "Synthesize corporate objectives with AI maturity models. Formulate scaling roadmaps, transformation frameworks, and cultural readiness checks.",
                    skills: "Corporate Strategy, Change Management, AI Maturity Models",
                    resources: {
                        reading: [
                            { title: "Microsoft AI Business School", url: "https://learn.microsoft.com/en-us/training/paths/ai-business-school/" },
                            { title: "BCG: Generative AI Strategy", url: "https://www.bcg.com/capabilities/artificial-intelligence/generative-ai" },
                            { title: "Deloitte: Generative AI Playbook", url: "https://www2.deloitte.com/us/en/pages/consulting/solutions/generative-artificial-intelligence.html" },
                            { title: "AWS Executive Insights: AI/ML Strategy", url: "https://aws.amazon.com/executive-insights/ai-ml/" }
                        ],
                        videos: [
                            { title: "Harvard Business School: AI Strategy", url: "https://www.youtube.com/watch?v=nxjATP8ghIE" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Enterprise AI Roadmap", url: "https://www.latent.space/" },
                            { title: "TWIML AI: AI Strategy & Governance", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI for Enterprise Integration",
                    details: "Connect AI endpoints cleanly into MuleSoft, Boomi, and legacy middleware systems. Design event brokers and API mesh gateways for high scale.",
                    skills: "API Mesh, Enterprise Service Bus, Middleware Connectors",
                    resources: {
                        reading: [
                            { title: "MuleSoft Developer AI Integrations", url: "https://developer.mulesoft.com/" },
                            { title: "Boomi AI Integration Services", url: "https://community.boomi.com/" },
                            { title: "IBM Sterling Integration Docs", url: "https://www.ibm.com/docs/en/sterling-b2b-integrator/6.2.0" },
                            { title: "Microsoft Azure Integration Architecture", url: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/integration-services" }
                        ],
                        videos: [
                            { title: "IBM Technology: What is MCP? Integrate AI Agents with Databases & APIs", url: "https://www.youtube.com/watch?v=eur8dUO9mvE" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Enterprise Integration Patterns", url: "https://changelog.com/practicalai" },
                            { title: "Software Engineering Daily: Enterprise AI", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "AI ROI Measurement",
                    details: "Create financial models measuring the direct impact of AI adoption. Track metrics, infrastructure costs, and resource reallocations.",
                    skills: "Financial Modeling, Cost Optimization, Business Value KPI",
                    resources: {
                        reading: [
                            { title: "Gartner: Measuring Generative AI ROI", url: "https://www.gartner.com/en/articles/how-to-measure-the-roi-of-generative-ai" },
                            { title: "Forrester: ROI of AI Implementations", url: "https://www.forrester.com/blogs/category/artificial-intelligence/" },
                            { title: "McKinsey: Delivering Value with GenAI", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights/delivering-value-with-generative-ai" },
                            { title: "IDC: Business Value of AI Insights", url: "https://www.idc.com/getdoc.jsp?containerId=US51457823" }
                        ],
                        videos: [
                            { title: "IBM Technology: ROI of Enterprise AI", url: "https://www.youtube.com/watch?v=jtpERp0Hxr4" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Calculating AI ROI", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: ROI of ML Systems", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Solution Design",
                    details: "Design complex pipelines connecting models, vector stores, API connectors, and UI components into high-availability systems.",
                    skills: "AI Solution Architecture, Pipeline Design, Tech Stack Selection",
                    resources: {
                        reading: [
                            { title: "LangChain Architecture Design", url: "https://python.langchain.com/" },
                            { title: "Microsoft Azure AI Architecture Guide", url: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/cognitive-services" },
                            { title: "Google Cloud AI Solution Templates", url: "https://cloud.google.com/architecture" },
                            { title: "AWS AI/ML Architecture Framework", url: "https://aws.amazon.com/architecture/ai-ml/" }
                        ],
                        videos: [
                            { title: "IBM: Designing AI Solutions", url: "https://www.youtube.com/watch?v=zYGDpG-pTho" }
                        ],
                        podcasts: [
                            { title: "Latent Space: AI Systems Design", url: "https://www.latent.space/" },
                            { title: "Practical AI: AI Architecture Solutions", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Workflow Automation",
                    details: "Integrate LLMs with automation platforms to execute decision logic, context processing, and automated actions.",
                    skills: "Automation Workflow Design, Decision Trees, Tool Integrations",
                    resources: {
                        reading: [
                            { title: "Zapier AI Workflows Guide", url: "https://zapier.com/blog/best-ai-productivity-tools/" },
                            { title: "Make.com AI Integrations Use Cases", url: "https://www.make.com/en/use-cases/ai" },
                            { title: "Microsoft Power Automate AI Builder", url: "https://learn.microsoft.com/en-us/ai-builder/flow-overview" },
                            { title: "UiPath AI Foundation Docs", url: "https://docs.uipath.com/ai-foundation" }
                        ],
                        videos: [
                            { title: "IBM Technology: RPA + AI Systems", url: "https://www.youtube.com/watch?v=OFq_CvRCpA0" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Automation Patterns", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: RPA & AI Ops", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Agents Overview",
                    details: "Learn agent concepts (planning, tool use, memory loops, multi-agent coordination) and explore frameworks.",
                    skills: "Agent Paradigms, Tool Calling, Planning Systems",
                    resources: {
                        reading: [
                            { title: "CrewAI Documentation", url: "https://docs.crewai.com/" },
                            { title: "LangGraph Stateful Agents Guide", url: "https://langchain-ai.github.io/langgraph/" },
                            { title: "Microsoft AutoGen Framework Docs", url: "https://microsoft.github.io/autogen/" },
                            { title: "Semantic Kernel Agent Docs", url: "https://learn.microsoft.com/en-us/semantic-kernel/" }
                        ],
                        videos: [
                            { title: "IBM Technology: What are AI Agents?", url: "https://www.youtube.com/watch?v=FwOTs4UxQS4" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Shift to Agentic Pipelines", url: "https://www.latent.space/" },
                            { title: "Practical AI: Building AI Agents", url: "https://changelog.com/practicalai" }
                        ]
                    }
                }
            ]
        },
        "Expert": {
            title: "AI Business Integration Consultant (Expert)",
            welcome: "Lead large scale AI transformation programs, master enterprise AI architecture, governance frameworks, and risk audits.",
            modules: [
                {
                    title: "AI Transformation Programs",
                    details: "Orchestrate enterprise-wide AI scaling initiatives. Model resource allocation, talent transformations, and baseline operational pivots.",
                    skills: "Scale Management, Operating Models, Program Strategy",
                    resources: {
                        reading: [
                            { title: "McKinsey: Scaling AI for the Enterprise", url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/scaling-ai-for-the-enterprise" },
                            { title: "HBR: How to Scale AI in Your Organization", url: "https://hbr.org/2021/09/how-to-scale-ai-in-your-organization" },
                            { title: "BCG: AI-Led Business Transformation", url: "https://www.bcg.com/capabilities/digital-technology-data/digital-transformation" },
                            { title: "Deloitte: Transforming with AI Guide", url: "https://www2.deloitte.com/us/en/insights/focus/cognitive-technologies.html" }
                        ],
                        videos: [
                            { title: "IBM Technology: AI-Led Digital Transformation", url: "https://www.youtube.com/watch?v=dG628PEN1fY" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: Scaling Enterprise Transformation", url: "https://twimlai.com/" },
                            { title: "Practical AI: Transformation Stories", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "Enterprise AI Architecture",
                    details: "Design secure, robust computing layers. Plan model load-balancing, zero-trust security integrations, and data residency compliance.",
                    skills: "Compliance Design, Load Balancing, Infrastructure Planning",
                    resources: {
                        reading: [
                            { title: "OpenAI Enterprise Deployment Guide", url: "https://platform.openai.com/docs/guides/enterprise" },
                            { title: "Anthropic: Scaling Enterprise Security", url: "https://www.anthropic.com/enterprise" },
                            { title: "Microsoft Azure AI Architecture Guideline", url: "https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/cognitive-services" },
                            { title: "Google Cloud Enterprise AI blueprint", url: "https://cloud.google.com/architecture" }
                        ],
                        videos: [
                            { title: "IBM Technology: Enterprise AI Architecture", url: "https://www.youtube.com/watch?v=vmFJDfzEeAI" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Enterprise AI Architectures", url: "https://www.latent.space/" },
                            { title: "Software Engineering Daily: Enterprise Scaling", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "AI Governance Frameworks",
                    details: "Implement model oversight pipelines. Track evaluation logs, bias audits, continuous feedback structures, and policy baselines.",
                    skills: "Ethics Compliance, Evaluation Audits, Policy Deployment",
                    resources: {
                        reading: [
                            { title: "NIST AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
                            { title: "Microsoft AI Governance Playbook", url: "https://www.microsoft.com/en-us/ai/responsible-ai" },
                            { title: "Google AI Governance Framework", url: "https://safety.google/principles/" },
                            { title: "WEF: AI Governance and Robotics Guide", url: "https://www.weforum.org/topics/artificial-intelligence-and-robotics/" }
                        ],
                        videos: [
                            { title: "IBM Technology: AI Governance Frameworks", url: "https://www.youtube.com/watch?v=s_YIZPqzdsM" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: AI Governance & Policy", url: "https://twimlai.com/" },
                            { title: "Practical AI: Compliance & Governance", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Risk Management",
                    details: "Identify model injection issues, secure sandbox environments, audit leak vector boundaries, and implement guardrail layers.",
                    skills: "Vulnerability Assessments, Injection Protections, Guardrails",
                    resources: {
                        reading: [
                            { title: "OWASP Top 10 for LLM Applications", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
                            { title: "MIT AI Risk Repository", url: "https://airisk.mit.edu/" },
                            { title: "NIST Trustworthy AI Guidelines", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
                            { title: "CSA: AI Security & Risks Guide", url: "https://cloudsecurityalliance.org/research/ai/" }
                        ],
                        videos: [
                            { title: "IBM Technology: Risks of Large Language Models", url: "https://www.youtube.com/watch?v=r4kButlDLUc" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Securing AI Models", url: "https://www.latent.space/" },
                            { title: "Practical AI: AI Security & Risk Mitigation", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Consulting Methodologies",
                    details: "Structure business readiness discoveries. Run requirements gathering, construct roadmap definitions, and map technical alignment steps.",
                    skills: "Consulting Frameworks, Assessment Runs, Case Delivery",
                    resources: {
                        reading: [
                            { title: "McKinsey Consulting Methodologies", url: "https://www.mckinsey.com/" },
                            { title: "Deloitte AI Consulting Frameworks", url: "https://www2.deloitte.com/" },
                            { title: "Gartner: AI Consulting Engagement Guide", url: "https://www.gartner.com/" },
                            { title: "Accenture AI Assessment Playbooks", url: "https://www.accenture.com/us-en/insights/artificial-intelligence-summary-index" }
                        ],
                        videos: [
                            { title: "How to Build an AI Consulting Business (AI Audit Framework)", url: "https://www.youtube.com/watch?v=mqgKqDwkn3o" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: Consulting & Implementation Methodology", url: "https://twimlai.com/" },
                            { title: "Practical AI: Consulting & AI Readiness Assessments", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI-led Digital Transformation",
                    details: "Deploy systems restructuring business processes. Connect autonomous agents, business logic engines, and human feedback loops.",
                    skills: "Restructuring Strategy, Feedback Loop Integration, Automation Scaling",
                    resources: {
                        reading: [
                            { title: "Harvard Business School: AI-led Transformation", url: "https://hbr.org/" },
                            { title: "McKinsey: Digital Transformation with AI", url: "https://www.mckinsey.com/capabilities/mckinsey-digital/our-insights" },
                            { title: "BCG: Transforming Operations with GenAI", url: "https://www.bcg.com/" },
                            { title: "PwC: AI-driven Digital Transformation", url: "https://www.pwc.com/" }
                        ],
                        videos: [
                            { title: "IBM Technology: AI-Led Digital Transformation", url: "https://www.youtube.com/watch?v=all8mYI3CJ8" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Digital Transformation in Middleware", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: AI and Enterprise Operations", url: "https://twimlai.com/" }
                        ]
                    }
                }
            ]
        }
    },
    "Support": {
        "Beginner": {
            title: "AI Customer Support Specialist (Beginner)",
            welcome: "Get introduced to AI fundamentals, prompt engineering, ticket analysis automation, and knowledge base structures.",
            modules: [
                {
                    title: "AI Fundamentals",
                    details: "Core concepts of machine learning, classification, and language models. Learn how algorithms parse customer intent datasets.",
                    skills: "Machine Learning, Intent Classification, Support Dataset Basics",
                    resources: {
                        reading: [
                            { title: "Microsoft AI for Beginners Course", url: "https://github.com/microsoft/ai-for-beginners" },
                            { title: "IBM: Machine Learning for Support", url: "https://www.ibm.com/topics/machine-learning" },
                            { title: "Google AI Overview", url: "https://ai.google/" },
                            { title: "Hugging Face NLP Course", url: "https://huggingface.co/learn/nlp-course/" }
                        ],
                        videos: [
                            { title: "Generative AI for Beginners (Full Course)", url: "https://www.youtube.com/watch?v=O3F0AVd0nSc" },
                            { title: "Intro to Large Language Models (Andrej Karpathy)", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
                            { title: "freeCodeCamp: Machine Learning for Everybody Full Course", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" }
                        ],
                        podcasts: [
                            { title: "Practical AI Podcast", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI Podcast", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "Prompt Engineering",
                    details: "Learn prompt formats to extract ticket parameters, sanitize input text, and generate draft client communications.",
                    skills: "Structured Outputs, Context Injectors, Prompt Security",
                    resources: {
                        reading: [
                            { title: "DAIR.AI Prompt Engineering Guide", url: "https://www.promptingguide.ai/" },
                            { title: "OpenAI Prompt Guide", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
                            { title: "Anthropic Prompt Design docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering" },
                            { title: "Learn Prompting Reference", url: "https://learnprompting.org/" }
                        ],
                        videos: [
                            { title: "Prompt Engineering Course for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=_ZvnD73m40o" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Writing Prompts", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Prompt Engineering", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI for Ticket Analysis",
                    details: "Deploy systems reading ticket text to evaluate issue severity, classify product areas, and flag escalation parameters.",
                    skills: "Sentiment Scoring, Ticket Tagging, Routing Rules",
                    resources: {
                        reading: [
                            { title: "Zendesk: AI for Support Ticketing", url: "https://www.zendesk.com/service/ai/" },
                            { title: "Salesforce: AI Ticket Triage & Routing", url: "https://www.salesforce.com/products/service-cloud/features/ai-customer-service/" },
                            { title: "Freshworks: AI Ticket Analytics", url: "https://www.freshworks.com/freshservice/" },
                            { title: "HubSpot: Service Ticket Automation", url: "https://www.hubspot.com/products/service" }
                        ],
                        videos: [
                            { title: "AI-Assisted Ticket Summarization", url: "https://www.youtube.com/watch?v=K8lI2fD6GZg" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Support Automation", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Customer Support AI", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI for Knowledge Management",
                    details: "Use RAG indices and vector databases to surface relevant support articles in real-time for customer queries.",
                    skills: "RAG Retrieval, Knowledge Indexing, Vector Search",
                    resources: {
                        reading: [
                            { title: "Microsoft Learn: KM with Copilot", url: "https://learn.microsoft.com/en-us/training/modules/copilot-knowledge-management/" },
                            { title: "Google Cloud: Knowledge Base Search Agent Builder", url: "https://cloud.google.com/solutions/agent-builder" },
                            { title: "Notion AI for Knowledge Bases", url: "https://www.notion.so/product/ai" },
                            { title: "ServiceNow: AI Knowledge Management", url: "https://www.servicenow.com/products/knowledge-management.html" }
                        ],
                        videos: [
                            { title: "AI Content Creation & Knowledge Bases", url: "https://www.youtube.com/watch?v=mHxLXzYjQRE" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Knowledge Management & RAG", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Document Search Systems", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Productivity Tools",
                    details: "Utilize Copilots, messaging extensions, and AI note-taking integrations to reduce handle times.",
                    skills: "Handle Time Optimization, AI Note-Taking, Messaging Copilots",
                    resources: {
                        reading: [
                            { title: "Zendesk: Agent Workspace AI", url: "https://www.zendesk.com/service/ai/" },
                            { title: "Slack AI User Guide", url: "https://slack.com/features/ai" },
                            { title: "Microsoft 365 Copilot for Support", url: "https://support.microsoft.com/en-us/copilot" },
                            { title: "Notion AI for Support Agents Guide", url: "https://www.notion.so/help/guides/notion-ai-guide" }
                        ],
                        videos: [
                            { title: "Microsoft Developer: Microsoft Copilot Complete Tutorial", url: "https://www.youtube.com/watch?v=2vJVuOj0ul0" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Helpdesk Productivity", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Agent Assistance", url: "https://twimlai.com/" }
                        ]
                    }
                }
            ]
        },
        "Intermediate": {
            title: "AI Customer Support Specialist (Intermediate)",
            welcome: "Learn to deploy AI troubleshooting, automated root cause extraction, and monitoring systems.",
            modules: [
                {
                    title: "AI Assisted Troubleshooting",
                    details: "Build dynamic client-facing systems parsing error logs to propose context-aware remediation checklists.",
                    skills: "Error Log Parsing, Diagnostic Flow Design, Automated Remediations",
                    resources: {
                        reading: [
                            { title: "Microsoft Learn: Troubleshooting with Azure AI", url: "https://learn.microsoft.com/en-us/training/" },
                            { title: "AWS: Troubleshooting with Amazon Q", url: "https://aws.amazon.com/q/" },
                            { title: "Datadog: Troubleshooting with AI Platforms", url: "https://docs.datadoghq.com/" },
                            { title: "Dynatrace: Davis AI Troubleshooting", url: "https://www.dynatrace.com/platform/davis-ai/" }
                        ],
                        videos: [
                            { title: "Triage Connection Errors & Network Debugging with AI", url: "https://www.youtube.com/watch?v=2L29ExY_sg4" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Automated Incident Response", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: AI in Technical Operations", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Powered Root Cause Analysis",
                    details: "Train models to trace anomalies across server stacks, correlate log entries, and identify primary fault drivers.",
                    skills: "Log Correlation, Fault Identification, Anomaly Tracing",
                    resources: {
                        reading: [
                            { title: "Dynatrace: Davis AI Root Cause Analysis", url: "https://www.dynatrace.com/platform/davis-ai/" },
                            { title: "Datadog: AI-powered RCA Docs", url: "https://docs.datadoghq.com/" },
                            { title: "PagerDuty: AI Root Cause Analysis", url: "https://www.pagerduty.com/platform/generative-ai/" },
                            { title: "Splunk: Root Cause Analysis Guides", url: "https://www.splunk.com/" }
                        ],
                        videos: [
                            { title: "Debugging Custom Middleware Scripts & Logs with LLMs", url: "https://www.youtube.com/watch?v=7t3lTYEd_PM" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Debugging with LLMs", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Deep Diagnostic AI", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Knowledge Base Creation",
                    details: "Construct pipelines translating solved support tickets into structured markdown documentation ready for publishing.",
                    skills: "Markdown Structuring, Auto-Documentation, Information Consolidation",
                    resources: {
                        reading: [
                            { title: "Microsoft Learn: KB Generation Pathways", url: "https://learn.microsoft.com/en-us/training/" },
                            { title: "Zendesk: AI Article Writing Tools", url: "https://www.zendesk.com/service/ai/" },
                            { title: "Freshdesk: AI KB Content Generation", url: "https://freshdesk.com/" },
                            { title: "ServiceNow: Generative AI for KB Articles", url: "https://www.servicenow.com/" }
                        ],
                        videos: [
                            { title: "Production RAG: Ingesting Docs & Building Knowledge Bases", url: "https://www.youtube.com/watch?v=mHxLXzYjQRE" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Automating Technical Writing", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: LLMs for Technical Documentation", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Chatbots",
                    details: "Build conversational chatbots with intent matching, slot filling, RAG contexts, and database integrations.",
                    skills: "Slot Filling, Conversational Flow, Context Preservation",
                    resources: {
                        reading: [
                            { title: "Rasa Open Source Chatbots Docs", url: "https://rasa.com/docs/" },
                            { title: "Google Cloud Dialogflow Documentation", url: "https://cloud.google.com/dialogflow/docs" },
                            { title: "Microsoft Copilot Studio Reference", url: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/" },
                            { title: "LangChain Chatbots Tutorial", url: "https://python.langchain.com/v0.2/docs/tutorials/chatbot/" }
                        ],
                        videos: [
                            { title: "Building a RAG-Powered Chatbot Tutorial", url: "https://www.youtube.com/watch?v=d-VKYF4Zow0" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Chatbots vs Agents", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Conversational Agents", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Monitoring & Alerting",
                    details: "Integrate metric monitoring systems using threshold classifiers to reduce system alert fatigue.",
                    skills: "Threshold Classification, Noise Filtering, System Observability",
                    resources: {
                        reading: [
                            { title: "Datadog: Machine Learning Monitoring", url: "https://docs.datadoghq.com/" },
                            { title: "Dynatrace: AI Anomaly Detection", url: "https://www.dynatrace.com/" },
                            { title: "Prometheus: AI Integrations & PromQL", url: "https://prometheus.io/" },
                            { title: "New Relic: AI Alerts Documentation", url: "https://docs.newrelic.com/" }
                        ],
                        videos: [
                            { title: "AI Anomaly Detection & Alert Noise Mitigation", url: "https://www.youtube.com/watch?v=-GxLlr9oGGA" }
                        ],
                        podcasts: [
                            { title: "Practical AI: AI-powered Ops Monitoring", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Time-series Anomaly Detection", url: "https://twimlai.com/" }
                        ]
                    }
                }
            ]
        },
        "Expert": {
            title: "AI Customer Support Specialist (Expert)",
            welcome: "Master predictive incident management, observability architectures, and multi-agent operations.",
            modules: [
                {
                    title: "AI Driven Operations",
                    details: "Design complex AIOps structures parsing telemetry data and routing alerts automatically to correct resources.",
                    skills: "Telemetry Parsing, AIOps Design, Alert Routing",
                    resources: {
                        reading: [
                            { title: "PagerDuty: AIOps Solution Guide", url: "https://www.pagerduty.com/solutions/aiops/" },
                            { title: "Dynatrace: AIOps Enterprise Architectures", url: "https://www.dynatrace.com/solutions/aiops/" },
                            { title: "BigPanda: AIOps Platform Guide", url: "https://www.bigpanda.io/" },
                            { title: "Splunk: AIOps Best Practices Guide", url: "https://www.splunk.com/" }
                        ],
                        videos: [
                            { title: "Scaling Deployments & Operations with AI Triage Engines", url: "https://www.youtube.com/watch?v=XbYKAJc5jhg" }
                        ],
                        podcasts: [
                            { title: "Practical AI: AIOps in Action", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Operationalizing AI Systems", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "Autonomous Support Agents",
                    details: "Implement multi-agent support teams handling ticketing pipelines, executing SQL queries, and proposing solutions.",
                    skills: "Multi-Agent Teams, Tool Execution, Solution Proposal",
                    resources: {
                        reading: [
                            { title: "CrewAI Support Agent Docs", url: "https://docs.crewai.com/" },
                            { title: "LangGraph Support Workflows Concept", url: "https://langchain-ai.github.io/langgraph/" },
                            { title: "Microsoft AutoGen Support Agent Guides", url: "https://microsoft.github.io/autogen/" },
                            { title: "ServiceNow: AI Support Agent Specs", url: "https://www.servicenow.com/" }
                        ],
                        videos: [
                            { title: "CrewAI Multi-Agent Support Solutions Demo", url: "https://www.youtube.com/watch?v=kPI5z0-h4qI" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Autonomous Support Systems", url: "https://www.latent.space/" },
                            { title: "Practical AI: Multi-Agent Support Structures", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Incident Prediction",
                    details: "Construct models forecasting system load spikes, DB latency issues, and critical service outages.",
                    skills: "Time-Series Forecasting, Latency Models, Predictive Maintenance",
                    resources: {
                        reading: [
                            { title: "ServiceNow: Predictive AIOps Guides", url: "https://www.servicenow.com/" },
                            { title: "Dynatrace: Predictive Analytics", url: "https://www.dynatrace.com/" },
                            { title: "Datadog Watchdog: Prediction Docs", url: "https://docs.datadoghq.com/" },
                            { title: "AWS DevOps Guru: Predictive Maintenance Specs", url: "https://aws.amazon.com/devops-guru/" }
                        ],
                        videos: [
                            { title: "Time-Series Incident Forecasting & Predictive Maintenance", url: "https://www.youtube.com/watch?v=ifZ9IIQsYW0" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Predictive Maintenance AI", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Forecasting Incidents", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Service Desk Automation",
                    details: "Connect messaging channels directly to ticket fulfillment scripts via security guardrails.",
                    skills: "Fulfillment Scripts, Guardrail Integration, API Hooking",
                    resources: {
                        reading: [
                            { title: "ServiceNow: Virtual Agent Systems", url: "https://www.servicenow.com/products/itsm/virtual-agent.html" },
                            { title: "Freshservice: AI Service Desk Platform", url: "https://www.freshworks.com/freshservice/" },
                            { title: "Jira Service Management: AI Features", url: "https://www.atlassian.com/software/jira/service-management" },
                            { title: "BMC Helix: AI Service Management Specs", url: "https://www.bmc.com/it-solutions/bmc-helix-itsm.html" }
                        ],
                        videos: [
                            { title: "Integrating LLMs & Automating Service Desk Ticketing", url: "https://www.youtube.com/watch?v=AdG228DSYHA" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Service Desk Automation", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Chatbots in ITSM", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "AI Observability",
                    details: "Instrument tracing layers evaluating LLM token metrics, latency pipelines, and system output scores.",
                    skills: "Token Metrics, Latency Tracing, Output Scoring",
                    resources: {
                        reading: [
                            { title: "Dynatrace: Observability Platform Guides", url: "https://www.dynatrace.com/" },
                            { title: "Datadog: AI Observability & LLM Monitoring", url: "https://docs.datadoghq.com/data_jobs/ai_observability/" },
                            { title: "Honeycomb: AI Query Builder Guide", url: "https://www.honeycomb.io/product/query-builder-ai" },
                            { title: "New Relic: Observability Platforms", url: "https://newrelic.com/" }
                        ],
                        videos: [
                            { title: "AI Observability Tools & Latency Search Metrics", url: "https://www.youtube.com/watch?v=XkekH2z94Fo" }
                        ],
                        podcasts: [
                            { title: "Latent Space: LLM Observability & Evaluation", url: "https://www.latent.space/" },
                            { title: "Practical AI: Observability & OpenTelemetry", url: "https://changelog.com/practicalai" }
                        ]
                    }
                }
            ]
        }
    },
    "Product Development": {
        "Beginner": {
            title: "AI Product Developer (Beginner)",
            welcome: "Master the Python AI stack, prompt templates, GitHub Copilot, and basic Transformer concepts.",
            modules: [
                {
                    title: "AI Fundamentals",
                    details: "Study the basics of model weights, matrices, activation functions, and general backpropagation workflows.",
                    skills: "Model Weights, Backpropagation, Neural Networks",
                    resources: {
                        reading: [
                            { title: "Microsoft AI for Beginners Course", url: "https://github.com/microsoft/ai-for-beginners" },
                            { title: "Google AI Overview", url: "https://ai.google/" },
                            { title: "Hugging Face NLP Course", url: "https://huggingface.co/learn/nlp-course/" },
                            { title: "OpenAI API Reference Guide", url: "https://platform.openai.com/docs/" }
                        ],
                        videos: [
                            { title: "Andrej Karpathy: Neural Networks Zero to Hero", url: "https://www.youtube.com/watch?v=VMj-3S1tku0" }
                        ],
                        podcasts: [
                            { title: "Practical AI Podcast", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI Podcast", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "Python for AI",
                    details: "Develop proficiency in Python fundamentals, focusing on NumPy arrays, pandas DataFrames, and virtual environments.",
                    skills: "NumPy, Pandas, Virtual Environments",
                    resources: {
                        reading: [
                            { title: "NumPy: Absolute Beginners Guide", url: "https://numpy.org/doc/stable/user/absolute_beginners.html" },
                            { title: "Real Python: AI Coding Roadmaps", url: "https://realpython.com/" },
                            { title: "Google Python Class Reference", url: "https://developers.google.com/edu/python/" },
                            { title: "Microsoft Learn: Python AI Track", url: "https://learn.microsoft.com/en-us/training/paths/python-first-steps/" }
                        ],
                        videos: [
                            { title: "Python Tutorial for Beginners (Mosh)", url: "https://www.youtube.com/watch?v=K5KVEU3aaeQ" }
                        ],
                        podcasts: [
                            { title: "Talk Python To Me Podcast", url: "https://talkpython.fm/" },
                            { title: "Real Python Podcast", url: "https://realpython.com/podcast/" }
                        ]
                    }
                },
                {
                    title: "Prompt Engineering",
                    details: "Learn developer prompting techniques. Focus on systemic system-prompt formatting and output validation.",
                    skills: "System Prompts, Output Schemas, Few-Shot Tuning",
                    resources: {
                        reading: [
                            { title: "DAIR.AI Prompt Engineering Guide", url: "https://www.promptingguide.ai/" },
                            { title: "OpenAI Developer Prompting Guides", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
                            { title: "Anthropic Developer Prompt Design", url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering" },
                            { title: "Learn Prompting Guide", url: "https://learnprompting.org/" }
                        ],
                        videos: [
                            { title: "Prompt Engineering Course for Developers (freeCodeCamp)", url: "https://www.youtube.com/watch?v=_ZvnD73m40o" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Prompt Optimization", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: Scientific Prompting", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "GitHub Copilot",
                    details: "Integrate IDE coding assistants. Learn command structures, inline chats, and custom context scoping rules.",
                    skills: "IDE Assistants, Inline Chat, Context Scoping",
                    resources: {
                        reading: [
                            { title: "GitHub Copilot Documentation", url: "https://docs.github.com/en/copilot" },
                            { title: "VS Code: GitHub Copilot Guides", url: "https://code.visualstudio.com/docs/copilot/overview" },
                            { title: "JetBrains: GitHub Copilot Guide", url: "https://www.jetbrains.com/help/idea/github-copilot.html" },
                            { title: "Microsoft Learn: Copilot Pathway", url: "https://learn.microsoft.com/en-us/training/paths/copilot/" }
                        ],
                        videos: [
                            { title: "GitHub Copilot Best Practices & Tips", url: "https://www.youtube.com/watch?v=fJZMhrLnAG8" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Programming with Copilots", url: "https://changelog.com/practicalai" },
                            { title: "Software Engineering Daily: GitHub Copilot", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "LLM Basics",
                    details: "Explore Attention mechanisms, key-value caches, embedding generations, and basic transformer architectures.",
                    skills: "Attention Mechanisms, Key-Value Caches, Transformers",
                    resources: {
                        reading: [
                            { title: "Attention Is All You Need Paper", url: "https://arxiv.org/abs/1706.03762" },
                            { title: "The Illustrated Transformer Guide", url: "http://jalammar.github.io/illustrated-transformer/" },
                            { title: "Hugging Face Transformers Guide", url: "https://huggingface.co/docs/transformers/index" },
                            { title: "OpenAI API Core Documentation", url: "https://platform.openai.com/docs/" }
                        ],
                        videos: [
                            { title: "Transformers and Attention Mechanism (Karpathy)", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Transformer Architecture Origins", url: "https://www.latent.space/" },
                            { title: "TWIML AI: Deep Dive Transformers", url: "https://twimlai.com/" }
                        ]
                    }
                }
            ]
        },
        "Intermediate": {
            title: "AI Product Developer (Intermediate)",
            welcome: "Build ML classifiers, RAG architectures, model agent pipelines, and vector database integrations.",
            modules: [
                {
                    title: "Machine Learning Fundamentals",
                    details: "Master linear regressions, gradient descents, evaluation metrics, and general optimization tasks.",
                    skills: "Regression Models, Gradient Descent, Classification Metrics",
                    resources: {
                        reading: [
                            { title: "Stanford CS229 ML Lecture Notes", url: "https://cs229.stanford.edu/" },
                            { title: "Scikit-Learn Implementation Tutorials", url: "https://scikit-learn.org/stable/tutorial/index.html" },
                            { title: "Microsoft Learn: ML Design Paths", url: "https://learn.microsoft.com/en-us/training/paths/create-machine-learning-models/" },
                            { title: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" }
                        ],
                        videos: [
                            { title: "Machine Learning for Beginners (freeCodeCamp)", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: Classic Machine Learning", url: "https://twimlai.com/" },
                            { title: "Practical AI: ML Foundations", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "RAG Applications",
                    details: "Deploy systems with embedding vectors, text chunking layers, cosine similarities, and prompt synthesis templates.",
                    skills: "Text Chunking, Vector Embeddings, Cosine Similarity",
                    resources: {
                        reading: [
                            { title: "Pinecone: Retrieval-Augmented Generation Guide", url: "https://www.pinecone.io/learn/retrieval-augmented-generation/" },
                            { title: "LangChain RAG Pipeline Tutorial", url: "https://python.langchain.com/v0.2/docs/tutorials/rag/" },
                            { title: "LlamaIndex RAG Framework Guide", url: "https://docs.llamaindex.ai/en/stable/" },
                            { title: "OpenAI RAG Best Practices Guide", url: "https://platform.openai.com/docs/" }
                        ],
                        videos: [
                            { title: "RAG Pipeline Walkthrough & Architecture Design", url: "https://www.youtube.com/watch?v=mHxLXzYjQRE" }
                        ],
                        podcasts: [
                            { title: "Latent Space: The State of RAG", url: "https://www.latent.space/" },
                            { title: "Practical AI: Production RAG Pipelines", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI APIs",
                    details: "Master integration details. Connect chat systems, structure JSON payloads, and manage latency boundaries.",
                    skills: "JSON Payload Structure, Latency Budgets, API Authentication",
                    resources: {
                        reading: [
                            { title: "OpenAI API Reference Guide", url: "https://platform.openai.com/docs/api-reference" },
                            { title: "Anthropic API Core Specs", url: "https://docs.anthropic.com/en/api/reference" },
                            { title: "Google Gemini API Reference", url: "https://ai.google.dev/api" },
                            { title: "Cohere API Endpoint Guides", url: "https://docs.cohere.com/reference/about" }
                        ],
                        videos: [
                            { title: "Google Gemini: API Implementation Guide", url: "https://www.youtube.com/watch?v=qfWpPEgea2A" }
                        ],
                        podcasts: [
                            { title: "Practical AI: API Integrations & Models", url: "https://changelog.com/practicalai" },
                            { title: "Software Engineering Daily: AI API Providers", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "AI Agents",
                    details: "Design agent frameworks. Plan model execution steps, design execution loops, and manage tool outputs.",
                    skills: "Execution Loop Design, Tool Orchestration, Planning Modules",
                    resources: {
                        reading: [
                            { title: "LangGraph Agents Concept Guide", url: "https://langchain-ai.github.io/langgraph/" },
                            { title: "Microsoft AutoGen Agents Guide", url: "https://microsoft.github.io/autogen/" },
                            { title: "CrewAI Agents Frameworks Guide", url: "https://docs.crewai.com/" },
                            { title: "Semantic Kernel Agent SDK", url: "https://learn.microsoft.com/en-us/semantic-kernel/" }
                        ],
                        videos: [
                            { title: "Building LLM Agents with Tool Calling", url: "https://www.youtube.com/watch?v=FwOTs4UxQS4" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Agent Architecture Paradigms", url: "https://www.latent.space/" },
                            { title: "Practical AI: Building Real AI Agents", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "Vector Databases",
                    details: "Set up and tune index structures in Pinecone, Chroma, and Milvus. Optimize metadata filtering.",
                    skills: "Index Optimizations, Metadata Filtering, HNSW Indexing",
                    resources: {
                        reading: [
                            { title: "Pinecone Learning Hub: Vector Databases", url: "https://www.pinecone.io/learn/vector-database/" },
                            { title: "Chroma DB Documentation", url: "https://docs.trychroma.com/" },
                            { title: "Milvus Vector DB Installation Guide", url: "https://milvus.io/docs" },
                            { title: "Qdrant Vector Search Docs", url: "https://qdrant.tech/documentation/" }
                        ],
                        videos: [
                            { title: "Vector Search and Vector Databases Course", url: "https://www.youtube.com/watch?v=gl1r1XV0SLw" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Vector Databases in Production", url: "https://changelog.com/practicalai" },
                            { title: "TWIML AI: High-Dimensional Search", url: "https://twimlai.com/" }
                        ]
                    }
                },
                {
                    title: "LangChain",
                    details: "Master chains, utility wrappers, prompt templates, and system evaluations.",
                    skills: "Chain Tuning, Prompt Templates, System Evaluator Layers",
                    resources: {
                        reading: [
                            { title: "LangChain Documentation Portal", url: "https://python.langchain.com/" },
                            { title: "LangGraph Conception Docs", url: "https://langchain-ai.github.io/langgraph/" },
                            { title: "LangSmith Evaluation Portal Guides", url: "https://docs.smith.langchain.com/" },
                            { title: "Microsoft Semantic Kernel Reference", url: "https://learn.microsoft.com/en-us/semantic-kernel/" }
                        ],
                        videos: [
                            { title: "LangChain Crash Course & Code Walkthrough", url: "https://www.youtube.com/watch?v=yF9kGESAi3M" }
                        ],
                        podcasts: [
                            { title: "Latent Space: LangChain and LangGraph", url: "https://www.latent.space/" },
                            { title: "Practical AI: Coding with LangChain", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "MCP",
                    details: "Implement the Model Context Protocol. Connect local servers, construct tool sets, and establish data pipelines.",
                    skills: "MCP Spec, Tool Definition, Resource Connections",
                    resources: {
                        reading: [
                            { title: "Model Context Protocol Specification", url: "https://modelcontextprotocol.io/" },
                            { title: "Anthropic: Building MCP Servers Quickstart", url: "https://modelcontextprotocol.io/quickstart" },
                            { title: "GitHub: Verified MCP Servers List", url: "https://github.com/modelcontextprotocol/servers" },
                            { title: "Cursor: Custom MCP Integrations", url: "https://cursor.sh/" }
                        ],
                        videos: [
                            { title: "Model Context Protocol Introduction & Demo (Anthropic)", url: "https://www.youtube.com/watch?v=CQywdSdi5iA" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Model Context Protocol Deep Dive", url: "https://www.latent.space/" },
                            { title: "Practical AI: Standardizing AI Tools", url: "https://changelog.com/practicalai" }
                        ]
                    }
                }
            ]
        },
        "Expert": {
            title: "AI Product Developer (Expert)",
            welcome: "Architect agentic workflows, multi-agent frameworks, fine-tuning setups, and secure model servers.",
            modules: [
                {
                    title: "Agentic AI",
                    details: "Design complex agentic structures: state tracking loops, memory stores, and self-correction systems.",
                    skills: "State Tracking Loops, Memory Persistence, Self-Correction Systems",
                    resources: {
                        reading: [
                            { title: "Anthropic: Designing Agentic Systems Docs", url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use" },
                            { title: "Microsoft AutoGen Agentic Workflows", url: "https://microsoft.github.io/autogen/" },
                            { title: "LangGraph Agentic Loops Concepts", url: "https://langchain-ai.github.io/langgraph/" },
                            { title: "Semantic Kernel Agentic Designs Guide", url: "https://learn.microsoft.com/en-us/semantic-kernel/" }
                        ],
                        videos: [
                            { title: "4 Design Patterns Behind Every AI Agent (TechWhistle)", url: "https://www.youtube.com/watch?v=pIoKdpsuODg" }
                        ],
                        podcasts: [
                            { title: "Latent Space: The Era of Agentic AI", url: "https://www.latent.space/" },
                            { title: "Practical AI: Production Agents", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "Multi-Agent Systems",
                    details: "Implement collaboration models: supervisor structures, state handoffs, and hierarchical routing systems.",
                    skills: "Supervisor Architecture, State Handoffs, Hierarchical Routing",
                    resources: {
                        reading: [
                            { title: "CrewAI Multi-Agent Team Documentation", url: "https://docs.crewai.com/" },
                            { title: "LangGraph Multi-Agent Collaboration Docs", url: "https://langchain-ai.github.io/langgraph/concepts/multi_agent/" },
                            { title: "Microsoft AutoGen Chat Agent Workflows", url: "https://microsoft.github.io/autogen/docs/Use-Cases/agent_chat" },
                            { title: "ChatDev Framework Repository", url: "https://github.com/OpenBMB/ChatDev" }
                        ],
                        videos: [
                            { title: "Multi-Agent Collaboration with CrewAI & LangGraph", url: "https://www.youtube.com/watch?v=Ts42JTye-AI" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Multi-Agent Architectures", url: "https://www.latent.space/" },
                            { title: "Practical AI: Collaboration of Agents", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "Fine Tuning",
                    details: "Set up parameter-efficient model training. Master LoRA, QLoRA formats, custom dataset packaging, and evaluation runs.",
                    skills: "LoRA Adapters, Dataset Formatting, QLoRA Setup",
                    resources: {
                        reading: [
                            { title: "Hugging Face PEFT/LoRA Integration Guide", url: "https://huggingface.co/docs/peft/index" },
                            { title: "QLoRA: Quantized LoRA Paper", url: "https://arxiv.org/abs/2305.14314" },
                            { title: "Unsloth Fine Tuning Guide", url: "https://docs.unsloth.ai/" },
                            { title: "PyTorch FSDP Model Tuning Tutorials", url: "https://pytorch.org/tutorials/intermediate/FSDP_tutorial.html" }
                        ],
                        videos: [
                            { title: "Fine-Tuning LLaMA with QLoRA Tutorial", url: "https://www.youtube.com/watch?v=XpoKB3usmKc" }
                        ],
                        podcasts: [
                            { title: "Latent Space: How and When to Fine-Tune", url: "https://www.latent.space/" },
                            { title: "Practical AI: LLM Fine-Tuning Patterns", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Architecture",
                    details: "Deploy high-throughput inference hosting layers using vLLM and Hugging Face Text Generation Inference engines.",
                    skills: "Model Inference Hosting, Token Output Benchmarking, vLLM Tuning",
                    resources: {
                        reading: [
                            { title: "vLLM Documentation Portal", url: "https://docs.vllm.ai/en/latest/" },
                            { title: "Hugging Face TGI Engine Docs", url: "https://huggingface.co/docs/text-generation-inference/index" },
                            { title: "Ollama Local Model API", url: "https://github.com/ollama/ollama" },
                            { title: "NVIDIA Triton Inference Server Specs", url: "https://developer.nvidia.com/nvidia-triton-inference-server" }
                        ],
                        videos: [
                            { title: "vLLM Setup and Latency Benchmarks Walkthrough", url: "https://www.youtube.com/watch?v=WBqjB4UMXXE" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Serving Infrastructure & vLLM", url: "https://www.latent.space/" },
                            { title: "Software Engineering Daily: Model Hosting Infrastructure", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "MLOps",
                    details: "Set up model lifecycle flows: registries, deployment runs, metrics reporting, and versioning control systems.",
                    skills: "Lifecycle Logging, Registries Setup, Versioning Control",
                    resources: {
                        reading: [
                            { title: "MLflow Core Documentation Guide", url: "https://mlflow.org/docs/latest/index.html" },
                            { title: "Weights & Biases Logging Platform Guide", url: "https://docs.wandb.ai/" },
                            { title: "Kubeflow Orchestration Pipelines Reference", url: "https://www.kubeflow.org/docs/" },
                            { title: "DVC Data Version Control Docs", url: "https://dvc.org/doc" }
                        ],
                        videos: [
                            { title: "MLOps Explained (TechWorld with Nana)", url: "https://www.youtube.com/watch?v=biqYkVf-a7Y" }
                        ],
                        podcasts: [
                            { title: "TWIML AI: The MLOps Community", url: "https://twimlai.com/" },
                            { title: "Practical AI: MLOps Pipelines", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Security",
                    details: "Establish injection guardrails, audit container profiles, clean log layers, and manage system vulnerability states.",
                    skills: "Prompt Injection Defenses, Model Scanning, Vulnerability Checks",
                    resources: {
                        reading: [
                            { title: "OWASP LLM Security Top 10", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
                            { title: "Llama Guard Safety Metrics", url: "https://huggingface.co/meta-llama/Llama-Guard-3-8B" },
                            { title: "NVIDIA NeMo Guardrails Framework", url: "https://github.com/NVIDIA/NeMo-Guardrails" },
                            { title: "Microsoft Learn: Securing Enterprise AI Models", url: "https://learn.microsoft.com/en-us/training/" }
                        ],
                        videos: [
                            { title: "AI Security & Prompt Injection Protections", url: "https://www.youtube.com/watch?v=r4kButlDLUc" }
                        ],
                        podcasts: [
                            { title: "Latent Space: Cybersecurity & LLMs", url: "https://www.latent.space/" },
                            { title: "Practical AI: Guardrails & Prompt Injection", url: "https://changelog.com/practicalai" }
                        ]
                    }
                },
                {
                    title: "AI Product Development",
                    details: "Create full-stack applications with model integrations: state stores, streaming endpoints, and interface components.",
                    skills: "Application Frameworks, Streaming Endpoints, Interface Components",
                    resources: {
                        reading: [
                            { title: "Next.js AI SDK Documentation", url: "https://sdk.vercel.ai/docs/introduction" },
                            { title: "LangChain Application Templates", url: "https://github.com/langchain-ai/langchain" },
                            { title: "Google AI Studio Developer Portal", url: "https://aistudio.google.com/" },
                            { title: "OpenAI Assistants API Overview docs", url: "https://platform.openai.com/docs/assistants/overview" }
                        ],
                        videos: [
                            { title: "Next.js Full Course - Build & Deploy a Production-Ready App", url: "https://www.youtube.com/watch?v=I1V9YWqRIeI" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Shipping AI Products", url: "https://changelog.com/practicalai" },
                            { title: "Software Engineering Daily: AI Startups & Products", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                },
                {
                    title: "Enterprise AI Integration",
                    details: "Design transaction routers, database brokers, and API connectors for high-scale database operations.",
                    skills: "Transaction Routers, Database Brokers, API Connectors",
                    resources: {
                        reading: [
                            { title: "MuleSoft AI Developer Portal", url: "https://developer.mulesoft.com/" },
                            { title: "LangSmith Enterprise Deployments Guide", url: "https://docs.smith.langchain.com/" },
                            { title: "LangGraph Cloud Deployment Reference", url: "https://langchain-ai.github.io/langgraph/cloud/quick_start/" },
                            { title: "Azure Enterprise AI Integration Architecture", url: "https://learn.microsoft.com/en-us/azure/architecture/" }
                        ],
                        videos: [
                            { title: "MCP + SQL: The Enterprise AI Architecture Pattern", url: "https://www.youtube.com/watch?v=pjdOvkT3n_U" }
                        ],
                        podcasts: [
                            { title: "Practical AI: Enterprise AI Scaling Patterns", url: "https://changelog.com/practicalai" },
                            { title: "Software Engineering Daily: AI Middleware Scaling", url: "https://softwareengineeringdaily.com/" }
                        ]
                    }
                }
            ]
        }
    }
};

// ==========================================================================
// 2. STATE MANAGEMENT
// ==========================================================================
let activeUser = null; // null = Guest Mode, otherwise Employee ID string
let appState = {
    selections: {
        department: "Consulting",
        skillLevel: "Beginner"
    },
    activeModuleIndex: 0,
    searchQuery: "",
    progress: {} // Keys will be 'emis_journey_[Employee_ID]' or 'emis_journey_guest'
};

// Default initial state for a specific track path
const createDefaultPathState = () => ({
    completedModules: [], // Index of completed modules
    completedResources: [] // Unique keys: `${dept}_${level}_${moduleIdx}_${type}_${resIdx}`
});

// Helper to get active storage key
const getActiveStorageKey = () => {
    return activeUser ? `emis_journey_${activeUser}` : 'emis_journey_guest';
};

// Load progress from Storage
const loadStateFromStorage = () => {
    const key = getActiveStorageKey();
    const data = localStorage.getItem(key);
    if (data) {
        try {
            appState.progress = JSON.parse(data);
        } catch (e) {
            console.error("Failed to parse progress", e);
            appState.progress = {};
        }
    } else {
        appState.progress = {};
    }
};

// Save progress to Storage
const saveStateToStorage = () => {
    const key = getActiveStorageKey();
    localStorage.setItem(key, JSON.stringify(appState.progress));
};

// Get progress object for current active path selection
const getActivePathState = () => {
    const pathKey = `${appState.selections.department}_${appState.selections.skillLevel}`;
    if (!appState.progress[pathKey]) {
        appState.progress[pathKey] = createDefaultPathState();
    }
    // Safety check for legacy schemas saved in LocalStorage
    if (!appState.progress[pathKey].completedModules) {
        appState.progress[pathKey].completedModules = [];
    }
    if (!appState.progress[pathKey].completedResources) {
        appState.progress[pathKey].completedResources = [];
    }
    return appState.progress[pathKey];
};

// Calculate active progress percentage
const calculateProgressPercentage = () => {
    const dept = appState.selections.department;
    const level = appState.selections.skillLevel;
    const pathData = curriculumData[dept] && curriculumData[dept][level];
    if (!pathData) return 0;

    const pathState = getActivePathState();
    
    // Count total elements (modules + resources)
    const modules = pathData.modules;
    let totalItems = modules.length;
    let completedItems = 0;

    modules.forEach((mod, modIdx) => {
        if (pathState.completedModules.includes(modIdx)) {
            completedItems++;
        }
        
        // Count resources
        const resTypes = ['reading', 'videos', 'podcasts'];
        resTypes.forEach(type => {
            const list = mod.resources[type] || [];
            totalItems += list.length;
            list.forEach((_, resIdx) => {
                const resKey = `${dept}_${level}_${modIdx}_${type}_${resIdx}`;
                if (pathState.completedResources.includes(resKey)) {
                    completedItems++;
                }
            });
        });
    });

    if (totalItems === 0) return 0;
    return Math.min(Math.round((completedItems / totalItems) * 100), 100);
};

// Migrate guest progress to user ID session
const migrateGuestProgress = (empId) => {
    const guestData = localStorage.getItem('emis_journey_guest');
    if (guestData) {
        try {
            const parsedGuest = JSON.parse(guestData);
            const userKey = `emis_journey_${empId}`;
            const existingUser = localStorage.getItem(userKey);
            let mergedProgress = existingUser ? JSON.parse(existingUser) : {};
            
            Object.keys(parsedGuest).forEach(key => {
                // Merge completed modules and resources
                if (!mergedProgress[key]) {
                    mergedProgress[key] = createDefaultPathState();
                }
                const guestPath = parsedGuest[key];
                const userPath = mergedProgress[key];
                
                if (!guestPath.completedModules) guestPath.completedModules = [];
                if (!guestPath.completedResources) guestPath.completedResources = [];
                if (!userPath.completedModules) userPath.completedModules = [];
                if (!userPath.completedResources) userPath.completedResources = [];
                
                guestPath.completedModules.forEach(m => {
                    if (!userPath.completedModules.includes(m)) userPath.completedModules.push(m);
                });
                guestPath.completedResources.forEach(r => {
                    if (!userPath.completedResources.includes(r)) userPath.completedResources.push(r);
                });
            });
            
            localStorage.setItem(userKey, JSON.stringify(mergedProgress));
        } catch (e) {
            console.error("Migration failed", e);
        }
    }
};

// ==========================================================================
// 3. UI RENDERING & DOM UPDATES
// ==========================================================================

// Update progress rings and stats panel
const updateProgressUI = () => {
    const percent = calculateProgressPercentage();
    
    // Update central percentage display
    const textEl = document.getElementById("progress-text");
    if (textEl) textEl.textContent = `${percent}%`;
    
    // Update progress ring stroke dashoffset
    const ring = document.getElementById("progress-ring-fill");
    if (ring) {
        const offset = 213.6 - (percent / 100) * 213.6;
        ring.style.strokeDashoffset = offset;
    }

    // Update stats indicators
    const dept = appState.selections.department;
    const level = appState.selections.skillLevel;
    const pathData = curriculumData[dept] && curriculumData[dept][level];
    if (pathData) {
        const pathState = getActivePathState();
        
        let totalReading = 0, completedReading = 0;
        let totalVideos = 0, completedVideos = 0;
        let totalPodcasts = 0, completedPodcasts = 0;

        pathData.modules.forEach((mod, modIdx) => {
            const rList = mod.resources.reading || [];
            totalReading += rList.length;
            rList.forEach((_, resIdx) => {
                if (pathState.completedResources.includes(`${dept}_${level}_${modIdx}_reading_${resIdx}`)) {
                    completedReading++;
                }
            });

            const vList = mod.resources.videos || [];
            totalVideos += vList.length;
            vList.forEach((_, resIdx) => {
                if (pathState.completedResources.includes(`${dept}_${level}_${modIdx}_videos_${resIdx}`)) {
                    completedVideos++;
                }
            });

            const pList = mod.resources.podcasts || [];
            totalPodcasts += pList.length;
            pList.forEach((_, resIdx) => {
                if (pathState.completedResources.includes(`${dept}_${level}_${modIdx}_podcasts_${resIdx}`)) {
                    completedPodcasts++;
                }
            });
        });

        // Set text content safely
        const statRead = document.getElementById("stat-reading");
        if (statRead) statRead.textContent = `${completedReading}/${totalReading}`;

        const statVid = document.getElementById("stat-videos");
        if (statVid) statVid.textContent = `${completedVideos}/${totalVideos}`;

        const statPod = document.getElementById("stat-podcasts");
        if (statPod) statPod.textContent = `${completedPodcasts}/${totalPodcasts}`;

        const statMod = document.getElementById("stat-modules");
        if (statMod) statMod.textContent = `${pathState.completedModules.length}/${pathData.modules.length}`;
    }
};

// Helper to extract YouTube video ID from URL
const extractYouTubeId = (url) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
};

// Render Sandbox details panel on the right side
const renderModuleDetails = () => {
    const dept = appState.selections.department;
    const level = appState.selections.skillLevel;
    const pathData = curriculumData[dept] && curriculumData[dept][level];
    const detailContainer = document.getElementById("detail-panel-content");
    
    if (!pathData || pathData.modules.length === 0) {
        detailContainer.innerHTML = `<div class="empty-detail-state">Select a module to view resources</div>`;
        return;
    }

    const modIdx = appState.activeModuleIndex;
    const mod = pathData.modules[modIdx];
    if (!mod) {
        detailContainer.innerHTML = `<div class="empty-detail-state">Select a module to view resources</div>`;
        return;
    }

    const pathState = getActivePathState();
    const isModuleCompleted = pathState.completedModules.includes(modIdx);

    // Determine if we have a primary embeddable video
    let embedHtml = "";
    let firstVideoUrl = "";
    if (mod.resources.videos && mod.resources.videos.length > 0) {
        firstVideoUrl = mod.resources.videos[0].url;
        const ytId = extractYouTubeId(firstVideoUrl);
        if (ytId) {
            embedHtml = `
                <div class="video-player-container">
                    <iframe 
                        id="sandbox-iframe"
                        src="https://www.youtube.com/embed/${ytId}" 
                        title="${mod.resources.videos[0].title}"
                        frameborder="0" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                        allowfullscreen>
                    </iframe>
                </div>
            `;
        }
    }

    // Default placeholder if no video embeddable
    if (!embedHtml) {
        embedHtml = `
            <div class="video-player-placeholder">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                </svg>
                <span>Perfect Topic Reference Mode Active</span>
                <p>Click on any curated link below to study high-relevance source documents directly.</p>
            </div>
        `;
    }

    // Generate Resources lists
    const generateResourceItemsHtml = (type, list, iconSvg) => {
        if (!list || list.length === 0) return `<p class="no-resources-msg">No resources curated for this category.</p>`;
        
        return list.map((res, resIdx) => {
            const resKey = `${dept}_${level}_${modIdx}_${type}_${resIdx}`;
            const isCompleted = pathState.completedResources.includes(resKey);
            const isYt = extractYouTubeId(res.url);

            return `
                <div class="resource-row-item ${isCompleted ? 'checked' : ''}" data-res-key="${resKey}">
                    <label class="resource-checkbox-label">
                        <input type="checkbox" class="resource-item-checkbox" data-key="${resKey}" ${isCompleted ? 'checked' : ''}>
                        <span class="custom-checkbox-dot"></span>
                    </label>
                    <div class="resource-row-info">
                        <span class="resource-row-title">${res.title}</span>
                        <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="resource-row-link-btn" data-key="${resKey}">
                            <span>Open Link</span>
                            <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
                        </a>
                        ${isYt ? `<button class="resource-row-play-btn" data-video-id="${isYt}" data-title="${res.title}">Watch Inline</button>` : ''}
                    </div>
                </div>
            `;
        }).join("");
    };

    const readingHtml = generateResourceItemsHtml('reading', mod.resources.reading, 'document');
    const videosHtml = generateResourceItemsHtml('videos', mod.resources.videos, 'video');
    const podcastsHtml = generateResourceItemsHtml('podcasts', mod.resources.podcasts, 'audio');

    detailContainer.innerHTML = `
        <div class="detail-header-section">
            <div class="detail-title-row">
                <h3>${mod.title}</h3>
                <label class="module-completion-toggle">
                    <input type="checkbox" id="detail-module-complete-chk" ${isModuleCompleted ? 'checked' : ''}>
                    <span class="btn btn-secondary btn-small">
                        ${isModuleCompleted ? '✓ Completed Module' : 'Mark Module Complete'}
                    </span>
                </label>
            </div>
            <p class="detail-description">${mod.details}</p>
            <div class="detail-skills-box">
                <span class="skills-label">Target Skills:</span>
                <span class="skills-text">${mod.skills}</span>
            </div>
        </div>

        ${embedHtml}

        <div class="sandbox-resources-grid">
            <!-- Reading Card -->
            <div class="sandbox-resource-group-card">
                <div class="group-card-header">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" class="icon-cyan"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
                    <h4>Reading Materials</h4>
                </div>
                <div class="group-card-body">
                    ${readingHtml}
                </div>
            </div>

            <!-- Videos Card -->
            <div class="sandbox-resource-group-card">
                <div class="group-card-header">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" class="icon-magenta"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
                    <h4>Video Tutorials</h4>
                </div>
                <div class="group-card-body">
                    ${videosHtml}
                </div>
            </div>

            <!-- Podcasts Card -->
            <div class="sandbox-resource-group-card">
                <div class="group-card-header">
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" class="icon-purple"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 19v4M8 23h8"/></svg>
                    <h4>Podcasts</h4>
                </div>
                <div class="group-card-body">
                    ${podcastsHtml}
                </div>
            </div>
        </div>

        <div class="curriculum-summary-card">
            <div class="curriculum-summary-header">
                <div>
                    <p class="summary-eyebrow">English-only curriculum</p>
                    <h4>Relevant learning path</h4>
                </div>
                <p class="summary-note">Broken or unrelated topics were removed to keep each module focused and current.</p>
            </div>
            <div class="curriculum-summary-grid">
                ${pathData.modules.map(modItem => `
                    <article class="summary-module-card">
                        <h5>${modItem.title}</h5>
                        <p>${modItem.details}</p>
                    </article>
                `).join("")}
            </div>
        </div>
    `;

    // Bind checkbox event listeners
    document.querySelectorAll(".resource-item-checkbox").forEach(chk => {
        chk.addEventListener("change", (e) => {
            const key = chk.getAttribute("data-key");
            toggleResourceCheck(key, chk.checked);
        });
    });

    // Bind inline play button listeners
    document.querySelectorAll(".resource-row-play-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const ytId = btn.getAttribute("data-video-id");
            const title = btn.getAttribute("data-title");
            
            const playerWrapper = document.querySelector(".video-player-container");
            if (playerWrapper) {
                const iframe = playerWrapper.querySelector("iframe");
                if (iframe) {
                    iframe.src = `https://www.youtube.com/embed/${ytId}?autoplay=1`;
                    iframe.title = title;
                }
            } else {
                // If currently showing a placeholder, swap it with an iframe
                const placeholder = document.querySelector(".video-player-placeholder");
                if (placeholder) {
                    const newPlayer = document.createElement("div");
                    newPlayer.className = "video-player-container";
                    newPlayer.innerHTML = `
                        <iframe 
                            id="sandbox-iframe"
                            src="https://www.youtube.com/embed/${ytId}?autoplay=1" 
                            title="${title}"
                            frameborder="0" 
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                            allowfullscreen>
                        </iframe>
                    `;
                    placeholder.parentNode.replaceChild(newPlayer, placeholder);
                }
            }
        });
    });

    // Bind module complete toggle button
    const modChk = document.getElementById("detail-module-complete-chk");
    if (modChk) {
        modChk.addEventListener("change", () => {
            toggleModuleCheck(modIdx);
        });
    }

    // Bind link click tracker
    document.querySelectorAll(".resource-row-link-btn").forEach(lnk => {
        lnk.addEventListener("click", () => {
            const key = lnk.getAttribute("data-key");
            // Auto check the checkbox when user opens the resource link
            const checkbox = document.querySelector(`.resource-item-checkbox[data-key="${key}"]`);
            if (checkbox && !checkbox.checked) {
                checkbox.checked = true;
                toggleResourceCheck(key, true);
            }
        });
    });
};

// Render Curriculum modules lists in the central column
const renderCurriculum = () => {
    const dept = appState.selections.department;
    const level = appState.selections.skillLevel;
    const pathData = curriculumData[dept] && curriculumData[dept][level];
    
    if (!pathData) {
        document.getElementById("modules-list-container").innerHTML = `<div class="empty-state-card">No curriculum data available.</div>`;
        return;
    }
    
    // Welcome message
    const welcomeMsg = document.getElementById("welcome-message");
    if (welcomeMsg) welcomeMsg.textContent = pathData.welcome;

    const pathBadge = document.getElementById("path-badge");
    if (pathBadge) pathBadge.textContent = `${dept} Track • ${level}`;

    const pathTitle = document.getElementById("path-title");
    if (pathTitle) pathTitle.textContent = pathData.title;

    const pathState = getActivePathState();
    const modulesContainer = document.getElementById("modules-list-container");
    modulesContainer.innerHTML = "";

    // Filter modules based on search query
    const filteredModules = [];
    pathData.modules.forEach((mod, idx) => {
        const query = appState.searchQuery.toLowerCase();
        if (query === "" || mod.title.toLowerCase().includes(query) || mod.skills.toLowerCase().includes(query) || mod.details.toLowerCase().includes(query)) {
            filteredModules.push({ mod, idx });
        }
    });

    if (filteredModules.length === 0) {
        modulesContainer.innerHTML = `
            <div class="empty-search-state">
                <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <span>No matching topics found</span>
                <p>Try searching another keyword or clear the filter.</p>
            </div>
        `;
        return;
    }

    filteredModules.forEach(({ mod, idx }) => {
        const isCompleted = pathState.completedModules.includes(idx);
        const isActive = idx === appState.activeModuleIndex;

        // Calculate resources count inside this module
        const rList = mod.resources.reading || [];
        const vList = mod.resources.videos || [];
        const pList = mod.resources.podcasts || [];
        const totalResources = rList.length + vList.length + pList.length;
        
        let completedResourcesCount = 0;
        rList.forEach((_, rIdx) => {
            if (pathState.completedResources.includes(`${dept}_${level}_${idx}_reading_${rIdx}`)) completedResourcesCount++;
        });
        vList.forEach((_, rIdx) => {
            if (pathState.completedResources.includes(`${dept}_${level}_${idx}_videos_${rIdx}`)) completedResourcesCount++;
        });
        pList.forEach((_, rIdx) => {
            if (pathState.completedResources.includes(`${dept}_${level}_${idx}_podcasts_${rIdx}`)) completedResourcesCount++;
        });

        const card = document.createElement("div");
        card.className = `module-card-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
        card.setAttribute("data-index", idx);

        card.innerHTML = `
            <div class="module-card-checkmark-wrapper">
                <div class="module-card-checkmark ${isCompleted ? 'checked' : ''}">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
            </div>
            <div class="module-card-details">
                <h4 class="module-card-title">${mod.title}</h4>
                <p class="module-card-snippet">${mod.details.substring(0, 85)}...</p>
                <div class="module-card-meta">
                    <span class="meta-badge-res">${completedResourcesCount}/${totalResources} Resources</span>
                    <span class="meta-skills">${mod.skills.split(',')[0]}</span>
                </div>
            </div>
            <svg class="module-card-arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
        `;

        card.addEventListener("click", (e) => {
            // Check if user clicked completion checkbox check area directly
            if (e.target.closest(".module-card-checkmark-wrapper")) {
                toggleModuleCheck(idx);
                return;
            }

            // Otherwise make it active and update details panel
            document.querySelectorAll(".module-card-item").forEach(item => item.classList.remove("active"));
            card.classList.add("active");
            appState.activeModuleIndex = idx;
            renderModuleDetails();
        });

        modulesContainer.appendChild(card);
    });

    // Render detailed sidebar view
    renderModuleDetails();
    
    // Update progress percentage bars
    updateProgressUI();
};

// Toggle Module Completed Checkbox
const toggleModuleCheck = (index) => {
    const pathState = getActivePathState();
    const arrIdx = pathState.completedModules.indexOf(index);
    
    if (arrIdx > -1) {
        pathState.completedModules.splice(arrIdx, 1);
    } else {
        pathState.completedModules.push(index);
    }
    
    saveStateToStorage();
    renderCurriculum();
};

// Toggle Resource Completed Checkbox
const toggleResourceCheck = (resKey, checkState) => {
    const pathState = getActivePathState();
    const arrIdx = pathState.completedResources.indexOf(resKey);

    if (checkState) {
        if (arrIdx === -1) {
            pathState.completedResources.push(resKey);
        }
    } else {
        if (arrIdx > -1) {
            pathState.completedResources.splice(arrIdx, 1);
        }
    }

    // Update class of resource row item list dynamically
    const row = document.querySelector(`.resource-row-item[data-res-key="${resKey}"]`);
    if (row) {
        if (checkState) row.classList.add("checked");
        else row.classList.remove("checked");
    }

    saveStateToStorage();
    
    // Check if all resources in the active module are complete. If so, automatically mark module complete?
    // User requested manually marking module complete, so we just calculate stats percentage and update progress UI.
    updateProgressUI();

    // Re-render curriculum list item to reflect resources fraction change (e.g. 1/8 Resources)
    const dept = appState.selections.department;
    const level = appState.selections.skillLevel;
    const pathData = curriculumData[dept] && curriculumData[dept][level];
    const modIdx = appState.activeModuleIndex;
    if (pathData) {
        const mod = pathData.modules[modIdx];
        const rList = mod.resources.reading || [];
        const vList = mod.resources.videos || [];
        const pList = mod.resources.podcasts || [];
        const totalResources = rList.length + vList.length + pList.length;
        
        let completedResourcesCount = 0;
        rList.forEach((_, rIdx) => {
            if (pathState.completedResources.includes(`${dept}_${level}_${modIdx}_reading_${rIdx}`)) completedResourcesCount++;
        });
        vList.forEach((_, rIdx) => {
            if (pathState.completedResources.includes(`${dept}_${level}_${modIdx}_videos_${rIdx}`)) completedResourcesCount++;
        });
        pList.forEach((_, rIdx) => {
            if (pathState.completedResources.includes(`${dept}_${level}_${modIdx}_podcasts_${rIdx}`)) completedResourcesCount++;
        });

        // Update card meta badge
        const activeCard = document.querySelector(`.module-card-item.active`);
        if (activeCard) {
            const badge = activeCard.querySelector(".meta-badge-res");
            if (badge) badge.textContent = `${completedResourcesCount}/${totalResources} Resources`;
        }
    }
};

// ==========================================================================
// 4. SESSION WIDGET & SIGN IN DIALOGS
// ==========================================================================

const updateSessionUI = () => {
    const dot = document.querySelector(".user-status-dot");
    const label = document.getElementById("user-label");
    const btnAuth = document.getElementById("btn-auth");
    const banner = document.getElementById("guest-prompt-banner");
    
    if (activeUser) {
        if (dot) dot.className = "user-status-dot active";
        if (label) label.textContent = `EMP ID: ${activeUser}`;
        if (btnAuth) btnAuth.textContent = "Sign Out";
        if (banner) banner.classList.add("hidden");
    } else {
        if (dot) dot.className = "user-status-dot guest";
        if (label) label.textContent = "Guest Learner";
        if (btnAuth) btnAuth.textContent = "Sign In";
        if (banner) banner.classList.remove("hidden");
    }
};

const handleLoginClick = () => {
    const modal = document.getElementById("login-modal");
    if (modal) {
        modal.classList.add("active");
        const input = document.getElementById("input-emp-id");
        if (input) input.focus();
    }
};

const closeLoginModal = () => {
    const modal = document.getElementById("login-modal");
    if (modal) {
        modal.classList.remove("active");
        const err = document.getElementById("login-error");
        if (err) err.classList.add("hidden");
        const input = document.getElementById("input-emp-id");
        if (input) input.value = "";
    }
};

const submitLogin = () => {
    const inputVal = document.getElementById("input-emp-id").value.trim();
    if (!inputVal) {
        const err = document.getElementById("login-error");
        if (err) err.classList.remove("hidden");
        return;
    }
    
    migrateGuestProgress(inputVal);
    
    activeUser = inputVal;
    localStorage.setItem("emis_active_user", inputVal);
    
    closeLoginModal();
    updateSessionUI();
    loadStateFromStorage();
    
    // Reset selection and render
    appState.activeModuleIndex = 0;
    renderCurriculum();
};

// ==========================================================================
// 5. DATA PORTABILITY (EXPORT / IMPORT JSON)
// ==========================================================================

const exportProgress = () => {
    const key = getActiveStorageKey();
    const data = localStorage.getItem(key) || "{}";
    
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement("a");
    a.href = url;
    a.download = `integra_ai_journey_${activeUser || 'guest'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};

const handleImportFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const parsed = JSON.parse(event.target.result);
            
            if (typeof parsed !== "object" || parsed === null) {
                alert("Invalid file format. Please upload a valid JSON backup.");
                return;
            }
            
            const key = getActiveStorageKey();
            localStorage.setItem(key, JSON.stringify(parsed));
            
            alert("Learning journey progress successfully imported!");
            loadStateFromStorage();
            renderCurriculum();
        } catch (err) {
            alert("Error importing progress file: " + err.message);
        }
    };
    reader.readAsText(file);
};

// ==========================================================================
// 6. EVENT BINDING AND BOOTSTRAP
// ==========================================================================

const init = () => {
    // Check saved user session
    const savedUser = localStorage.getItem("emis_active_user");
    if (savedUser) {
        activeUser = savedUser;
    }
    updateSessionUI();
    loadStateFromStorage();
    
    // Bind Department selector cards on the left panel
    document.querySelectorAll(".dept-selector-card input[type='radio']").forEach(radio => {
        // Set checked status from selections
        if (radio.value === appState.selections.department) {
            radio.checked = true;
        }

        radio.addEventListener("change", (e) => {
            appState.selections.department = e.target.value;
            appState.activeModuleIndex = 0; // reset active module
            renderCurriculum();
        });
    });

    // Bind Skill Level selector buttons on the center panel
    document.querySelectorAll(".level-tab-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".level-tab-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            appState.selections.skillLevel = btn.getAttribute("data-level");
            appState.activeModuleIndex = 0; // reset active module
            renderCurriculum();
        });
    });

    // Bind Search Input Filter
    const searchInput = document.getElementById("search-topics");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            appState.searchQuery = e.target.value.trim();
            renderCurriculum();
        });
    }

    // Bind Auth Button
    const btnAuth = document.getElementById("btn-auth");
    if (btnAuth) {
        btnAuth.addEventListener("click", () => {
            if (activeUser) {
                if (confirm("Are you sure you want to sign out? Your progress will remain saved in this browser.")) {
                    activeUser = null;
                    localStorage.removeItem("emis_active_user");
                    updateSessionUI();
                    loadStateFromStorage();
                    appState.activeModuleIndex = 0;
                    renderCurriculum();
                }
            } else {
                handleLoginClick();
            }
        });
    }

    // Bind Login Modal Dialog buttons
    const btnBannerLogin = document.getElementById("btn-banner-login");
    if (btnBannerLogin) btnBannerLogin.addEventListener("click", handleLoginClick);

    const btnModalCancel = document.getElementById("btn-modal-cancel");
    if (btnModalCancel) btnModalCancel.addEventListener("click", closeLoginModal);

    const btnCloseLogin = document.getElementById("btn-close-login");
    if (btnCloseLogin) btnCloseLogin.addEventListener("click", closeLoginModal);

    const btnModalSubmit = document.getElementById("btn-modal-submit");
    if (btnModalSubmit) btnModalSubmit.addEventListener("click", submitLogin);
    
    const inputEmpId = document.getElementById("input-emp-id");
    if (inputEmpId) {
        inputEmpId.addEventListener("keyup", (e) => {
            if (e.key === "Enter") {
                submitLogin();
            }
        });
    }
    
    // Bind Export/Import Actions
    const btnExport = document.getElementById("btn-export");
    if (btnExport) btnExport.addEventListener("click", exportProgress);
    
    const fileImport = document.getElementById("file-import");
    const btnImportTrigger = document.getElementById("btn-import-trigger");
    if (btnImportTrigger && fileImport) {
        btnImportTrigger.addEventListener("click", () => fileImport.click());
        fileImport.addEventListener("change", handleImportFile);
    }

    // Initial render call
    renderCurriculum();
};

// Node module export for CLI unit test compatibility
if (typeof module !== 'undefined') {
    module.exports = { curriculumData };
}

window.addEventListener("DOMContentLoaded", init);
