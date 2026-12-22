// Placeholder content for the initial build. Replace with API data once the FastAPI backend is connected.

export type Project = {
  slug: string;
  title: string;
  domain: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  stack: string[];
  featured: boolean;
  status: "Live" | "Completed" | "In progress";
  demoUrl?: string;
  repoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "institutional-funds-transparency",
    title: "Institutional Funds Transparency",
    domain: "Civic Tech",
    summary: "A trusted public-finance platform that makes institutional money flows clear, traceable and easy to understand.",
    problem: "Citizens, students, parents and other stakeholders often cannot see how institutional budgets move from a central allocation to departments, projects and vendors.",
    solution: "A transparent system that visualises the movement of funds and explains each budget decision in plain language, backed by authentic sources and traceable records.",
    features: ["Budget-to-vendor flow maps", "Department and project breakdowns", "Plain-language public views", "Source-linked records", "Traceability and audit history", "Stakeholder-friendly reporting"],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Data visualisation"],
    featured: true,
    status: "In progress",
  },
  {
    slug: "traffic-analysis",
    title: "Traffic Analysis",
    domain: "Mobility",
    summary: "A civic mobility platform that analyses traffic patterns, road conditions and potholes to help communities travel more safely.",
    problem: "Drivers and local authorities lack a clear, shared view of congestion, damaged roads and pothole hotspots, making repairs reactive and travel planning difficult.",
    solution: "A map-driven system that combines traffic data, route patterns and community road reports to reveal congestion zones, unsafe paths and priority repair areas.",
    features: ["Live traffic pattern analysis", "Road and route visualisation", "Pothole reporting", "Road-condition heatmaps", "High-risk area detection", "Repair priority dashboard"],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Maps and data visualisation"],
    featured: true,
    status: "In progress",
  },
  {
    slug: "learning-agent",
    title: "Learning Agent",
    domain: "Education",
    summary: "An interactive AI tutor that turns a PDF into a guided lesson with quizzes, feedback and a personalised progress report.",
    problem: "Reading a long document alone makes it difficult to build a structured learning path, check understanding and know what to study next.",
    solution: "A single Next.js application where users upload a PDF, review an AI-generated lesson plan, complete custom MCQs and receive supportive feedback and study guidance.",
    features: ["PDF upload and text extraction", "AI-generated lesson plans", "Human-in-the-loop plan approval", "Custom MCQ widgets", "Hints and learn-more guidance", "Personalised progress report"],
    stack: ["Next.js", "TypeScript", "AI agents", "PDF processing"],
    featured: true,
    status: "In progress",
  },
  {
    slug: "roadsense",
    title: "RoadSense",
    domain: "Mobility",
    summary: "Computer vision for detecting potholes and measuring road damage from vehicle or drone imagery.",
    problem: "Road inspections are slow, inconsistent and difficult to scale across large urban areas.",
    solution: "A road-maintenance platform that turns camera imagery into mapped defects, severity estimates and prioritised repair tasks.",
    features: ["Image and video uploads", "Pothole detection", "Damage severity scoring", "Map-based issue tracking", "Maintenance work queue"],
    stack: ["Next.js", "Python", "Computer vision", "Maps"],
    featured: false,
    status: "In progress",
  },
  {
    slug: "signbridge",
    title: "SignBridge",
    domain: "Accessibility",
    summary: "A real-time sign-language assistant that helps translate continuous signing into readable text and speech.",
    problem: "Communication between sign-language users and people who do not know sign language can be difficult in everyday settings.",
    solution: "An accessible camera-based assistant that recognises signing in context and presents clear text or spoken output with privacy-conscious processing.",
    features: ["Real-time sign recognition", "Text and speech output", "Sentence-level translation", "Personal vocabulary support", "Low-latency feedback"],
    stack: ["Next.js", "Python", "Machine learning", "Web camera"],
    featured: false,
    status: "In progress",
  },
  {
    slug: "cropguard",
    title: "CropGuard",
    domain: "Agriculture",
    summary: "An offline-friendly crop health assistant that identifies plant disease from field images and explains the next step.",
    problem: "Small farms often lack fast access to crop specialists, reliable connectivity and affordable diagnostic tools.",
    solution: "A lightweight field assistant that analyses crop images, surfaces likely diseases and keeps a history of treatments and field conditions.",
    features: ["Crop image diagnosis", "Multi-crop support", "Offline-first field mode", "Treatment guidance", "Farm health history"],
    stack: ["Next.js", "FastAPI", "Computer vision", "Edge inference"],
    featured: false,
    status: "In progress",
  },
  {
    slug: "floodwatch",
    title: "FloodWatch",
    domain: "Climate Tech",
    summary: "A community flood-monitoring dashboard that turns sensor and rainfall data into local risk alerts.",
    problem: "Communities need earlier, more local warnings when rainfall and water levels create flood risk.",
    solution: "A monitoring platform that combines sensor readings, weather inputs and community reports into understandable risk maps and alert workflows.",
    features: ["Water-level monitoring", "Rainfall trend analysis", "Neighbourhood risk maps", "Community reports", "SMS and dashboard alerts"],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "IoT sensors"],
    featured: false,
    status: "In progress",
  },
  {
    slug: "campus-marketplace",
    title: "Campus Marketplace",
    domain: "E-commerce",
    summary: "A verified buy-and-sell board for students with in-app messaging.",
    problem: "Students trade textbooks and furniture across scattered group chats with no trust layer.",
    solution: "A student-only marketplace with campus email verification and structured listings.",
    features: ["Campus email sign-in", "Listing search and filters", "Direct messaging", "Seller ratings"],
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    featured: true,
    status: "Completed",
    demoUrl: "#",
  },
  {
    slug: "study-circle-planner",
    title: "Study Circle Planner",
    domain: "Education",
    summary: "Shared revision schedules that adapt to each member's exam dates.",
    problem: "Study groups lose track of who covers which topic before exams.",
    solution: "Collaborative planner with topic ownership and automatic reminders.",
    features: ["Group calendars", "Topic assignments", "Progress tracking"],
    stack: ["React", "FastAPI", "PostgreSQL"],
    featured: true,
    status: "Live",
    demoUrl: "#",
  },
  {
    slug: "clinic-queue-manager",
    title: "Clinic Queue Manager",
    domain: "Healthcare",
    summary: "A lightweight check-in and queue system for small community clinics.",
    problem: "Front desks rely on paper sign-in sheets, causing long waits and lost records.",
    solution: "Tablet check-in with live queue display and staff dashboard.",
    features: ["Kiosk check-in", "Live queue board", "Staff dashboard"],
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    featured: true,
    status: "In progress",
  },
  {
    slug: "inventory-lite",
    title: "Inventory Lite",
    domain: "Business",
    summary: "Stock tracking for small shops with low-stock alerts.",
    problem: "Owners of small shops track stock in spreadsheets that fall out of date.",
    solution: "Simple inventory app with barcode lookup and threshold alerts.",
    features: ["Stock levels", "Low-stock alerts", "CSV export"],
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    featured: false,
    status: "Completed",
  },
  {
    slug: "trip-budget-buddy",
    title: "Trip Budget Buddy",
    domain: "Lifestyle",
    summary: "Shared expense splitting for group trips with settle-up suggestions.",
    problem: "Group trips end with confusing debts and awkward reimbursements.",
    solution: "Expense logging with minimal-transfer settlement calculations.",
    features: ["Shared expense log", "Balance summary", "Settle-up plan"],
    stack: ["React", "FastAPI"],
    featured: false,
    status: "Live",
  },
  {
    slug: "research-notes-hub",
    title: "Research Notes Hub",
    domain: "Education",
    summary: "A searchable library for research papers, highlights and notes.",
    problem: "Students lose track of sources and highlights across PDFs and notebooks.",
    solution: "Centralised library with tags, full-text search and citation export.",
    features: ["Full-text search", "Tagging", "Citation export"],
    stack: ["Next.js", "FastAPI", "PostgreSQL"],
    featured: false,
    status: "Completed",
  },
];

