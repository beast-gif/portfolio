import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    title: 'Triage-Confidence and cost aware RAG chatbot',
    desc: 'Built an adaptive RAG pipeline over a scraped institutional corpus: Crawl4AI ingestion with deduplication, BGE sentence embeddings, ChromaDB vector store, and a bge-reranker-base cross-encoder reranking layer.Designed a five-model LLM ensemble router that selects generation strategy per query from retrieval confidence and inference cost, cutting spend on easy queries while escalating ambiguous ones.',
    stack: ['Python', 'RAG', 'Rest APIs', 'LLMs', 'ChromaDB', 'BGE'],
  },
  {
    title: 'langchain-pattern',
    desc: 'Open-source Python package that finds and explains what pairs of documents have in common. LLMs profile each item on a generated feature schema, then deterministic correlation ranks the pairs and cosine shares explain them. Published on PyPI and listed in the LangChain integration docs. Co-authored with Jai Akash.',
    stack: ['Python', 'LangChain', 'LLMs', 'Pydantic', 'PyPI'],
  },
  {
    title: 'Multi-Agent PR Review & Fix System',
    desc: 'GitHub App where a planner, parallel security, test and quality reviewers, a fixer and a critic work through a shared LangGraph state. Posts inline review comments, checks fixes in a Docker test runner, and opens a ready-to-merge fix PR.',
    stack: ['LangGraph', 'FastAPI', 'GitHub API', 'Docker', 'Semgrep', 'tree-sitter'],
  },
  {
    title: 'Agentic Cloud',
    desc: 'Infrastructure for hosting autonomous AI agents with freeze/wake, three-layer persistent memory, an MCP gateway with an encrypted credential vault, and a router that splits work between local and cloud models. Firecracker snapshots restore an agent microVM in about 0.8s, against 4.6s for a cold boot.',
    stack: ['Docker', 'Firecracker', 'FastAPI', 'LangGraph', 'MCP', 'pgvector', 'Ollama'],
  },
  {
    title: 'Job Application Agent',
    desc: 'Deployed human-in-the-loop agent that searches LinkedIn, X and the web in parallel and emails each match for a yes/no. On approval it tailors the resume to the role and submits supported application forms.',
    stack: ['LangGraph', 'Python', 'LLMs', 'Gmail', 'Azure'],
  },
  {
    title: 'Circuit AI',
    desc: 'Solves analog circuits from text or schematic images, covering DC/AC, op-amps, BJT/MOSFET amplifiers, filters and oscillators. The LLM only reads the question and explains the answer: SymPy does the maths and ngspice verifies it independently. Evaluated on a 105-problem benchmark.',
    stack: ['LangGraph', 'SymPy', 'ngspice', 'Vision LLMs', 'FastAPI', 'React'],
  },
  {
    title: 'AI-Generated Image Detector',
    desc: 'Flags AI-generated images using CLIP ViT-L/14 fine-tuned with LoRA. Trained with compression and resize augmentation so detection holds up on images re-shared through apps like WhatsApp, with heatmaps showing suspicious regions.',
    stack: ['PyTorch', 'CLIP', 'LoRA', 'Computer Vision'],
  },
  {
    title: 'LLM Red vs Blue Arena',
    desc: 'In progress: a multi-agent security arena for RAG apps. Red-team agents run jailbreak and prompt-injection attacks on a sandboxed chatbot and a judge scores every attempt. Blue-team patching agents and a live tracking dashboard come next.',
    stack: ['Multi-Agent', 'LLM Security', 'FastAPI', 'ChromaDB', 'Postgres'],
  },
  {
    title: 'Shopping Agent',
    desc: 'Compares groceries across five quick-commerce apps and food across Swiggy and Zomato, matching the same product between apps. Fills the cart and compares the real final bill where the app allows it, and never places an order without a typed confirmation.',
    stack: ['LangGraph', 'MCP', 'Playwright', 'FastAPI', 'WebSockets'],
  },
  {
    title: 'YouTuber–Brand Matching Agents',
    desc: 'Two agents that work alone or together: one profiles a creator from their recent videos, transcripts and comments, the other finds and researches companies in the same niche. Every match gets a score for how worthwhile it is to approach.',
    stack: ['Python', 'LLMs', 'YouTube API', 'Firecrawl', 'Whisper', 'Embeddings'],
  },
  {
    title: 'Faculty Availability MCP Server',
    desc: 'Custom MCP server that lets the Triage chatbot answer timetable questions and check when a faculty member is free. Designed with an appointment flow where students preview each request and faculty can accept, decline or reschedule.',
    stack: ['MCP', 'FastMCP', 'Python', 'FastAPI', 'React'],
  },
  {
    title: 'Safe RL for Insulin Dosing',
    desc: 'Compares SAC, SimbaV2 and TD-MPC2 for closed-loop glucose control on a simulated Type 1 diabetes patient, with a safety layer over every dose. In initial runs SAC reached 88.8% time in range against 86.2% for standard basal-bolus therapy, though with more time in low glucose.',
    stack: ['PyTorch', 'Reinforcement Learning', 'SAC', 'TD-MPC2', 'simglucose'],
  },
  {
    title: 'Speech-to-Speech Voice Conversion',
    desc: "Converts one speaker's voice into another's using source-filter decomposition and a BLSTM spectral mapper. Cut mel-cepstral distortion from 9.69 dB to 6.57 dB on held-out speech. Built in a team of three.",
    stack: ['PyTorch', 'BLSTM', 'WORLD Vocoder', 'DSP', 'MFCC'],
  },
  {
    title: 'AI Song Localization',
    desc: "In progress: a consent-first pipeline that adapts songs into other Indian languages while keeping the original singer's voice. Covers stem separation, syllable-level alignment, and LLM lyric adaptation scored for fit, meaning and rhyme.",
    stack: ['Python', 'Audio ML', 'RoFormer', 'CREPE', 'LLMs'],
  },
  {
    title: 'Skylark BI Agent',
    desc: 'Chat app that answers business questions over live monday.com deal and work-order boards. The LLM picks which query tool to run, while every figure is computed in code so numbers are never made up.',
    stack: ['Python', 'Streamlit', 'LLMs', 'Tool Calling', 'monday.com API'],
  },
  {
    title: 'Deep Learning Music Generator',
    desc: 'Transformer-based model generating MIDI music sequences. Sequence modeling yields coherent multi-instrument outputs with improved musical structure.',
    stack: ['PyTorch', 'Transformers', 'MIDI'],
  },
  {
    title: 'Content Creation Campaigner',
    desc: 'Designed an AI-powered tool generating platform-specific social media posts and slides from seed ideas and vibes. Built automated LLM prompt pipelines and templating workflows to produce polished multi-channel assets',
    stack: ['Python', 'Flask', 'LLMs', 'React', 'Presentation APIs'],
  },
  {
    title: 'PhotoSpeakWrite',
    desc: 'ML pipeline achieving real-time conversion of multimodal inputs into robotic arm instructions. Reduced execution latency, improved responsiveness.',
    stack: ['CV', 'NLP', 'Embedded'],
  },
  {
    title: 'AI Educational Video Generator',
    desc: 'Automated video generation pipeline reducing manual effort by ~80%. Generates structured 2-minute videos with optimized animation flow using LLM + Manim.',
    stack: ['LLM', 'Manim', 'Python'],
  },
  {
    title: 'CCTV Video Summariser',
    desc: 'Condenses CCTV footage using YOLOv8 Nano object detection, with cloud video storage and a deployed web frontend.',
    stack: ['YOLOv8', 'Flask', 'Azure Blob', 'Firebase'],
  },
  {
    title: 'CCTV Streaming Platform',
    desc: 'Secure APIs supporting real-time streaming with authentication. Handles multiple concurrent video streams with optimized backend performance.',
    stack: ['Flask', 'REST', 'Auth'],
  },
  {
    title: 'Student Mental Health Analysis',
    desc: 'ML models on structured datasets improving prediction insights by ~25%. Integrated DBMS for efficient querying and scalable data handling.',
    stack: ['Scikit-learn', 'MySQL', 'Pandas'],
  },
  {
    title: 'Campus Chat',
    desc: 'LAN-based group chat app for campus with real-time messaging and a built-in AI assistant that falls back across three tiers of Groq and Gemini models.',
    stack: ['Node.js', 'Socket.IO', 'Groq', 'Gemini'],
  },
  {
    title: 'MRTA Warehouse Control System',
    desc: 'Multi-robot task allocation for warehouses, using auctions to assign each task to a robot, with a web control interface.',
    stack: ['FastAPI', 'Python', 'JavaScript', 'Robotics'],
  },
  {
    title: 'SensPnP',
    desc: 'ESP32 plug-and-play detector that automatically identifies whether a connected sensor speaks UART, I2C or SPI.',
    stack: ['ESP32', 'UART', 'I2C', 'SPI', 'Embedded'],
  },
  {
    title: 'Disaster Tweet Analysis',
    desc: 'MapReduce pipeline for analysing disaster-related tweets, built for an IoT and Cloud Computing course.',
    stack: ['MapReduce', 'Big Data'],
  },
]

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-header">
        <span className="section-num">01</span>
        <h2 className="section-title">Selected <span>work</span></h2>
      </div>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
          >
            <div className="project-index">
              <span>{String(i + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
              <ArrowUpRight size={16} />
            </div>
            <h3 className="project-title">{p.title}</h3>
            <p className="project-desc">{p.desc}</p>
            <div className="project-stack">
              {p.stack.map(s => <span key={s} className="stack-pill">{s}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
