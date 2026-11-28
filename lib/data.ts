export interface Job {
  role: string;
  company: string;
  dates: string;
  logo?: string;
  bullets: string[];
}

export interface Education {
  degree: string;
  school: string;
  dates: string;
  logo?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  links: ProjectLink[];
  featured?: boolean;
  highlight?: string;
}

export interface Blog {
  title: string;
  url: string;
  image: string;
  date: string;
  readTime: string;
  claps?: number;
}

export interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  url: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const experience: Job[] = [
  {
    role: 'Software Engineer',
    company: 'FirstPeak.ai',
    dates: 'Sept 2025 - Feb 2026',
    logo: '/assets/firstpeak.webp',
    bullets: [
      'Cut voice-agent regression suite runtime from **4 hours to 25 minutes** by parallelizing end-to-end tests across concurrent Twilio calls.',
      'Scaled Python async back end for a multi-channel conversational AI platform to **50k+** concurrent requests.',
      'Built an agent-to-agent evaluation framework with judge agents, reducing manual QA.',
      'Built the complete Stripe back end for pre-paid, pay-as-you-go billing.',
      'Added Langfuse observability, plus async STT/TTS usage metrics at **under 10%** latency overhead.'
    ]
  },
  {
    role: 'Software Engineer',
    company: 'New Engen',
    dates: 'Mar 2024 - May 2025',
    logo: '/assets/new_engen.webp',
    bullets: [
      'Migrated an untyped JavaScript monolith to TypeScript and Python microservices.',
      'Improved average API response times **2x (up to 6x)** with asynchronous processing.',
      'Built Python GraphQL APIs for client dashboards, sustaining **100ms** average responses during traffic spikes.',
      'Built a fault-tolerant RabbitMQ email pipeline with idempotency, retries and dead-letter handling; **99%** success on hundreds of daily emails.'
    ]
  }
];

export const education: Education[] = [
  {
    degree: 'M.S. Computer Science',
    school: 'North Carolina State University',
    dates: '2026 - May 2028 (expected)',
    logo: '/assets/ncsu-logo.webp'
  },
  {
    degree: 'B.E. Computer Engineering',
    school: 'Pandit Deendayal Energy University, India',
    dates: '2021 - 2025',
    logo: '/assets/pdeu.webp'
  }
];

export const projects: Project[] = [
  {
    name: 'Threadvine',
    description:
      'eBPF profiler tracing thread wakeups at 270K events/s, plus a BPF scheduler that cut p95 latency by up to 26% over a graph-blind version.',
    stack: ['C', 'eBPF', 'libbpf', 'Linux', 'Python'],
    links: [],
    featured: true,
    highlight: '270K events/s, -26% p95'
  },
  {
    name: 'Gluco',
    description:
      'Agentic chatbot for querying wearable health data in plain English, with role-scoped tools and compliance checks. Databricks track.',
    stack: ['Python', 'FastAPI', 'OpenAI Agents SDK', 'Next.js', 'TypeScript'],
    links: [{ label: 'GitHub', url: 'https://github.com/RudrakshNanavaty/gluco' }],
    featured: true,
    highlight: '2nd place, WolfHacks 2026'
  },
  {
    name: 'HTTP Server from Scratch',
    description: 'HTTP server in C on TCP sockets, using processes and threads for concurrency and fault isolation.',
    stack: ['C', 'TCP/IP', 'Sockets', 'Multithreading'],
    links: [{ label: 'GitHub', url: 'https://github.com/RudrakshNanavaty/c-web-server' }]
  },
  {
    name: 'EarningsLens',
    description:
      'RL environment predicting post-earnings stock movement from earnings call transcripts and press releases; published an open-source dataset for reproducible benchmarking.',
    stack: ['Python', 'Gradio', 'Hugging Face', 'RL'],
    links: [
      { label: 'Live demo', url: 'https://huggingface.co/spaces/GalacticTriumvirate/Earning_lens' },
      { label: 'Dataset', url: 'https://huggingface.co/datasets/RudrakshNanavaty/earnings-call-data' },
      { label: 'GitHub', url: 'https://github.com/RudrakshNanavaty/earnings-lens' }
    ]
  },
  {
    name: 'ChatGPT Tokenizer',
    description: 'Manual implementation of the Byte Pair Encoding (BPE) algorithm used by OpenAI in GPT-4.',
    stack: ['Next.js', 'React', 'TypeScript'],
    links: [
      { label: 'Live demo', url: 'https://gpt-tokenizer-sable.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/RudrakshNanavaty/gpt4-tokenizer' }
    ]
  },
  {
    name: 'NotebookLM',
    description:
      'RAG chatbot for accurate, domain-specific question answering, with end-to-end document ingestion and retrieval workflows for long-form content.',
    stack: ['Next.js', 'TypeScript', 'LangChain', 'Pinecone', 'PostgreSQL'],
    links: [
      { label: 'GitHub', url: 'https://github.com/RudrakshNanavaty/notebook-lm' }
    ]
  }
];