export const domains = Array.from(new Set(projects.map((p) => p.domain)));

export const services = [
  { title: "Custom Software", body: "End-to-end web applications built around your workflow, not a template.", icon: "◆" },
  { title: "Frontend Engineering", body: "Responsive interfaces in Next.js, React and TypeScript with a consistent design system.", icon: "◇" },
  { title: "Backend & APIs", body: "Typed REST APIs with FastAPI, validated inputs and OpenAPI documentation.", icon: "▣" },
  { title: "Database Design", body: "Normalised PostgreSQL schemas, migrations and indexes that hold up under growth.", icon: "▤" },
  { title: "Prototyping", body: "Clickable prototypes to test an idea with real users before committing to build.", icon: "◐" },
  { title: "Technical Consulting", body: "Architecture reviews, stack decisions and code walkthroughs.", icon: "○" },
  { title: "Project Mentoring", body: "Weekly guidance for students building their first serious project.", icon: "△" },
  { title: "Deployment Assistance", body: "Production setup on Vercel, managed PostgreSQL, custom domains and HTTPS.", icon: "□" },
];

export const steps = [
  { n: "01", title: "Inquiry", body: "Tell us about your idea using the request form." },
  { n: "02", title: "Discussion", body: "We review requirements and talk through scope, goals and constraints." },
  { n: "03", title: "Quotation", body: "You receive a written scope, timeline, deliverables and payment milestones." },
  { n: "04", title: "Development", body: "We build in tracked milestones with regular demos and feedback." },
  { n: "05", title: "Delivery", body: "Final handover with source code, documentation and deployment." },
];

