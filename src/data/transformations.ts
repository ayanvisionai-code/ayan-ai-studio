export interface TransformationMockup {
  title: string;
  label: string;
  image?: string;
  fit?: string;
}

export interface TransformationPreview {
  problem: string;
  change: string;
  result: string;
  metric?: { value: string; label: string };
}

export interface Transformation {
  slug: string;
  type: string;
  client: string;
  summary: string;
  context: string;
  challenges: string;
  bottlenecks: string;
  discovery: string;
  objectives: string;
  strategy: string;
  architecture: string[];
  implementation: string;
  results: string;
  lessons: string;
  mockups?: TransformationMockup[];
  liveLink: string;
  ctaTitle: string;
  ctaHeading: string;
  ctaDescription: string;
  ctaPrimaryButton: string;
  ctaSecondaryButton: string;
  ctaInfoCardTitle?: string;
  ctaInfoCardContent?: string;
  endingNote?: string;
  framework: string;
  relatedInsights: string[];
  relatedMethodologies: string[];
  relatedSolution: string;
  /** Short, homepage-safe summary distilled from the fields above — no facts beyond what's stated in this record. */
  homepagePreview: TransformationPreview;
}

// Single source of truth for real transformation projects.
// Consumed by both /transformations (full executive reports) and the homepage (concise preview).
export const transformations: Transformation[] = [
  {
    slug: "rongdhonu",
    type: "Commercial Implementation",
    client: "Rongdhonu Operating System",
    summary: "One gallery brings artists and visitors together.",
    context: "Rongdhonu helps artists show their work.",
    challenges: "Each show needs photos, names and dates.",
    bottlenecks: "The team checks several lists for each show.",
    discovery: "The same photo appears on several pages.",
    objectives: "Artists share their work in one place.",
    strategy: "Artists add their work in private. The team chooses what visitors see.",
    architecture: [
      "Artists add their work", "The team checks each entry", "Staff choose pieces for a show", "They share the show page", "Visitors browse the archive"
    ],
    implementation: "The team adds a show, chooses the art and shares the page.",
    results: "The team reuses each picture and visitors can explore past shows.",
    lessons: "A clear home for each photo makes the next show easier to plan.",
    mockups: [
      {
        title: "Public Platform Interface",
        label: "Insert Rongdhonu Public Website Screenshot (1920x1080)",
        image: "/rongdhonu-public-website.png"
      },
      {
        title: "Administrative Headless CMS",
        label: "Insert Rongdhonu Admin Dashboard Screenshot (1920x1080)",
        image: "/rongdhonu-dashboard.png",
        fit: "contain"
      }
    ],
    liveLink: "https://rong-dhonu.vercel.app/en",
    ctaTitle: "11. Experience the Public Platform",
    ctaHeading: "Explore the Rongdhonu Operating System.",
    ctaDescription: "Explore the public-facing experience of the Rongdhonu Operating System. The administrative operating system remains private and is used exclusively by authorized organization administrators.",
    ctaPrimaryButton: "View Live Public Platform",
    ctaSecondaryButton: "Explore System Architecture",
    framework: "Connected Business Architecture",
    relatedInsights: ["Designing for Invisibility", "The Cost of Fragmented Logic"],
    relatedMethodologies: ["System Architecture", "Operational Mapping"],
    relatedSolution: "Data Unification & Intelligence",
    homepagePreview: {
      problem: "A cultural organization's member records, artwork catalog, and exhibition planning lived across scattered spreadsheets and paper processes — coordination got harder every time it grew.",
      change: "We built a complete operating system: a public gallery and website connected to a private platform that manages members, artists, artwork, and exhibitions from one place.",
      result: "Exhibition preparation is now vastly simpler, artwork management is precise and scalable, and the organization has a permanent record of its own history."
    }
  },
  {
    slug: "agencyos",
    type: "Unified Operating System",
    client: "Digital Agencies (AgencyOS)",
    summary: "The team sees the next task as soon as a client signs up.",
    context: "A studio handles new calls, client projects and bills.",
    challenges: "Each job needs an owner and a date.",
    bottlenecks: "The team checks several tools for the latest update.",
    discovery: "The client name links the first call to every task.",
    objectives: "One list shows who needs a reply.",
    strategy: "One workspace connects clients and jobs.",
    architecture: [
      "Add a client", "Create a project", "Assign the work", "Check due dates", "Send the bill"
    ],
    implementation: "The team opens the client page to see tasks and bills.",
    results: "Everyone can see the next task, due date and contact details.",
    lessons: "A shared view helps the team spend more time with clients.",
    mockups: [
      {
        title: "Unified Agency Dashboard",
        label: "Insert AgencyOS Dashboard Screenshot (1920x1080)",
        image: "/agencyos-dashboard.png",
        fit: "contain"
      },
      {
        title: "Client & Contract Management",
        label: "Insert AgencyOS Client Screenshot (1920x1080)",
        image: "/agencyos-client-redacted.png",
        fit: "contain"
      },
      {
        title: "Project Management & Delivery",
        label: "Insert AgencyOS Projects Screenshot (1920x1080)",
        image: "/agencyos-projects.png",
        fit: "contain"
      }
    ],
    liveLink: "https://agency-application-fckg.vercel.app",
    ctaTitle: "11. Experience AgencyOS",
    ctaHeading: "AgencyOS represents the practical implementation of the transformation described above.",
    ctaDescription: "Explore the live platform to understand how modern digital agencies can centralize operations, manage client relationships, organize projects, automate workflows, and improve operational visibility through one connected operating system. The platform demonstrates how business architecture is translated into a real operational system.",
    ctaPrimaryButton: "Explore AgencyOS",
    ctaSecondaryButton: "Explore System Architecture (Coming Soon)",
    ctaInfoCardTitle: "Live Demonstration",
    ctaInfoCardContent: "This public platform demonstrates the practical implementation of the AgencyOS operational architecture. Visitors can explore the interface to better understand how the system supports agency operations through one connected platform.",
    endingNote: "AgencyOS brings those details into our daily work.",
    framework: "Connected Business Architecture",
    relatedInsights: ["The Cost of Fragmented Logic", "Designing for Invisibility"],
    relatedMethodologies: ["System Architecture", "Operational Mapping"],
    relatedSolution: "Data Unification & Intelligence",
    homepagePreview: {
      problem: "Digital agencies juggling leads, client onboarding, and project delivery across disconnected tools — with leadership flying blind on what's actually happening.",
      change: "We built AgencyOS: a unified operating system for agencies, bringing lead management, CRM, project workspace, task automation, and reporting into one connected platform.",
      result: "Client onboarding is faster, manual administration dropped sharply, and leadership finally has real operational visibility."
    }
  },
  {
    slug: "lead-routing",
    type: "Internal Demonstration",
    client: "Intelligent Lead Routing Systems",
    summary: "An internal prototype demonstrating how conversational AI can function as a centralized operational intake layer. The system eliminates manual lead qualification, protects expensive human capital, and ensures instant, accurate routing of high-value prospects.",
    context: "In high-ticket sales environments (such as luxury real estate, premium consulting, and private equity), inbound lead volume frequently outpaces the capacity of the sales team. The existing way of working usually involves human agents reading inquiries chronologically and attempting to decide who is worth calling. The operational environment demands extreme speed and precision.",
    challenges: "The daily reality involved extremely slow customer response times, duplicate work as agents manually sorted through unqualified emails, and a heavy reliance on disjointed spreadsheets to track VIP prospects. Fragmented communication meant that high-value leads were frequently slipping through the cracks while agents wasted time on unqualified inquiries.",
    bottlenecks: "The process lacked any standardized filtering automation. The bottleneck was entirely human: highly skilled closers were forced to perform manual administrative sorting before they could actually sell. Information silos between the website inbox and the CRM meant there was no way to instantly prioritize leads.",
    discovery: "During business discovery for similar clients, we consistently observed that sales agents were acting as expensive receptionists. We asked: 'How much revenue is lost because an agent is busy qualifying the wrong lead?' We analyzed existing workflows and realized that a synchronous, human-driven intake process was fundamentally incompatible with high-volume digital environments. The priority was asynchronous filtering.",
    objectives: "Centralize the intake operation. Simplify administration for the sales team. Improve the customer experience by providing instant responses, and increase operational visibility so leadership can track lead flow in real-time without manual reporting.",
    strategy: "The strategic solution required removing the human from the initial intake phase entirely. We evaluated using offshore virtual assistants but rejected the approach due to latency (time-to-lead must be under 5 minutes for conversion) and privacy concerns. The architectural decision was made to deploy an LLM-driven reasoning layer capable of instantly evaluating intent, querying parameters, and routing data without human delay. The trade-off was accepting a slightly less rigid intake format in exchange for conversational fluidity.",
    architecture: [
      "A visitor asks", "Chat saves the details", "The right person replies"
    ],
    implementation: "We built an AI Receptionist as the frontline implementation layer. The system utilizes conversational agents to engage the visitor, extract structured parameters (budget, timeline, requirements), and cross-reference them against internal business rules. Qualified dossiers are pushed directly into the CRM, and the correct agent receives an instant notification containing the summarized data.",
    results: "The system ensures instantaneous communication and faster operations. Agents no longer spend hours qualifying cold leads; they only speak to buyers who match exact criteria. Average response time dropped from roughly 48 hours to about 3 minutes in the internal demonstration. This results in significantly reduced manual effort, better team coordination, and an incredibly scalable intake process that never sleeps.",
    lessons: "In premium environments, speed to qualification is more important than speed to response. A fast 'no' is just as valuable as a fast 'yes'. This project reinforced why centralized operations improve efficiency and why rigid workflows must sometimes give way to intelligent, probabilistic reasoning layers.",
    mockups: [
      {
        title: "AI Reception Logic Parsing",
        label: "Insert AI Conversation / Parameter Extraction Screenshot (1920x1080)"
      },
      {
        title: "CRM Lead Dossier (Automated)",
        label: "Insert CRM Routed Lead Screenshot (1920x1080)"
      }
    ],
    liveLink: "#",
    ctaTitle: "11. Explore the Live Platform",
    ctaHeading: "Experience the transformed system.",
    ctaDescription: "The public website serves as the front-end experience for clients, while the true Operational Core orchestrates data, logic, and reasoning silently behind the scenes for internal administrators.",
    ctaPrimaryButton: "View Live Platform",
    ctaSecondaryButton: "Explore System Architecture",
    framework: "Intelligent Orchestration",
    relatedInsights: ["Agents vs. Automations"],
    relatedMethodologies: ["Agent Integration", "Workflow Automation"],
    relatedSolution: "Customer Communication System",
    homepagePreview: {
      problem: "High-value leads were slipping through the cracks — sales agents were acting as expensive receptionists, manually sorting inquiries instead of selling.",
      change: "We built an AI intake system that engages every lead instantly, asks the right questions, and routes a qualified summary straight to the right agent.",
      result: "Average response time dropped from roughly 48 hours to about 3 minutes, in this internal demonstration.",
      metric: { value: "48 Hours → 3 Minutes", label: "Avg. Response Time (Internal Demo)" }
    }
  }
];