export const blogs: Blog[] = [
  {
    title: 'Clean Architecture',
    url: 'https://medium.com/@rudrakshnanavaty/clean-architecture-7c1b3b4cb181',
    image: 'https://miro.medium.com/v2/resize:fit:1100/format:webp/0*3ATAHRV0taZm5ieM',
    date: 'Oct 2023',
    readTime: '8 min read'
  },
  {
    title: 'Building a Web Server using GO and Gin',
    url: 'https://medium.com/@rudrakshnanavaty/building-a-web-server-using-go-and-gin-39150b8304ee',
    image: 'https://miro.medium.com/v2/resize:fit:1100/format:webp/0*Y6aBqwZE_50dduN5',
    date: 'Oct 2023',
    readTime: '8 min read'
  },
  {
    title: 'Implementing Clean Architecture in GO',
    url: 'https://medium.com/@rudrakshnanavaty/implementing-clean-architecture-in-go-5f06dd8c1596',
    image: 'https://miro.medium.com/v2/resize:fit:1100/format:webp/0*Yjl8TesacqXIaW85',
    date: 'Oct 2023',
    readTime: '4 min read'
  },
  {
    title: 'Amazon Shopping - The Computer Engineer Way',
    url: 'https://medium.com/@rudrakshnanavaty/amazon-shopping-the-computer-engineer-way-e9c0839723d1',
    image: 'https://miro.medium.com/v2/resize:fit:720/format:webp/0*elzkZ3Uow74cichb',
    date: 'Nov 2023',
    readTime: '5 min read'
  }
];

export const publications: Publication[] = [
  {
    title: 'The Potential of Big Data and Machine Learning for Ground Water Quality Assessment and Prediction',
    authors: 'Rajeev, Shah, Shah, Shah, Nanavaty',
    venue: 'Archives of Computational Methods in Engineering',
    year: '2025',
    url: 'https://doi.org/10.1007/s11831-024-10156-w'
  },
  {
    title: 'Exploring Autoencoders and XGBoost for Predictive Maintenance in Geothermal Power Plants',
    authors: 'Nanavaty',
    venue: '49th Stanford Geothermal Workshop',
    year: '2024',
    url: 'http://pangea.stanford.edu/ERE/db/GeoConf/papers/SGW/2024/Nanavaty.pdf'
  },
  {
    title:
      'A Comparative and Systematic Study of Machine Learning (ML) Approaches for Particulate Matter (PM) Prediction',
    authors: 'Pandya, Nanavaty, Pipariya, Shah',
    venue: 'Archives of Computational Methods in Engineering',
    year: '2023',
    url: 'https://doi.org/10.1007/s11831-023-09994-x'
  }
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['C', 'Python', 'TypeScript', 'Go']
  },
  {
    category: 'Systems',
    items: ['Linux', 'eBPF', 'Multithreading', 'TCP/IP']
  },
  {
    category: 'Back End & Data',
    items: ['FastAPI', 'Node.js', 'GraphQL', 'PostgreSQL', 'RabbitMQ']
  },
  {
    category: 'AI',
    items: ['AI Agents', 'RAG', 'LangChain']
  },
  {
    category: 'Cloud & DevOps',
    items: ['GCP', 'AWS', 'Docker', 'GitHub Actions']
  }
];