export const faqs = [
  { q: "Who do you work with?", a: "Mainly college students and individuals who have a software idea and need it built properly." },
  { q: "How much does a project cost?", a: "Pricing depends on scope. You receive a written quotation with payment milestones before any work begins." },
  { q: "Can you mentor me instead of building for me?", a: "Yes. Mentoring and technical consulting are available as separate engagements." },
  { q: "Do I own the code?", a: "Yes. Deliverables and source code are handed over as agreed in the quotation." },
];

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  title: string;
  domain: string;
  budget: string;
  deadline: string;
  status: "New" | "Under Discussion" | "Quotation Sent" | "Accepted" | "In Progress" | "Completed" | "Declined" | "Cancelled";
  received: string;
};

// Sample rows for dashboard layout only. Not real client data.
export const sampleInquiries: Inquiry[] = [
  { id: "INQ-0142", name: "Ada Mensah", email: "ada@example.com", title: "Hostel Laundry Booking", domain: "Lifestyle", budget: "$300–$600", deadline: "Feb 2027", status: "New", received: "2h ago" },
  { id: "INQ-0141", name: "Ravi Kumar", email: "ravi@example.com", title: "Attendance Tracker", domain: "Education", budget: "$500–$900", deadline: "Jan 2027", status: "Under Discussion", received: "1d ago" },
  { id: "INQ-0140", name: "Lena Brandt", email: "lena@example.com", title: "Local Bakery Ordering", domain: "E-commerce", budget: "$800–$1,500", deadline: "Mar 2027", status: "Quotation Sent", received: "2d ago" },
  { id: "INQ-0139", name: "Tomás Reyes", email: "tomas@example.com", title: "Volunteer Scheduler", domain: "Business", budget: "$400–$700", deadline: "Feb 2027", status: "Accepted", received: "4d ago" },
  { id: "INQ-0138", name: "Mei Lin", email: "mei@example.com", title: "Thesis Reference Manager", domain: "Education", budget: "$600–$1,000", deadline: "Apr 2027", status: "In Progress", received: "1w ago" },
];

export const statusTone: Record<Inquiry["status"], string> = {
  New: "bg-editorial text-paper",
  "Under Discussion": "bg-editorial-soft text-editorial-deep",
  "Quotation Sent": "bg-ivory text-ink border border-line",
  Accepted: "bg-editorial-soft text-editorial-deep",
  "In Progress": "bg-editorial-wash text-editorial-deep",
  Completed: "bg-ink text-paper",
  Declined: "bg-paper text-mute border border-line",
  Cancelled: "bg-paper text-mute border border-line",
};
